<?php
$pageTitle = "Kontak | Berkat Usaha";
require_once __DIR__ . "/includes/data-produk.php";
require_once __DIR__ . "/includes/navbar.php";
?>
<main>
    <section class="page-hero">
        <div class="container">
            <nav class="breadcrumb" aria-label="Breadcrumb"><a href="index.php">Beranda</a><span>/</span><span>Kontak</span></nav>
            <span class="section-kicker">HUBUNGI KAMI</span>
            <h1>Ada yang ingin <em>ditanyakan?</em></h1>
            <p>Tanya produk, harga, atau pemesanan. Kami senang membantu lewat WhatsApp.</p>
        </div>
    </section>

    <section class="section contact-section">
        <div class="container contact-grid">
            <div class="contact-info">
                <span class="section-kicker">INFORMASI KONTAK</span>
                <h2>Sapa <em>kami.</em></h2>
                <div class="contact-card">
                    <span class="contact-icon"><i class="bi bi-whatsapp"></i></span>
                    <div><h3>WhatsApp</h3><p><?= WA_TAMPIL; ?></p><a class="text-link" href="<?= linkWhatsApp('Halo Berkat Usaha, saya ingin bertanya.'); ?>" target="_blank" rel="noopener">Chat sekarang <span>↗</span></a></div>
                </div>
                <div class="contact-card">
                    <span class="contact-icon"><i class="bi bi-geo-alt"></i></span>
                    <div><h3>Lokasi</h3><p>Padang, Sumatera Barat</p></div>
                </div>
                <div class="contact-card">
                    <span class="contact-icon"><i class="bi bi-tiktok"></i></span>
                    <div><h3>TikTok</h3><p><?= TIKTOK_HANDLE; ?></p><a class="text-link" href="<?= TIKTOK_URL; ?>" target="_blank" rel="noopener">Kunjungi TikTok <span>↗</span></a></div>
                </div>
                <!-- Tambahkan kartu Instagram / email / jam layanan di sini kalau datanya sudah ada. -->
            </div>

            <div class="contact-form-wrap">
                <h3>Kirim pesan lewat WhatsApp</h3>
                <p class="form-note">Isi form berikut, lalu pesanmu akan terbuka di WhatsApp dan siap dikirim.</p>
                <form id="kontakForm" novalidate>
                    <div class="form-row">
                        <label for="nama">Nama</label>
                        <input type="text" id="nama" name="nama" placeholder="Nama kamu" required>
                    </div>
                    <div class="form-row">
                        <label for="produk">Produk yang diminati <small>(opsional)</small></label>
                        <select id="produk" name="produk">
                            <option value="">Pilih produk</option>
                            <?php foreach ($produkList as $p): ?>
                                <option value="<?= htmlspecialchars($p['nama']); ?>"><?= htmlspecialchars($p['nama']); ?></option>
                            <?php endforeach; ?>
                        </select>
                    </div>
                    <div class="form-row">
                        <label for="pesan">Pesan</label>
                        <textarea id="pesan" name="pesan" rows="5" placeholder="Tulis pertanyaan atau pesananmu" required></textarea>
                    </div>
                    <p class="form-error" id="formError" role="alert" hidden>Mohon isi nama dan pesan terlebih dahulu.</p>
                    <button class="btn btn-primary-custom" type="submit"><i class="bi bi-whatsapp"></i> Lanjut ke WhatsApp</button>
                </form>
            </div>
        </div>
    </section>
</main>
<?php require_once __DIR__ . "/includes/footer.php"; ?>
