<?php
require_once __DIR__ . '/inc/sozlamalar.php';
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
$pageTitle = 'TechNews - Katta IT Portali';
$pageCss = 'main.css';
$activePage = 'home';
$newsList = $newsList ?? [];
$trendingNews = $trendingNews ?? [];
require __DIR__ . '/inc/header.php';
?>

<section class="hero-section">
        <div class="container">
            <div class="hero-content">
                <span class="badge">Kun Mavzusi</span>
                <h2>Kvant kompyuterlari davri boshlanmoqda: Yangi super-mikrosxemalar taqdim etildi</h2>
                <p>Bugun dunyoning yetakchi laboratoriyalaridan birida ma'lumotlarni hisoblash tezligini 1000 barobarga oshiradigan yangi kvant protsessorlari sinovdan o'tdi.</p>
                <a href="#" class="btn-main">Maqolani o'qish</a>
            </div>
        </div>
    </section>
<?php
$maqolaMatni = "Bugun dunyoning yetakchi laboratoriyalaridan birida ma'lumotlarni hisoblash tezligini 1000 barobarga oshiradigan yangi kvant protsessorlari sinovdan o'tdi.";
$maqolaSozlari = str_word_count($maqolaMatni);
$oqishDaqiqasi = max(1, (int) ceil($maqolaSozlari / OQISH_TEZLIGI));
?>
<div class="container reading-meta">
    <span>📖 Maqolani o'qish vaqti: <strong><?= $oqishDaqiqasi ?> daqiqa</strong></span>
</div>


    <section class="categories-section container">
        <a href="index.php" class="category-box">🌐 Barchasi</a>
        <a href="index.php?cat=Dasturlash" class="category-box">💻 Dasturlash</a>
        <a href="index.php?cat=Gadjetlar" class="category-box">📱 Smartfonlar</a>
        <a href="index.php?cat=Sun'iy Intellekt" class="category-box">🤖 Sun'iy Intellekt</a>
        <a href="index.php?cat=Kiberxavfsizlik" class="category-box">🛡️ Kiberxavfsizlik</a>
    </section>
<?php
$jamiSahifa = 7; // Bosh sahifa va oltita mavzu sahifasi
$jamiBolim = 6;
$jamiVideo = 2;
?>
<section class="portal-stats container">
    <h2>Portal raqamlarda</h2>
    <div class="stats-grid">
        <div class="stat-card"><strong><?= $jamiSahifa ?></strong><span>Sahifa</span></div>
        <div class="stat-card"><strong><?= $jamiBolim ?></strong><span>IT yo'nalishi</span></div>
        <div class="stat-card"><strong><?= $jamiVideo ?></strong><span>Video sharh</span></div>
    </div>
