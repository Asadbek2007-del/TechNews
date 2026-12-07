<!DOCTYPE html>
<html lang="uz">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= htmlspecialchars($pageTitle ?? 'TechNews', ENT_QUOTES, 'UTF-8') ?></title>
    <link rel="stylesheet" href="/css/shared.css">
    <link rel="stylesheet" href="/css/<?= htmlspecialchars($pageCss ?? 'main.css', ENT_QUOTES, 'UTF-8') ?>">
</head>
<body>
    <header class="navbar">
        <div class="container">
            <h1 class="logo">Tech<span>News</span></h1>
            <nav>
                <ul class="nav-links">
                    <li><a href="/index.php" class="<?= ($activePage ?? '') === 'home' ? 'active' : '' ?>">Bosh sahifa</a></li>
                    <li><a href="/pages/texno.php" class="<?= ($activePage ?? '') === 'texno' ? 'active' : '' ?>">Texnologiyalar</a></li>
                    <li><a href="/pages/gadjet.php" class="<?= ($activePage ?? '') === 'gadjet' ? 'active' : '' ?>">Gadjetlar</a></li>
                    <li><a href="/pages/dastur.php" class="<?= ($activePage ?? '') === 'dastur' ? 'active' : '' ?>">Dasturlash</a></li>
                    <li><a href="/pages/biznes.php" class="<?= ($activePage ?? '') === 'biznes' ? 'active' : '' ?>">Biznes &amp; Startap</a></li>
                    <li><a href="/pages/khavsiz.php" class="<?= ($activePage ?? '') === 'khavsiz' ? 'active' : '' ?>">Kiberxavfsizlik</a></li>
                    <li><a href="/pages/kirish.php" class="<?= ($activePage ?? '') === 'kirish' ? 'nav-btn-register active' : '' ?>">Kirish</a></li>
                </ul>
            </nav>
        </div>
    </header>
