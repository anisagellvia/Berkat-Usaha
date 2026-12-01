<?php
$pageTitle = "Berkat Usaha | Rasa Tradisi, Kelezatan Sepanjang Masa";
require_once __DIR__ . "/includes/data-produk.php";
require_once __DIR__ . "/includes/navbar.php";
?>
<main>
    <section class="hero">
        <div class="container hero-grid">
            <div class="hero-copy">
                <span class="eyebrow"><span class="eyebrow-dot"></span> Cita rasa khas Minangkabau</span>
                <h1>Rasa Tradisi,<br><em>Kelezatan</em> Sepanjang Masa.</h1>
                <p class="hero-description">Temukan aneka camilan dan olahan khas Minang yang cocok menemani hari maupun menjadi buah tangan untuk orang tersayang.</p>
                <div class="hero-actions">
                    <a class="btn btn-primary-custom" href="#produk">Yuk beli sekarang <span aria-hidden="true">↗</span></a>
                    <a class="text-link" href="tentang.php">Cerita kami <span aria-hidden="true">→</span></a>
                </div>
                <div class="hero-note"><span class="note-line"></span> Dibuat dengan semangat tradisi dan kekeluargaan</div>
            </div>
            <div class="hero-visual">
                <div class="hero-image-frame">
                    <div class="hero-photo">
                        <img src="assets/img/hero-berkat-usaha.jpg" alt="Aneka produk Berkat Usaha: serundeng kerupuk kulit, kerupuk ubi kentang, bumbu kelapa sangrai, potato kelapa sangrai, dan rakik maco" width="1200" height="800" fetchpriority="high">
                    </div>
                    <div class="image-caption"><span>01 /</span> Camilan khas pilihan</div>
                </div>
                <div class="floating-stamp"><span>RASA</span><strong>ASLI</strong><span>MINANG</span></div>
                <div class="hero-small-text">Dari keluarga,<br>untuk semua.</div>
            </div>
        </div>
        <div class="hero-bottom-line"></div>
    </section>

    <section class="trust-strip">
        <div class="container trust-inner">
            <span>OLEH-OLEH KHAS MINANG</span><i></i>
            <span>RASA YANG AKRAB</span><i></i>
            <span>HANGAT DARI USAHA KELUARGA</span>
        </div>
    </section>

    <section class="section products-section" id="produk">
        <div class="container">
            <div class="section-heading">
                <div><span class="section-kicker">PILIHAN BERKAT USAHA</span><h2>Favorit untuk <em>dinikmati.</em></h2></div>
                <a class="text-link desktop-link" href="produk.php">Lihat semua produk <span>→</span></a>
            </div>
            <div class="product-grid centered">
                <?php foreach ($produkList as $p) renderKartuProduk($p); ?>
            </div>
            <a class="text-link mobile-link" href="produk.php">Lihat semua produk <span>→</span></a>
        </div>
    </section>

    <section class="story-section">
        <div class="container story-grid">
            <div class="story-art story-photo-art"><div class="story-photo-frame"><img src="assets/img/cerita-keluarga.jpeg" alt="Foto keluarga Berkat Usaha" loading="lazy"></div><span class="story-caption">TUMBUH DARI CERITA KELUARGA</span></div>
            <div class="story-copy"><span class="section-kicker">CERITA KAMI</span><h2>Berawal dari keluarga,<br>bertumbuh dengan <em>rasa.</em></h2><p>Berkat Usaha berawal dari usaha keluarga yang terus dijaga dan dikembangkan. Kini, kami menghadirkan berbagai produk olahan dengan inspirasi cita rasa khas Minangkabau.</p><p>Kami percaya, makanan bukan hanya soal rasa, tetapi juga tentang cerita, kebersamaan, dan tradisi yang ingin dibagikan.</p><a class="btn btn-outline-custom" href="tentang.php">Kenali Berkat Usaha <span>→</span></a></div>
        </div>
    </section>

    <section class="values-section">
        <div class="container">
            <div class="center-heading"><span class="section-kicker">MENGAPA BERKAT USAHA?</span><h2>Tradisi yang dekat<br>dengan <em>kehidupan.</em></h2></div>
            <div class="values-grid">
                <div class="value-item"><span class="value-icon">✳</span><h3>Terinspirasi Tradisi</h3><p>Menghadirkan produk yang dekat dengan kekayaan kuliner Minangkabau.</p></div>
                <div class="value-item"><span class="value-icon">♡</span><h3>Berawal dari Keluarga</h3><p>Dibangun dari semangat usaha keluarga yang terus berkembang.</p></div>
                <div class="value-item"><span class="value-icon">✦</span><h3>Cocok untuk Berbagi</h3><p>Pilihan camilan dan buah tangan untuk berbagai momen kebersamaan.</p></div>
            </div>
        </div>
    </section>

    <section class="cta-section"><div class="container cta-inner"><div><span class="section-kicker">ADA YANG INGIN DITANYAKAN?</span><h2>Yuk, temukan camilan<br>favoritmu.</h2></div>
        <div class="cta-map">
            <iframe src="https://www.google.com/maps?q=-0.9303776,100.4308452&z=17&output=embed" title="Lokasi Berkat Usaha di Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
            <a class="text-link" href="https://maps.app.goo.gl/Rzock9fwjJGFEPo28" target="_blank" rel="noopener">Buka di Google Maps <span aria-hidden="true">↗</span></a>
        </div>
        <a class="btn btn-light-custom" href="kontak.php">Hubungi Berkat Usaha <span>↗</span></a></div></section>
</main>
<?php require_once __DIR__ . "/includes/footer.php"; ?>
