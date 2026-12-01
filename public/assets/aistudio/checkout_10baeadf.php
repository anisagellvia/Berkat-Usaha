<?php
$pageTitle = "Checkout | Berkat Usaha";
require_once __DIR__ . "/includes/data-produk.php";
$produkJs = produkUntukJs($produkList);
require_once __DIR__ . "/includes/navbar.php";
?>
<main>
    <section class="page-hero">
        <div class="container">
            <nav class="breadcrumb" aria-label="Breadcrumb"><a href="index.php">Beranda</a><span>/</span><a href="keranjang.php">Keranjang</a><span>/</span><span>Checkout</span></nav>
            <span class="section-kicker">CHECKOUT</span>
            <h1>Satu langkah lagi, <em>lewat WhatsApp.</em></h1>
            <p>Isi data pemesan, lalu rincian pesananmu akan terbuka di WhatsApp dan siap dikirim.</p>
        </div>
    </section>
    <section class="section cart-section">
        <div class="container" id="checkoutApp"><noscript>Aktifkan JavaScript untuk melanjutkan checkout.</noscript></div>
    </section>
</main>
<script>const PRODUK = <?= json_encode($produkJs, JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_FORCE_OBJECT); ?>;</script>
<?php require_once __DIR__ . "/includes/footer.php"; ?>
