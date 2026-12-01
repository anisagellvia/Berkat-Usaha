<?php
$pageTitle = "Produk | Berkat Usaha";
require_once __DIR__ . "/includes/data-produk.php";
$kategoriList = array_values(array_unique(array_column($produkList, 'kategori')));
require_once __DIR__ . "/includes/navbar.php";
?>
<main>
    <section class="page-hero">
        <div class="container">
            <nav class="breadcrumb" aria-label="Breadcrumb"><a href="index.php">Beranda</a><span>/</span><span>Produk</span></nav>
            <span class="section-kicker">KATALOG PRODUK</span>
            <h1>Pilihan camilan &amp; <em>olahan khas Minang.</em></h1>
            <p>Pilih produk favoritmu. Untuk pemesanan, hubungi kami lewat WhatsApp.</p>
        </div>
    </section>

    <section class="section catalog-section">
        <div class="container">
            <div class="catalog-toolbar">
                <div class="filter-tabs" role="tablist" aria-label="Filter kategori">
                    <button class="filter-btn active" data-filter="semua" type="button">Semua</button>
                    <?php foreach ($kategoriList as $k): ?>
                        <button class="filter-btn" data-filter="<?= htmlspecialchars($k); ?>" type="button"><?= htmlspecialchars($k); ?></button>
                    <?php endforeach; ?>
                </div>
                <label class="search-box"><i class="bi bi-search"></i><input type="search" id="searchProduk" placeholder="Cari produk..." aria-label="Cari produk"></label>
            </div>

            <div class="product-grid" id="productGrid">
                <?php foreach ($produkList as $p) renderKartuProduk($p); ?>
            </div>
            <p class="empty-state" id="emptyState" hidden>Produk yang kamu cari belum ditemukan. Coba kata kunci lain ya.</p>
        </div>
    </section>

    <section class="cta-section"><div class="container cta-inner"><div><span class="section-kicker">BUTUH BANTUAN MEMILIH?</span><h2>Tanya langsung,<br>kami senang membantu.</h2></div><a class="btn btn-light-custom" href="<?= linkWhatsApp('Halo Berkat Usaha, saya ingin bertanya tentang produk.'); ?>" target="_blank" rel="noopener">Chat WhatsApp <span aria-hidden="true">↗</span></a></div></section>
</main>
<?php require_once __DIR__ . "/includes/footer.php"; ?>
