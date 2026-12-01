BERKAT USAHA - TAHAP 6 (FOTO PRODUK ASLI)

CARA MENJALANKAN:
1. Ekstrak folder berkat-usaha ke dalam C:\xampp\htdocs\
2. Pastikan Apache aktif di XAMPP.
3. Buka browser: http://localhost/berkat-usaha/
4. Homepage dibuat menggunakan PHP, CSS, dan JavaScript.
5. Bootstrap Icons dan Google Fonts dimuat melalui CDN sehingga koneksi internet diperlukan untuk ikon dan font.

CATATAN:
- Tahap ini berfokus pada homepage dan desain dasar.
- Kartu produk masih menggunakan ilustrasi sementara, bukan foto produk asli.
- Harga Rp15.000 mengikuti informasi sebelumnya untuk produk yang sudah ditetapkan.
- Nomor WhatsApp dan sosmed diatur di includes/config.php (WhatsApp 081268124747, TikTok @berkatusahakelapasangrai). Instagram belum ada.
- Tahap 2: produk.php (katalog + filter kategori + pencarian) dan detail-produk.php?id=... sudah dibuat.
- Data produk ada di includes/data-produk.php. Tambah/ubah produk di sana. Field ukuran, komposisi, ketahanan kosong; isi kalau datanya sudah ada, otomatis tampil di halaman detail.
- Tahap 3: tentang.php sudah dibuat (isi memakai teks cerita yang sudah ada, belum ada tahun berdiri/nama pendiri).
- Tahap 4: kontak.php sudah dibuat. Form kontak membuka WhatsApp dengan pesan terisi (belum ada email/jam layanan karena datanya belum ada).
- Tahap 5: keranjang.php dan checkout.php sudah dibuat. Keranjang disimpan di browser pengunjung (localStorage), tanpa database.
- Checkout menyusun rincian pesanan lalu membuka WhatsApp. Pesanan tidak tersimpan di server.
- Produk tanpa harga (Bumbu Kelapa Sangrai) tidak bisa masuk keranjang; pengunjung diarahkan tanya harga via WhatsApp.
- Tahap 6: logo, foto hero, dan foto 5 produk asli sudah dipasang. Foto produk ada di assets/img/produk/, hero di assets/img/hero-berkat-usaha.jpg.
- Semua harga sementara Rp15.000, diatur lewat HARGA_SEMENTARA di includes/data-produk.php (atau per produk lewat field 'harga').
- Untuk ganti foto: timpa file dengan nama yang sama (disarankan persegi, ~800x800 px), atau ubah field 'gambar' di data-produk.php.
