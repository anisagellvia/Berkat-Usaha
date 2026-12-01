const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");

if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("show");
        navToggle.setAttribute("aria-expanded", String(isOpen));
        navToggle.innerHTML = isOpen
            ? '<i class="bi bi-x-lg"></i>'
            : '<i class="bi bi-list"></i>';
    });
}


// Filter kategori + pencarian di halaman katalog
const productGrid = document.getElementById("productGrid");
if (productGrid) {
    const cards = [...productGrid.querySelectorAll(".product-card")];
    const buttons = document.querySelectorAll(".filter-btn");
    const searchInput = document.getElementById("searchProduk");
    const emptyState = document.getElementById("emptyState");
    let kategoriAktif = "semua";

    const terapkanFilter = () => {
        const kata = (searchInput?.value || "").trim().toLowerCase();
        let tampil = 0;
        cards.forEach(card => {
            const cocokKategori = kategoriAktif === "semua" || card.dataset.kategori === kategoriAktif;
            const cocokKata = !kata || card.textContent.toLowerCase().includes(kata);
            card.hidden = !(cocokKategori && cocokKata);
            if (!card.hidden) tampil++;
        });
        if (emptyState) emptyState.hidden = tampil > 0;
    };

    buttons.forEach(btn => btn.addEventListener("click", () => {
        buttons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        kategoriAktif = btn.dataset.filter;
        terapkanFilter();
    }));
    searchInput?.addEventListener("input", terapkanFilter);
}

// Form kontak: susun pesan lalu buka WhatsApp
const kontakForm = document.getElementById("kontakForm");
if (kontakForm) {
    kontakForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const nama = kontakForm.nama.value.trim();
        const produk = kontakForm.produk.value;
        const pesan = kontakForm.pesan.value.trim();
        const error = document.getElementById("formError");

        if (!nama || !pesan) {
            error.hidden = false;
            return;
        }
        error.hidden = true;

        let teks = "Halo Berkat Usaha, saya " + nama + ".";
        if (produk) teks += "\nProduk yang diminati: " + produk + ".";
        teks += "\n\n" + pesan;
        window.open("https://wa.me/" + WA_NOMOR + "?text=" + encodeURIComponent(teks), "_blank", "noopener");
    });
}

/* ===== Keranjang (disimpan di browser, tanpa database) ===== */
const CART_KEY = "berkatUsahaCart_v2";
let memoryCart = [];

const Cart = {
    get() {
        try {
            const data = JSON.parse(localStorage.getItem(CART_KEY));
            if (Array.isArray(data)) return data;
        } catch (e) {}
        return memoryCart;
    },
    save(items) {
        memoryCart = items;
        try { localStorage.setItem(CART_KEY, JSON.stringify(items)); } catch (e) {}
        updateCartBadge();
    },
    add(id, qty) {
        const items = this.get().map(i => ({ ...i }));
        const found = items.find(i => i.id === id);
        if (found) found.qty = Math.min(99, found.qty + qty);
        else items.push({ id, qty: Math.min(99, qty) });
        this.save(items);
    },
    setQty(id, qty) {
        if (qty < 1) return this.remove(id);
        this.save(this.get().map(i => i.id === id ? { id, qty: Math.min(99, qty) } : i));
    },
    remove(id) { this.save(this.get().filter(i => i.id !== id)); },
    clear() { this.save([]); },
    count() { return this.get().reduce((sum, i) => sum + i.qty, 0); }
};

const formatRp = (n) => "Rp" + Number(n).toLocaleString("id-ID");
const esc = (str) => String(str).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clampQty = (v) => Math.max(1, Math.min(99, parseInt(v, 10) || 1));

function updateCartBadge() {
    const badge = document.getElementById("cartCount");
    if (badge) badge.textContent = Cart.count();
}

function showToast(html) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.innerHTML = html;
    toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("show"), 3500);
}

function cartLines() {
    if (typeof PRODUK === "undefined") return [];
    return Cart.get()
        .filter(i => PRODUK[i.id])
        .map(i => ({ ...PRODUK[i.id], qty: i.qty, subtotal: PRODUK[i.id].harga * i.qty }));
}

const emptyCartHtml = `
    <div class="empty-cart">
        <span class="contact-icon big"><i class="bi bi-bag"></i></span>
        <h2>Keranjangmu masih kosong</h2>
        <p>Yuk, pilih camilan favoritmu dulu.</p>
        <a class="btn btn-primary-custom" href="produk.php">Lihat Produk <span>→</span></a>
    </div>`;

// Halaman detail produk: tambah ke keranjang
const addToCartBtn = document.getElementById("addToCart");
if (addToCartBtn) {
    const qtyInput = document.getElementById("qtyInput");
    document.querySelectorAll("[data-qty]").forEach(btn => btn.addEventListener("click", () => {
        qtyInput.value = clampQty((parseInt(qtyInput.value, 10) || 1) + Number(btn.dataset.qty));
    }));
    qtyInput.addEventListener("change", () => { qtyInput.value = clampQty(qtyInput.value); });
    addToCartBtn.addEventListener("click", () => {
        Cart.add(Number(addToCartBtn.dataset.id), clampQty(qtyInput.value));
        showToast('<i class="bi bi-check-circle"></i> ' + esc(addToCartBtn.dataset.nama) + ' ditambahkan. <a href="keranjang.php">Lihat keranjang</a>');
    });
}

