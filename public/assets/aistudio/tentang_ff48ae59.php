<?php
$pageTitle = "Tentang Kami | Berkat Usaha";
require_once __DIR__ . "/includes/data-produk.php";
require_once __DIR__ . "/includes/navbar.php";
?>
<main>
    <section class="page-hero">
        <div class="container">
            <nav class="breadcrumb" aria-label="Breadcrumb"><a href="index.php">Beranda</a><span>/</span><span>Tentang Kami</span></nav>
            <span class="section-kicker">TENTANG KAMI</span>
            <h1>Berawal dari keluarga,<br>bertumbuh dengan <em>rasa.</em></h1>
            <p>Kenali cerita di balik camilan dan olahan khas Minangkabau dari Berkat Usaha.</p>
        </div>
    </section>

    <section class="section about-story">
        <div class="container story-grid">
            <div class="story-art story-photo-art"><div class="story-photo-frame"><img src="assets/img/cerita-keluarga.jpeg" alt="Foto keluarga Berkat Usaha" loading="lazy"></div><span class="story-caption">TUMBUH DARI CERITA KELUARGA</span></div>
            <div class="story-copy">
                <span class="section-kicker">CERITA KAMI</span>
                <h2>Usaha keluarga yang <em>terus dijaga.</em></h2>
                <p>Berkat Usaha berawal dari usaha keluarga yang terus dijaga dan dikembangkan. Kini, kami menghadirkan berbagai produk olahan dengan inspirasi cita rasa khas Minangkabau dari Padang, Sumatera Barat.</p>
                <p>Kami percaya, makanan bukan hanya soal rasa, tetapi juga tentang cerita, kebersamaan, dan tradisi yang ingin dibagikan.</p>
            </div>
        </div>
    </section>

    <section class="mission-section">
        <div class="container mission-inner">
            <span class="section-kicker">SEMANGAT KAMI</span>
            <blockquote>Menghadirkan camilan dan olahan khas Minangkabau untuk menemani momen kebersamaan.</blockquote>
        </div>
    </section>

    <section class="values-section">
        <div class="container">
            <div class="center-heading"><span class="section-kicker">YANG KAMI PEGANG</span><h2>Tradisi yang dekat<br>dengan <em>kehidupan.</em></h2></div>
            <div class="values-grid">
                <div class="value-item"><span class="value-icon">✳</span><h3>Terinspirasi Tradisi</h3><p>Menghadirkan produk yang dekat dengan kekayaan kuliner Minangkabau.</p></div>
                <div class="value-item"><span class="value-icon">♡</span><h3>Berawal dari Keluarga</h3><p>Dibangun dari semangat usaha keluarga yang terus berkembang.</p></div>
                <div class="value-item"><span class="value-icon">✦</span><h3>Cocok untuk Berbagi</h3><p>Pilihan camilan dan buah tangan untuk berbagai momen kebersamaan.</p></div>
            </div>
        </div>
    </section>

    <section class="section about-products">
        <div class="container">
            <div class="section-heading"><div><span class="section-kicker">PRODUK KAMI</span><h2>Yang kami <em>hadirkan.</em></h2></div><a class="text-link desktop-link" href="produk.php">Lihat semua produk <span>→</span></a></div>
            <div class="product-grid centered">
                <?php foreach ($produkList as $p) renderKartuProduk($p); ?>
            </div>
            <a class="text-link mobile-link" href="produk.php">Lihat semua produk <span>→</span></a>
        </div>
    </section>

    <section class="cta-section"><div class="container cta-inner"><div><span class="section-kicker">INGIN KENAL LEBIH DEKAT?</span><h2>Sapa kami,<br>dengan senang hati.</h2></div><a class="btn btn-light-custom" href="<?= linkWhatsApp('Halo Berkat Usaha, saya ingin tahu lebih banyak tentang usaha kalian.'); ?>" target="_blank" rel="noopener">Chat WhatsApp <span aria-hidden="true">↗</span></a></div></section>
</main>
<?php require_once __DIR__ . "/includes/footer.php"; ?>
