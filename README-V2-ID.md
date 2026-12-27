# CERITA ALUM STR V2 — Panduan pemasangan Android

## Isi paket
- Toko publik dengan dua produk dan checkout yang membuat catatan pesanan di Supabase.
- Admin login melalui Supabase Auth; dashboard hanya bisa diakses akun yang UUID-nya tercatat di `admin_users`.
- Harga pesanan ditetapkan oleh trigger database, bukan browser.
- Status awal selalu `pending`. Admin wajib mengecek mutasi/bukti secara manual sebelum memilih `paid`.
- Link produk hanya bisa disimpan oleh admin untuk pesanan berstatus `paid`.

## A. Buat database (Supabase)
1. Buka https://supabase.com/ dan buat project baru. Simpan password database di tempat aman.
2. Buka SQL Editor → New query. Salin seluruh isi `SUPABASE_SETUP.sql` → Run.
3. Buka Project Settings → API. Salin Project URL dan `anon` / publishable key. **Jangan pernah memakai `service_role` key di website.**
4. Buka `assets/config.js` dan ganti `GANTI_DENGAN_PROJECT_URL` serta `GANTI_DENGAN_ANON_PUBLIC_KEY`.
5. Authentication → Providers → Email: aktifkan Email. Authentication → Users → Add user. Buat email dan password admin yang kuat. Verifikasi user jika diminta.
6. Buka Table Editor → `admin_users` → Insert row. Isi `user_id` dengan UUID user dari Authentication → Users. Alternatif: jalankan SQL komentar INSERT di bagian akhir `SUPABASE_SETUP.sql` dengan UUID tersebut.

## B. Upload ke GitHub dari Android
1. Ekstrak ZIP V2 di HP.
2. Isi `assets/config.js` terlebih dahulu.
3. Repository `cerita-alum-str` → Add file → Upload files. Upload/ganti `index.html`, `admin.html`, folder `assets` (isi `style.css`, `store.js`, `config.js`), `SUPABASE_SETUP.sql`, dan `README-V2-ID.md`.
4. Pastikan struktur persis: `index.html`, `admin.html`, `assets/style.css`, `assets/store.js`, `assets/config.js`. Jangan upload folder produk privat, password, atau key rahasia.
5. Commit changes. Vercel yang terhubung ke GitHub akan deploy ulang otomatis.

## C. Uji
1. Buka `https://cerita-alum-str.vercel.app/`. Buat pesanan uji untuk salah satu produk. Catat ID pesanan.
2. Supabase → Table Editor → orders: pesanan harus muncul dengan status `pending` dan nominal yang benar.
3. Buka `/admin.html`, login dengan akun admin. Akun yang belum didaftarkan di `admin_users` harus ditolak.
4. Cocokkan transaksi pada aplikasi DANA atau dashboard Sociabuzz secara manual. Jangan percaya screenshot pembeli saja. Setelah dana benar-benar masuk, tandai `paid`.
5. Masukkan link unduhan/undangan yang benar dan pilih simpan link & tandai terkirim. Link tidak dikirim otomatis melalui email/WhatsApp pada versi ini; admin perlu menghubungi pembeli.

## Pembayaran dan batasan penting
- Sociabuzz: https://sociabuzz.com/dimgp/tribe
- DANA: 083197793219
- Integrasi ini belum memverifikasi pembayaran otomatis. Nominal transfer berbeda masuk status pemeriksaan secara manual; tidak ada denda otomatis. Beri tahu pembeli aturan pembayaran sebelum transaksi.
- Link unduhan privat/undangan WhatsApp tidak disimpan dalam kode publik. Tambahkan link hanya dari dashboard setelah pembayaran dikonfirmasi.
- Ini starter project dengan RLS Supabase. Sebelum menerima banyak pelanggan, aktifkan MFA untuk admin, batasi email signup/akses, atur backup database, dan uji kebijakan RLS.
