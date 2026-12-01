<?php
require_once __DIR__ . '/config.php';
/*
 * Data produk Berkat Usaha (sementara, belum pakai database).
 * Nanti bisa diganti query ke tabel `produk` dengan struktur kolom yang sama.
 *
 * - 'harga' => null berarti "Hubungi kami" (tidak bisa masuk keranjang).
 * - Field opsional (ukuran, komposisi, ketahanan) hanya tampil kalau diisi.
 * - Foto: simpan di assets/img/produk/ (disarankan persegi, sekitar 800x800 px).
 * - 'galeri' = foto tambahan (array) yang ikut tampil sebagai slide di halaman detail produk.
 */
const HARGA_SEMENTARA = 15000;

$produkList = [
    1 => [
        'id'        => 1,
        'nama'      => 'Serundeng Kerupuk Kulit',
        'kategori'  => 'Camilan',
        'harga'     => HARGA_SEMENTARA,
        'ringkas'   => 'Gurih, renyah, dan penuh serundeng.',
        'deskripsi' => 'Kerupuk kulit renyah dengan taburan serundeng kelapa sangrai. Gurih, renyah, dan alami, pas untuk teman santai maupun buah tangan.',
        'gambar'    => 'assets/img/produk/serundeng-kerupuk-kulit.jpg',
        'galeri'    => ['assets/img/produk/serundeng-kerupuk-kulit-2.jpg', 'assets/img/produk/campuran-ubi-serundeng.jpg'],
        'ukuran'    => '',
        'komposisi' => '',
        'ketahanan' => '',
    ],
    2 => [
        'id'        => 2,
        'nama'      => 'Kerupuk Ubi Kentang',
        'kategori'  => 'Camilan',
        'harga'     => HARGA_SEMENTARA,
        'ringkas'   => 'Tipis, renyah, bumbunya terasa.',
        'deskripsi' => 'Kerupuk ubi kentang yang tipis dan renyah dengan bumbu gurih. Camilan yang pas dinikmati kapan saja bersama keluarga.',
        'gambar'    => 'assets/img/produk/kerupuk-ubi-kentang.jpg',
        'galeri'    => ['assets/img/produk/kerupuk-ubi-kentang-2.jpg', 'assets/img/produk/campuran-ubi-serundeng.jpg'],
        'ukuran'    => '',
        'komposisi' => '',
        'ketahanan' => '',
    ],
    3 => [
        'id'        => 3,
        'nama'      => 'Bumbu Kelapa Sangrai',
        'kategori'  => 'Bumbu',
        'harga'     => HARGA_SEMENTARA,
        'ringkas'   => 'Olahan kelapa sangrai dalam toples.',
        'deskripsi' => 'Bumbu olahan kelapa sangrai dalam toples praktis, untuk melengkapi berbagai hidangan dengan rasa yang gurih dan alami.',
        'gambar'    => 'assets/img/produk/bumbu-kelapa-sangrai.jpg',
        'galeri'    => ['assets/img/produk/bumbu-kelapa-sangrai-2.jpg'],
        'ukuran'    => '',
        'komposisi' => '',
        'ketahanan' => '',
    ],
    4 => [
        'id'        => 4,
        'nama'      => 'Potato Kelapa Sangrai',
        'kategori'  => 'Camilan',
        'harga'     => HARGA_SEMENTARA,
        'ringkas'   => 'Kentang tipis berbalut kelapa sangrai.',
        'deskripsi' => 'Keripik kentang tipis dengan balutan kelapa sangrai yang gurih. Renyah di setiap gigitan dan cocok dibagikan bersama.',
        'gambar'    => 'assets/img/produk/potato-kelapa-sangrai.jpg',
        'galeri'    => ['assets/img/produk/potato-kelapa-sangrai-2.jpg'],
        'ukuran'    => '',
        'komposisi' => '',
        'ketahanan' => '',
    ],
    5 => [
        'id'        => 5,
        'nama'      => 'Rakik Maco',
        'kategori'  => 'Camilan',
        'harga'     => HARGA_SEMENTARA,
        'ringkas'   => 'Camilan khas Minang yang renyah.',
        'deskripsi' => 'Rakik maco khas Minang yang gurih dan renyah, camilan untuk menemani hari maupun oleh-oleh untuk orang tersayang.',
        'gambar'    => 'assets/img/produk/rakik-maco.jpg',
        'galeri'    => [],
        'ukuran'    => '',
        'komposisi' => '',
        'ketahanan' => '',
    ],
];

function formatRupiah($angka) {
    return $angka === null ? 'Hubungi kami' : 'Rp' . number_format($angka, 0, ',', '.');
}

/* Data ringkas untuk keranjang & checkout (dibaca JavaScript) */
function produkUntukJs($produkList) {
    $out = [];
    foreach ($produkList as $p) {
        if ($p['harga'] !== null) {
            $out[$p['id']] = ['id' => $p['id'], 'nama' => $p['nama'], 'harga' => $p['harga'], 'gambar' => $p['gambar']];
        }
    }
    return $out;
}

/* Kartu produk (dipakai di katalog, beranda, dan produk lainnya) */
function renderKartuProduk($p) {
    $url = 'detail-produk.php?id=' . (int)$p['id'];
    ?>
    <article class="product-card" data-kategori="<?= htmlspecialchars($p['kategori']); ?>">
        <a href="<?= $url; ?>" class="product-art" aria-label="Lihat <?= htmlspecialchars($p['nama']); ?>">
            <span class="product-tag"><?= htmlspecialchars($p['kategori']); ?></span>
            <img src="<?= htmlspecialchars($p['gambar']); ?>" alt="Kemasan <?= htmlspecialchars($p['nama']); ?>" width="800" height="800" loading="lazy">
        </a>
        <div class="product-info"><div><h3><?= htmlspecialchars($p['nama']); ?></h3><p><?= htmlspecialchars($p['ringkas']); ?></p></div><strong><?= formatRupiah($p['harga']); ?></strong></div>
        <a class="product-link" href="<?= $url; ?>">Lihat detail <span>↗</span></a>
    </article>
    <?php
}
