Nama Mahasiswa: Naufal Dzaki
NPM: 125111009
Kelas: Informatika A
Judul Project: Website Jasa Layanan Investigasi Swasta "Intel Masyarakat"
Deskripsi Project: Pembuatan Single Page Application (SPA) interaktif yang menawarkan jasa investigasi swasta untuk membantu masyarakat mengungkap berbagai kasus (seperti pencurian hingga perselingkuhan). Website ini dibangun menggunakan HTML, CSS kustom, JavaScript, dan kerangka kerja Bootstrap 5 untuk memastikan responsivitas di berbagai perangkat (desktop, tablet, mobile). Terdapat beberapa section utama termasuk Hero, Tentang, katalog pilihan layanan (Paket Beginner, S.W.A.T, dan FBI), Galeri grid, serta form pendaftaran interaktif.

Fitur JavaScript:
Event Listener (Click): Mendeteksi klik pada tombol "Pilih Paket" di setiap card layanan. Saat diklik, sistem akan otomatis memilih paket di dalam dropdown form dan melakukan smooth scroll langsung menuju ke section form pendaftaran.
Manipulasi DOM: Mengubah tampilan tombol secara dinamis (mengubah warna dan teks menjadi "Dipilih!" selama 2 detik), serta memunculkan dan menyembunyikan elemen peringatan (alert) sukses dan pesan error pada form tanpa perlu memuat ulang (reload) halaman.
Validasi Form (Event Submit): Mencegah default action form (event.preventDefault()) dan melakukan pengecekan input sisi klien (client-side validation). Skrip memastikan kolom Nama, HP, dan Pilihan Paket tidak kosong, serta memvalidasi apakah kolom Email memiliki format yang menyertakan karakter @ sebelum pendaftaran dinyatakan berhasil.