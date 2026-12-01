<?php
$pageTitle = "Keranjang | Berkat Usaha";
require_once __DIR__ . "/includes/data-produk.php";
$produkJs = produkUntukJs($produkList);
require_once __DIR__ . "/includes/navbar.php";
?>
<main>
    <section class="page-hero">
        <div class="container">
            <nav class="breadcrumb" aria-label="Breadcrumb"><a href="index.php">Beranda</a><span>/</span><span>Keranjang</span></nav>
            <span class="section-kicker">KERANJANG BELANJA</span>
            <h1>Pesananmu <em>sejauh ini.</em></h1>
        </div>
    </section>
    <section class="section cart-section">
        <div class="container" id="cartApp"><noscript>Aktifkan JavaScript untuk menggunakan keranjang.</noscript></div>
    </section>
</main>
<script>const PRODUK = <?= json_encode($produkJs, JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_FORCE_OBJECT); ?>;</script>
<?php require_once __DIR__ . "/includes/footer.php"; ?>
