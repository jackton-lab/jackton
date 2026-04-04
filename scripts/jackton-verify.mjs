#!/usr/bin/env node
/**
 * Cek apakah .env.local valid dan host Supabase menjawab.
 * Jalankan: npm run jackton:verify
 */
import * as fs from "fs";
import * as path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

function loadEnvLocal() {
  const p = path.join(root, ".env.local");
  if (!fs.existsSync(p)) return { path: p, vars: null };
  const vars = {};
  for (const line of fs.readFileSync(p, "utf8").split("\n")) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const i = t.indexOf("=");
    if (i === -1) continue;
    const k = t.slice(0, i).trim();
    let v = t.slice(i + 1).trim();
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
      v = v.slice(1, -1);
    }
    vars[k] = v;
  }
  return { path: p, vars };
}

const { path: envPath, vars } = loadEnvLocal();

if (!vars?.NEXT_PUBLIC_SUPABASE_URL || !vars?.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
  console.error("Belum ada .env.local lengkap.");
  console.error(`File yang diharapkan: ${envPath}`);
  console.error("Jalankan: npm run jackton:setup\n");
  process.exit(1);
}

const base = vars.NEXT_PUBLIC_SUPABASE_URL.replace(/\/$/, "");
const anon = vars.NEXT_PUBLIC_SUPABASE_ANON_KEY;

async function checkAuthHealth() {
  const res = await fetch(`${base}/auth/v1/health`, {
    headers: {
      apikey: anon,
    },
  });
  return { ok: res.ok, status: res.status, text: await res.text() };
}

async function checkRest() {
  const res = await fetch(`${base}/rest/v1/profiles?select=id&limit=1`, {
    headers: {
      apikey: anon,
      Authorization: `Bearer ${anon}`,
    },
  });
  return { ok: res.ok, status: res.status, text: await res.text().catch(() => "") };
}

const auth = await checkAuthHealth();
console.log(`Auth health: HTTP ${auth.status} ${auth.ok ? "OK" : "GAGAL"}`);
if (!auth.ok) {
  console.log(auth.text.slice(0, 200));
  process.exit(1);
}

const rest = await checkRest();
if (rest.status === 200) {
  console.log(`REST (tabel profiles): HTTP ${rest.status} OK — migrasi SQL sudah dijalankan.`);
} else if (rest.status === 404 || rest.text.includes("relation") || rest.text.includes("does not exist")) {
  console.log(`REST: HTTP ${rest.status} — kemungkinan tabel belum ada.`);
  console.log("Jalankan migrasi SQL di Supabase SQL Editor (lihat npm run jackton:setup).");
  process.exit(1);
} else {
  console.log(`REST: HTTP ${rest.status}`);
  console.log(rest.text.slice(0, 300));
  if (!rest.ok) process.exit(1);
}

console.log("\nSiap dipakai. Buka http://localhost:3000 dan coba Daftar / Masuk.\n");
