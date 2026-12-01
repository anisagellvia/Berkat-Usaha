<footer class="site-footer">
    <div class="container footer-main">
        <div class="footer-brand"><a class="brand brand-light" href="index.php"><img class="brand-logo" src="assets/img/logo-berkat-usaha.png" alt="Logo Berkat Usaha"></a><p>Menghadirkan camilan dan olahan khas Minangkabau untuk menemani momen kebersamaan.</p></div>
        <div class="footer-column"><h4>Jelajahi</h4><a href="index.php">Beranda</a><a href="produk.php">Produk</a><a href="tentang.php">Tentang Kami</a></div>
        <div class="footer-column"><h4>Bantuan</h4><a href="kontak.php">Hubungi Kami</a><a href="keranjang.php">Keranjang</a><a href="checkout.php">Checkout</a></div>
        <div class="footer-column"><h4>Temukan Kami</h4><p>Padang, Sumatera Barat</p><p>WhatsApp: <?= WA_TAMPIL; ?></p><div class="social-links"><a href="<?= TIKTOK_URL; ?>" target="_blank" rel="noopener" aria-label="TikTok <?= TIKTOK_HANDLE; ?>"><i class="bi bi-tiktok"></i></a><a href="<?= linkWhatsApp('Halo Berkat Usaha, saya ingin bertanya.'); ?>" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="bi bi-whatsapp"></i></a></div></div>
    </div>
    <div class="container footer-bottom"><span>© <?= date("Y"); ?> Berkat Usaha. Seluruh hak cipta dilindungi.</span><span>Dibuat dengan semangat tradisi.</span></div>
</footer>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script>const WA_NOMOR = "<?= WA_NOMOR; ?>";</script>
<script src="assets/js/script.js"></script>
</body>
</html>
