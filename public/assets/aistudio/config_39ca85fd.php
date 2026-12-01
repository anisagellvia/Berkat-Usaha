<?php
/*
 * Pengaturan kontak Berkat Usaha. Ubah di sini, semua halaman ikut berubah.
 */
const WA_NOMOR      = '6281268124747';   // format internasional untuk link wa.me
const WA_TAMPIL     = '081268124747';    // format yang ditampilkan ke pengunjung
const TIKTOK_HANDLE = '@berkatusahakelapasangrai';
const TIKTOK_URL    = 'https://www.tiktok.com/@berkatusahakelapasangrai';
// Instagram belum ada. Kalau sudah punya, isi di sini lalu tampilkan di footer & kontak.
const INSTAGRAM_URL = '';

function linkWhatsApp($pesan) {
    return 'https://wa.me/' . WA_NOMOR . '?text=' . rawurlencode($pesan);
}
