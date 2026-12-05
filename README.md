# KostBantuFinal

## Menjalankan aplikasi lokal

1. Pastikan Node.js terpasang.
2. Dari folder proyek, jalankan `npm run dev`.
3. Buka `http://localhost:3000`. Endpoint API tersedia pada origin yang sama, dan katalog kost menggunakan data demo jika Supabase belum dikonfigurasi.

Di VS Code, pilih konfigurasi **KostBantu: Launch Chrome** pada tab Run and Debug lalu tekan F5 untuk menjalankan server dan membuka aplikasi otomatis.

Landing page dan dashboard memiliki route hash terpisah: `#landing`, `#pengguna`, `#pemilik_usaha`, dan `#admin`. Dashboard hanya dapat dibuka setelah masuk; role diverifikasi oleh backend.

## Mengaktifkan autentikasi dan database

Salin `backend/.env.example` menjadi `backend/.env`, lalu isi `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, dan `SUPABASE_ANON_KEY`. Jalankan skema `schema.sql` pada proyek Supabase, kemudian mulai ulang server. Anon key digunakan oleh frontend; service-role key hanya digunakan backend dan jangan pernah dibagikan atau dimasukkan ke frontend.

Akun pemilik kost dapat mendaftar dari halaman Daftar. Pembuatan role admin harus dilakukan secara terpisah oleh administrator tepercaya pada database Supabase.