// Halaman keranjang
const cartApp = document.getElementById("cartApp");
if (cartApp) {
    const renderCart = () => {
        const lines = cartLines();
        if (!lines.length) { cartApp.innerHTML = emptyCartHtml; return; }
        const total = lines.reduce((s, l) => s + l.subtotal, 0);
        const jumlah = lines.reduce((s, l) => s + l.qty, 0);
        cartApp.innerHTML = `
            <div class="cart-grid">
                <div class="cart-list">
                    ${lines.map(l => `
                    <div class="cart-item" data-id="${l.id}">
                        <img class="cart-thumb" src="${esc(l.gambar)}" alt="${esc(l.nama)}">
                        <div class="cart-item-info"><h3>${esc(l.nama)}</h3><p>${formatRp(l.harga)}</p></div>
                        <div class="qty-control"><button type="button" data-act="dec" aria-label="Kurangi">−</button><span>${l.qty}</span><button type="button" data-act="inc" aria-label="Tambah">+</button></div>
                        <strong class="cart-subtotal">${formatRp(l.subtotal)}</strong>
                        <button class="cart-remove" type="button" data-act="remove" aria-label="Hapus ${esc(l.nama)}"><i class="bi bi-trash"></i></button>
                    </div>`).join("")}
                </div>
                <aside class="cart-summary">
                    <h3>Ringkasan</h3>
                    <div class="sum-row"><span>Jumlah item</span><span>${jumlah}</span></div>
                    <div class="sum-row total"><span>Total</span><strong>${formatRp(total)}</strong></div>
                    <a class="btn btn-primary-custom" href="checkout.php">Lanjut ke Checkout <span>→</span></a>
                    <a class="text-link" href="produk.php">+ Tambah produk lain</a>
                </aside>
            </div>`;
    };
    cartApp.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-act]");
        const row = e.target.closest(".cart-item");
        if (!btn || !row) return;
        const id = Number(row.dataset.id);
        const current = (Cart.get().find(i => i.id === id) || { qty: 1 }).qty;
        if (btn.dataset.act === "inc") Cart.setQty(id, current + 1);
        if (btn.dataset.act === "dec") Cart.setQty(id, current - 1);
        if (btn.dataset.act === "remove") Cart.remove(id);
        renderCart();
    });
    renderCart();
}

// Halaman checkout: kirim pesanan lewat WhatsApp
const checkoutApp = document.getElementById("checkoutApp");
if (checkoutApp) {
    const renderCheckout = () => {
        const lines = cartLines();
        if (!lines.length) { checkoutApp.innerHTML = emptyCartHtml; return; }
        const total = lines.reduce((s, l) => s + l.subtotal, 0);
        checkoutApp.innerHTML = `
            <div class="checkout-grid">
                <div class="contact-form-wrap">
                    <h3>Data pemesan</h3>
                    <p class="form-note">Data ini hanya dipakai untuk menyusun pesan WhatsApp.</p>
                    <form id="checkoutForm" novalidate>
                        <div class="form-row"><label for="coNama">Nama</label><input type="text" id="coNama" placeholder="Nama kamu" required></div>
                        <div class="form-row"><label for="coAlamat">Alamat pengiriman</label><textarea id="coAlamat" rows="3" placeholder="Alamat lengkap" required></textarea></div>
                        <div class="form-row"><label for="coCatatan">Catatan <small>(opsional)</small></label><textarea id="coCatatan" rows="2" placeholder="Contoh: tolong dikemas rapi"></textarea></div>
                        <p class="form-error" id="coError" role="alert" hidden>Mohon isi nama dan alamat terlebih dahulu.</p>
                        <button class="btn btn-primary-custom" type="submit"><i class="bi bi-whatsapp"></i> Kirim Pesanan via WhatsApp</button>
                    </form>
                </div>
                <aside class="cart-summary">
                    <h3>Pesananmu</h3>
                    ${lines.map(l => `<div class="sum-row"><span>${esc(l.nama)} × ${l.qty}</span><span>${formatRp(l.subtotal)}</span></div>`).join("")}
                    <div class="sum-row total"><span>Total</span><strong>${formatRp(total)}</strong></div>
                    <p class="form-note">Detail pengiriman dan pembayaran dikonfirmasi langsung lewat WhatsApp.</p>
                    <a class="text-link" href="keranjang.php">← Ubah pesanan</a>
                </aside>
            </div>`;

        document.getElementById("checkoutForm").addEventListener("submit", (e) => {
            e.preventDefault();
            const nama = document.getElementById("coNama").value.trim();
            const alamat = document.getElementById("coAlamat").value.trim();
            const catatan = document.getElementById("coCatatan").value.trim();
            const error = document.getElementById("coError");
            if (!nama || !alamat) { error.hidden = false; return; }
            error.hidden = true;

            let teks = "Halo Berkat Usaha, saya ingin memesan:\n\n";
            lines.forEach((l, i) => { teks += (i + 1) + ". " + l.nama + " x" + l.qty + " = " + formatRp(l.subtotal) + "\n"; });
            teks += "\nTotal: " + formatRp(total) + "\n\nNama: " + nama + "\nAlamat: " + alamat;
            if (catatan) teks += "\nCatatan: " + catatan;

            const url = "https://wa.me/" + WA_NOMOR + "?text=" + encodeURIComponent(teks);
            window.open(url, "_blank", "noopener");
            Cart.clear();
            checkoutApp.innerHTML = `
                <div class="empty-cart">
                    <span class="contact-icon big"><i class="bi bi-check2"></i></span>
                    <h2>Pesanan siap dikirim</h2>
                    <p>WhatsApp sudah terbuka dengan rincian pesananmu. Jika belum terkirim, tekan tombol di bawah.</p>
                    <a class="btn btn-primary-custom" href="${url}" target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i> Buka WhatsApp</a>
                    <a class="text-link" href="index.php">Kembali ke beranda</a>
                </div>`;
        });
    };
    renderCheckout();
}

updateCartBadge();
