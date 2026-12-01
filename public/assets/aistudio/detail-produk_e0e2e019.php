<?php
require_once __DIR__ . "/includes/data-produk.php";
$id = isset($_GET['id']) ? (int)$_GET['id'] : 0;

if (!isset($produkList[$id])) {
    http_response_code(404);
    $pageTitle = "Produk tidak ditemukan | Berkat Usaha";
    require_once __DIR__ . "/includes/navbar.php";
    ?>
    <main><section class="section"><div class="container not-found">
        <span class="section-kicker">404</span><h1>Produk tidak ditemukan</h1>
        <p>Produk yang kamu cari mungkin sudah tidak tersedia atau tautannya keliru.</p>
        <a class="btn btn-primary-custom" href="produk.php">Kembali ke katalog <span>→</span></a>
    </div></section></main>
    <?php
    require_once __DIR__ . "/includes/footer.php";
    exit;
}

$p = $produkList[$id];
$pageTitle = $p['nama'] . " | Berkat Usaha";
$pesan = "Halo Berkat Usaha, saya ingin " . ($p['harga'] === null ? "menanyakan harga dan ketersediaan " : "bertanya tentang ") . $p['nama'] . ".";
// 3 produk lain, berurutan setelah produk ini
$semuaId = array_keys($produkList);
$posisi  = array_search($id, $semuaId, true);
$terkait = [];
for ($i = 1; $i <= min(3, count($semuaId) - 1); $i++) {
    $terkait[] = $produkList[$semuaId[($posisi + $i) % count($semuaId)]];
}
require_once __DIR__ . "/includes/navbar.php";
?>
<main>
    <section class="section detail-section">
        <div class="container">
            <nav class="breadcrumb" aria-label="Breadcrumb"><a href="index.php">Beranda</a><span>/</span><a href="produk.php">Produk</a><span>/</span><span><?= htmlspecialchars($p['nama']); ?></span></nav>

            <div class="detail-grid">
                <div class="product-art detail-art">
                    <span class="product-tag"><?= htmlspecialchars($p['kategori']); ?></span>
                    <?php $slides = array_merge([$p['gambar']], $p['galeri'] ?? []); ?>
                    <div class="slider" id="productSlider">
                        <?php foreach ($slides as $n => $src): ?>
                        <img src="<?= htmlspecialchars($src); ?>" alt="Foto <?= $n + 1; ?> <?= htmlspecialchars($p['nama']); ?>" width="800" height="800"<?= $n ? ' loading="lazy"' : ''; ?>>
                        <?php endforeach; ?>
                    </div>
                    <?php if (count($slides) > 1): ?>
                    <button type="button" class="slider-btn slider-prev" aria-label="Foto sebelumnya">‹</button>
                    <button type="button" class="slider-btn slider-next" aria-label="Foto berikutnya">›</button>
                    <div class="slider-dots"><?php foreach ($slides as $n => $src): ?><button type="button" aria-label="Lihat foto <?= $n + 1; ?>"></button><?php endforeach; ?></div>
                    <?php endif; ?>
                </div>

                <div class="detail-copy">
                    <span class="section-kicker"><?= htmlspecialchars(strtoupper($p['kategori'])); ?></span>
                    <h1><?= htmlspecialchars($p['nama']); ?></h1>
                    <div class="detail-price"><?= formatRupiah($p['harga']); ?></div>
                    <p class="detail-desc"><?= htmlspecialchars($p['deskripsi']); ?></p>
                    <div class="detail-tags"><span>Gurih</span><span>Renyah</span><span>Alami</span></div>

                    <?php if ($p['ukuran'] || $p['komposisi'] || $p['ketahanan']): ?>
                    <dl class="detail-specs">
                        <?php if ($p['ukuran']): ?><div><dt>Ukuran</dt><dd><?= htmlspecialchars($p['ukuran']); ?></dd></div><?php endif; ?>
                        <?php if ($p['komposisi']): ?><div><dt>Komposisi</dt><dd><?= htmlspecialchars($p['komposisi']); ?></dd></div><?php endif; ?>
                        <?php if ($p['ketahanan']): ?><div><dt>Ketahanan</dt><dd><?= htmlspecialchars($p['ketahanan']); ?></dd></div><?php endif; ?>
                    </dl>
                    <?php endif; ?>

                    <?php if ($p['harga'] !== null): ?>
                    <div class="qty-row">
                        <div class="qty-control"><button type="button" data-qty="-1" aria-label="Kurangi jumlah">−</button><input type="number" id="qtyInput" value="1" min="1" max="99" aria-label="Jumlah"><button type="button" data-qty="1" aria-label="Tambah jumlah">+</button></div>
                        <button class="btn btn-primary-custom" type="button" id="addToCart" data-id="<?= (int)$p['id']; ?>" data-nama="<?= htmlspecialchars($p['nama']); ?>"><i class="bi bi-bag-plus"></i> Tambah ke Keranjang</button>
                    </div>
                    <?php endif; ?>
                    <div class="detail-actions">
                        <a class="btn <?= $p['harga'] === null ? 'btn-primary-custom' : 'btn-outline-custom'; ?>" href="<?= linkWhatsApp($pesan); ?>" target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i> <?= $p['harga'] === null ? 'Tanya Harga via WhatsApp' : 'Tanya via WhatsApp'; ?></a>
                        <a class="text-link" href="produk.php">← Kembali ke katalog</a>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <?php if ($terkait): ?>
    <section class="section related-section">
        <div class="container">
            <div class="section-heading"><div><span class="section-kicker">PRODUK LAINNYA</span><h2>Mungkin kamu <em>suka.</em></h2></div></div>
            <div class="product-grid">
                <?php foreach ($terkait as $t) renderKartuProduk($t); ?>
            </div>
        </div>
    </section>
    <?php endif; ?>
</main>
<?php ?>
<script>
(function () {
    var box = document.getElementById("productSlider");
    if (!box) return;
    var wrap = box.parentNode, dots = wrap.querySelectorAll(".slider-dots button"), n = box.children.length;
    function idx() { return Math.round(box.scrollLeft / box.clientWidth); }
    function go(i) { box.scrollTo({ left: ((i + n) % n) * box.clientWidth, behavior: "smooth" }); }
    function mark() { dots.forEach(function (d, i) { d.classList.toggle("aktif", i === idx()); }); }
    var prev = wrap.querySelector(".slider-prev"), next = wrap.querySelector(".slider-next");
    if (prev) prev.addEventListener("click", function () { go(idx() - 1); });
    if (next) next.addEventListener("click", function () { go(idx() + 1); });
    dots.forEach(function (d, i) { d.addEventListener("click", function () { go(i); }); });
    box.addEventListener("scroll", mark); mark();
})();
</script>
<?php
require_once __DIR__ . "/includes/footer.php"; ?>
