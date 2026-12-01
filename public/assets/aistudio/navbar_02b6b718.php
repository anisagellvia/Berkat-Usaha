<?php
require_once __DIR__ . "/config.php";
if (!isset($pageTitle)) { $pageTitle = "Berkat Usaha"; }
$currentPage = basename($_SERVER["PHP_SELF"]);
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Berkat Usaha menghadirkan aneka camilan dan olahan khas Minangkabau.">
    <title><?= htmlspecialchars($pageTitle); ?></title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&display=swap" rel="stylesheet">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">
    <link rel="icon" type="image/png" href="assets/img/favicon.png">
    <link rel="stylesheet" href="assets/css/style.css">
</head>
<body>
<header class="site-header">
    <div class="container nav-container">
        <a class="brand" href="index.php"><img class="brand-logo" src="assets/img/logo-berkat-usaha.png" alt="Logo Berkat Usaha"></a>
        <button class="nav-toggle" id="navToggle" aria-label="Buka navigasi" aria-expanded="false"><i class="bi bi-list"></i></button>
        <nav class="main-nav" id="mainNav">
            <a class="<?= $currentPage === 'index.php' ? 'active' : ''; ?>" href="index.php">Beranda</a>
            <a class="<?= in_array($currentPage, ['produk.php','detail-produk.php']) ? 'active' : ''; ?>" href="produk.php">Produk</a>
            <a class="<?= $currentPage === 'tentang.php' ? 'active' : ''; ?>" href="tentang.php">Tentang Kami</a>
            <a class="<?= $currentPage === 'kontak.php' ? 'active' : ''; ?>" href="kontak.php">Kontak</a>
        </nav>
        <a class="nav-cart" href="keranjang.php" aria-label="Keranjang belanja"><i class="bi bi-bag"></i><span>Keranjang</span><b id="cartCount">0</b></a>
    </div>
</header>
