#!/usr/bin/env node
/**
 * Wizard sekali jalan: tulis .env.local dari URL + anon key Supabase.
 * Jalankan dari folder project: cd /Users/jack/Projects/jackton && npm run jackton:setup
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

function isValidSupabaseUrl(url) {
  if (!url || typeof url !== "string") return false;
  const u = url.trim();
  if (u.includes("localhost") || u.includes("127.0.0.1")) return false;
  return u.startsWith("https://") && u.includes(".supabase.co") && !u.includes(" ");
}

function isPlausibleAnonKey(key) {
  if (!key || typeof key !== "string") return false;
  const k = key.trim();
  // JWT biasanya panjang dan anon Supabase sering diawali eyJ
  return k.length > 80 && /^eyJ[a-zA-Z0-9_-]+\./.test(k);
}

async function main() {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  try {
    console.log("\n╔══════════════════════════════════════════════════════════════╗");
    console.log("║  Jackton — sambungkan ke Supabase (bukan ke localhost)      ║");
    console.log("╚══════════════════════════════════════════════════════════════╝\n");

    console.log("PENTING — jangan campur aduk dua alamat ini:\n");
    console.log("  ✗ BUKAN \"Project URL\"  → http://localhost:3000");
    console.log("    (itu alamat app Jackton di laptop Anda, bukan dari Supabase.)\n");
    console.log("  ✓ YANG DIMINTA ada di website Supabase, bentuknya seperti:");
    console.log("    https://abcdefghijkl.supabase.co");
    console.log("    (huruf di tengah beda-beda per akun Anda.)\n");

    console.log("Cara dapat nilainya:");
    console.log("  1) Buka https://supabase.com → login.");
    console.log("  2) Pilih project Anda (atau buat \"New project\", tunggu sampai hijau/Healthy).");
    console.log("  3) Kiri bawah: ikon roda gigi ⚙ \"Project Settings\".");
    console.log("  4) Menu \"Data API\" atau \"API\" (nama bisa sedikit beda versi dashboard).");
    console.log("  5) Salin:");
    console.log("     • \"Project URL\"     → tempel di bawah (harus .supabase.co)");
    console.log("     • \"Publishable API Key\" / \"anon\" \"public\" → key panjang biasanya mulai eyJ...\n");

    let url = "";
    let key = "";

    for (;;) {
      url = (await question(rl, "Project URL (wajib https://....supabase.co): ")).trim();
      if (isValidSupabaseUrl(url)) break;
      console.log(
        "\n  → URL salah atau kosong. Contoh benar: https://xyzcompany.supabase.co\n" +
          "  → Bukan localhost. Buka dashboard Supabase lalu salin \"Project URL\" persis.\n",
      );
    }

    for (;;) {
      key = (await question(rl, "anon / publishable key (panjang, biasanya diawali eyJ): ")).trim();
      if (isPlausibleAnonKey(key)) break;
      console.log(
        "\n  → Key tidak cocok. Harus key \"anon\" / \"publishable\" (bukan service_role!).\n" +
          "  → Panjang ratusan karakter, biasanya dimulai eyJ. Salin utuh tanpa spasi.\n",
      );
    }

    const content = `# Jackton — rahasia lokal, jangan di-commit
NEXT_PUBLIC_SUPABASE_URL=${url}
NEXT_PUBLIC_SUPABASE_ANON_KEY=${key}
NEXT_PUBLIC_SITE_URL=http://localhost:3000
`;

    const target = path.join(root, ".env.local");
    fs.writeFileSync(target, content, "utf8");
    console.log(`\n✓ Disimpan: ${target}\n`);
    console.log("Langkah berikutnya di browser Supabase:");
    console.log("  • Authentication → URL Configuration → Redirect URLs");
    console.log("    tambahkan: http://localhost:3000/auth/callback");
    console.log("  • SQL Editor → tempel SEMUA isi file migrasi → Run:");
    console.log(`    ${path.join(root, "supabase", "migrations", "20250404000000_init.sql")}\n`);
    console.log("Lalu di terminal (folder jackton):");
    console.log("  npm run jackton:verify");
    console.log("  npm run dev   (restart bila sudah jalan)\n");
  } finally {
    rl.close();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