</section>


    <main class="container main-content">
        
        <section class="news-feed">
            <h2>Soʻnggi yangiliklar</h2>
            
            <div class="news-grid">
                <?php if (count($newsList) > 0): ?>
                    <?php foreach ($newsList as $news): ?>
                        <article class="news-card">
                            <div class="card-image <?= getBgClass($news['category']) ?>">
                                <img src="<?= htmlspecialchars(str_replace('../', './', $news['image'])) ?>" alt="<?= htmlspecialchars($news['title']) ?>">
                            </div>
                            <div class="card-content">
                                <span class="category"><?= htmlspecialchars($news['category']) ?></span>
                                <h3><?= htmlspecialchars($news['title']) ?></h3>
                                <p><?= htmlspecialchars($news['description']) ?></p>
                                <div class="card-meta">
                                    📅 <?= date('d.m.Y, H:i', strtotime($news['created_at'])) ?> | 👁️ <?= formatViews($news['views']) ?>
                                </div>
                            </div>
                        </article>
                    <?php endforeach; ?>
                <?php else: ?>
                    <article class="news-card">
                        <div class="card-image bg-ai"><img src="/Imeges/med1.jpg" alt="Sun'iy intellekt va tibbiyot"></div>
                        <div class="card-content">
                            <span class="category">Sun'iy Intellekt</span>
                            <h3>Sun'iy intellekt tibbiyotda yangi inqilob qilmoqda</h3>
                            <p>Yangi neyron tarmoqlari shifokorlarga kasalliklarni bir necha soniya ichida aniqlashga yordam beryapti...</p>
                            <div class="card-meta">📅 Bugun, 14:20 | 👁️ 1.2k</div>
                        </div>
                    </article>
                    <article class="news-card">
                        <div class="card-image bg-gadget"><img src="/Imeges/gadjet1.jpg" alt="Zamonaviy gadjetlar"></div>
                        <div class="card-content">
                            <span class="category">Gadjetlar</span>
                            <h3>Yangi avlod smartfonlari taqdim etildi</h3>
                            <p>Kuni kecha eng yirik texnologik kompaniya o'zining bukiluvchan va batareyasi 3 kun yetadigan flagmanini namoyish etdi.</p>
                            <div class="card-meta">📅 Kecha, 18:05 | 👁️ 3.4k</div>
                        </div>
                    </article>
                    <article class="news-card">
                        <div class="card-image bg-dev"><img src="/Imeges/dastur1.jpg" alt="Dasturlash"></div>
                        <div class="card-content">
                            <span class="category">Dasturlash</span>
                            <h3>2026-yilda trendda bo'lgan dasturlash tillari</h3>
                            <p>Bu yil qaysi tillarni o'rganish sizga yuqori daromadli ish topish imkonini beradi? Batafsil tahlil.</p>
                            <div class="card-meta">📅 2 kun oldin | 👁️ 5.8k</div>
                        </div>
                    </article>
                    <article class="news-card">
                        <div class="card-image bg-cyber"><img src="/Imeges/kiber1.jpg" alt="Kiberxavfsizlik"></div>
                        <div class="card-content">
                            <span class="category">Kiberxavfsizlik</span>
                            <h3>Katta bank tizimlariga global hakerlik hujumi qaytarildi</h3>
                            <p>Xalqaro kiberxavfsizlik mutaxassislari birgalikda yuz minglab foydalanuvchilarning pullarini himoya qilib qolishdi.</p>
                            <div class="card-meta">📅 3 kun oldin | 👁️ 2.1k</div>
                        </div>
                    </article>
                <?php endif; ?>
            </div>

            
<?php
$video1Sekund = 545; // Namunaviy davomiylik: 9 daqiqa 5 soniya
$video2Sekund = 720; // Namunaviy davomiylik: 12 daqiqa
$video1Vaqt = sprintf('%02d:%02d', intdiv($video1Sekund, 60), $video1Sekund % 60);
$video2Vaqt = sprintf('%02d:%02d', intdiv($video2Sekund, 60), $video2Sekund % 60);
?>
<div class="video-section">
                <h2>Video Sharhlar</h2>
                <div class="video-grid">
                    <div class="video-card">
                        <div class="video-thumb">▶ Video pleyer o'rni</div>
                        <h4>iPhone 17 Pro Max qurilmasining to'liq tahlili</h4>
                        <span class="video-duration">Davomiyligi: <?= $video1Vaqt ?></span>
                    </div>
                    <div class="video-card">
                        <div class="video-thumb">▶ Video pleyer o'rni</div>
                        <h4>PlayStation 6 konsoli haqida ilk rasmiy ma'lumotlar</h4>
                        <span class="video-duration">Davomiyligi: <?= $video2Vaqt ?></span>
                    </div>
                </div>
            </div>
        </section>

        <aside class="sidebar">
            <div class="widget">
                <h3>Eng ko'p o'qilgan maqolalar</h3>
                <ul class="trending-list">
                    <?php foreach ($trendingNews as $index => $trend): ?>
                        <li>
                            <span class="number"><?= $index + 1 ?></span>
                            <a href="#"><?= htmlspecialchars($trend['title']) ?></a>
                        </li>
                    <?php endforeach; ?>
                </ul>
            </div>

            <div class="widget">
                <h3>Ommabop teglar</h3>
                <div class="tags-cloud">
                    <a href="https://chatgpt.com" target="_blank" class="tag">#ChatGPT</a>
                    <a href="#" class="tag">#CyberSecurity</a>
                    <a href="#" class="tag">#5G</a>
                    <a href="https://python.org" target="_blank" class="tag">#Python</a>
                    <a href="https://linux.org" target="_blank" class="tag">#Linux</a>
                    <a href="#" class="tag">#Crypto</a>
                </div>
            </div>
            
            <div class="widget newsletter">
                <h3>Yangiliklarga obuna bo'ling</h3>
                <p>Eng qaynoq IT yangiliklarni pochtangizga qabul qiling.</p>
                <form action="#" method="POST">
                    <input type="email" name="email" placeholder="Email manzilingiz" required>
                    <button type="submit">Obuna bo'lish</button>
                </form>
            </div>
        </aside>

    </main>

<?php require __DIR__ . '/inc/footer.php'; ?>
