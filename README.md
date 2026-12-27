# CERITA ALUM STR — versi pembayaran manual

## Perubahan
- Produk: Member Animasi AI — Rp15.000.
- Produk: 10 Skill Animasi — Rp9.000.
- Metode pembayaran: Sociabuzz dan transfer DANA manual.
- Nomor DANA dan link Sociabuzz dikonfigurasi sesuai permintaan pemilik toko.
- File ZIP unggahan disertakan pada folder `private-product/`. Jangan taruh folder privat ini pada hosting publik; upload file ke Google Drive, atur izin yang sesuai, lalu gunakan link unduhan setelah pembayaran diverifikasi.
- Link grup WhatsApp harus dimasukkan pada backend/proses pengiriman, bukan ditampilkan terbuka di katalog publik.

## Keamanan penting
Kredensial admin yang dikirim melalui chat tidak dimasukkan ke source code. Karena kredensial sudah dibagikan dalam percakapan, buat password baru yang unik. Implementasikan login dengan Supabase Auth atau backend aman, aktifkan RLS, dan batasi email admin yang diizinkan. Jangan simpan password mentah di HTML, JavaScript, GitHub, atau file ZIP.

## Cara pembayaran
1. Pembeli memilih produk.
2. Website menampilkan nominal tepat: Rp15.000 atau Rp9.000.
3. Pembeli membayar melalui Sociabuzz atau transfer DANA.
4. Admin memeriksa transaksi di dashboard penyedia/riwayat DANA dan mencocokkan nominal serta referensi pesanan.
5. Jika nominal berbeda, tandai `needs_review`; jangan otomatis menagih denda. Hubungi pembeli dan selesaikan selisih/refund berdasarkan kebijakan yang diberitahukan sebelum checkout.
6. Setelah pembayaran benar-benar terkonfirmasi, admin mengubah status menjadi `paid` dan sistem mengirim link WhatsApp atau download ZIP.

## Link dan data yang masih perlu dipasang
- URL undangan grup WhatsApp: isi sebagai rahasia operasional dan bagikan hanya setelah pembayaran.
- Link Google Drive file ZIP: upload `private-product/10-skill-animasi.zip` ke Drive dan ambil link yang sesuai.
- Sociabuzz: pastikan produk/nominal dan status transaksi dapat dicocokkan; jika halaman Sociabuzz tidak mendukung nominal checkout tetap per order, admin harus memeriksa nominal dan referensi secara manual.

## Deploy
Unggah hanya `index.html`, `admin.html`, dan folder `assets/` ke repository Vercel. Jangan upload folder `private-product/` ke hosting publik. Pilih preset Other, build command kosong, lalu deploy.
