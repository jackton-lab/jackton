# DEPLOY JACKTON KE VERCEL
# Jalankan perintah ini satu per satu di terminal

# STEP 1: Buat repo di GitHub
# Buka https://github.com/new
# - Repository name: jackton
# - Private atau Public (terserah)
# - JANGAN centang "Initialize repository"
# - Klik "Create repository"

# STEP 2: Hubungkan local ke GitHub (ganti USERNAME dengan username GitHub kamu)
cd /Users/jack/Projects/jackton
git remote add origin https://github.com/USERNAME/jackton.git
git branch -M main
git push -u origin main

# STEP 3: Deploy ke Vercel
# Buka https://vercel.com
# - Login dengan GitHub
# - Klik "Add New Project"
# - Import repository "jackton"
# - Di bagian "Environment Variables", tambahkan:
#     NEXT_PUBLIC_SUPABASE_URL = https://onqoskejkwhyordqevgd.supabase.co
#     NEXT_PUBLIC_SUPABASE_ANON_KEY = eyJhbGci... (dari .env.local)
# - Klik Deploy

# SELESAI — Jackton live di jackton.vercel.app
# Bisa custom domain jackton.xyz di Vercel Settings > Domains
