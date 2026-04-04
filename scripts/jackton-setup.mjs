#!/usr/bin/env node
/**
 * Wizard sekali jalan: tulis .env.local dari URL + anon key Supabase.
 * Jalankan: npm run jackton:setup
 */
import * as fs from "fs";
import * as path from "path";
import readline from "readline";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

function question(rl, q) {
  return new Promise((resolve) => rl.question(q, resolve));
}

async function main() {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  try {
    console.log("\n╔══════════════════════════════════════════════════════════╗");
    console.log("║  Jackton — setup Supabase (cukup sekali)                 ║");
    console.log("╚══════════════════════════════════════════════════════════╝\n");
    console.log("Di browser:");
    console.log("  1) https://supabase.com → login → New project (boleh gratis).");
    console.log("  2) Tunggu project \"Healthy\".");
    console.log("  3) Project Settings (gigi) → API:");
    console.log("     salin \"Project URL\" dan \"anon public\" key.\n");

    const url = (await question(rl, "Tempel Project URL: ")).trim();
    const key = (await question(rl, "Tempel anon public key: ")).trim();

    if (!url || !key) {
      console.error("\nKeduanya wajib diisi.\n");
      process.exit(1);
    }

    if (!url.startsWith("https://") || !url.includes("supabase.co")) {
      console.warn("\n(Peringatan) URL biasanya https://xxxx.supabase.co — lanjut tetap disimpan.\n");
    }

    const content = `# Jackton — rahasia lokal, jangan di-commit
NEXT_PUBLIC_SUPABASE_URL=${url}
NEXT_PUBLIC_SUPABASE_ANON_KEY=${key}
NEXT_PUBLIC_SITE_URL=http://localhost:3000
`;

    const target = path.join(root, ".env.local");
    fs.writeFileSync(target, content, "utf8");
    console.log(`\n✓ Disimpan: ${target}\n`);
    console.log("Masih di Supabase (browser):");
    console.log("  4) Authentication → URL Configuration → Redirect URLs");
    console.log("     tambahkan: http://localhost:3000/auth/callback");
    console.log("  5) SQL Editor → New query → tempel SEMUA isi file migrasi ini lalu Run:");
    console.log(`\n     ${path.join(root, "supabase", "migrations", "20250404000000_init.sql")}\n`);
    console.log("Di terminal:");
    console.log("  npm run jackton:verify");
    console.log("  npm run dev   (restart kalau dev sudah jalan)\n");
  } finally {
    rl.close();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
