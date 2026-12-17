<?php
require_once __DIR__ . '/inc/sozlamalar.php';
$pageTitle = 'Biznes & Startap - TechNews';
$pageCss = 'biznes.css';
$pageJs = 'biznes.js';
$activePage = 'biznes';

require __DIR__ . '/inc/header.php';
?>

    <!-- Sahifa sarlavhasi (Biznes va Startap uchun maxsus) -->
    <section class="page-header">
        <div class="container">
            <h1>Biznes &amp; Startaplar olami</h1>
            <div class="startup-stats">
                <div class="stat-item">
                    <h3>$2.4B</h3>
                    <p>Venchur investitsiyalar</p>
                </div>
                <div class="stat-item">
                    <h3>1,200+</h3>
                    <p>Yangi startaplar</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Asosiy qism -->
    <main class="container main-content">
        
        <!-- Yangiliklar lentasi -->
        <section class="news-feed">
            <h2>Startaplar va venchur yangiliklari</h2>
            
            <div class="news-grid">
                <article class="news-card">
                    <div class="card-image bg-biz1"><img src="./Imeges/in.jpg" alt="Investitsiya"></div>
                    <div class="card-content">
                        <span class="category">Investitsiya</span>
                        <h3>Markaziy Osiyodagi startaplar rekord darajada investitsiya jalb qildi</h3>
                        <p>Mintaqamizdagi yosh IT loyihalar xalqaro fondlardan millionlab dollar sarmoya olishga muvaffaq bo'ldi.</p>
                        <div class="card-meta">📅 Bugun, 09:15 | 👁️ 2.9k</div>
                    </div>
                </article>

                <article class="news-card">
                    <div class="card-image bg-biz2"><img src="./Imeges/uni.jpg" alt="Startap Akademiyasi"></div>
                    <div class="card-content">
                        <span class="category">Startap Akademiyasi</span>
                        <h3>G'oyadan "Unicorn" kompaniyasigacha: Muvaffaqiyat sirlari</h3>
                        <p>O'z biznesini noldan boshlamoqchi bo'lgan tadbirkorlar uchun muhim maslahatlar va xatolar tahlili.</p>
                        <div class="card-meta">📅 Kecha, 17:30 | 👁️ 4.1k</div>
                    </div>
                </article>

                <article class="news-card">
                    <div class="card-image bg-biz3"><img src="./Imeges/elektr.jpg" alt="E-Commerce"></div>
                    <div class="card-content">
                        <span class="category">E-Commerce</span>
                        <h3>Elektron tijorat bozorida yangi raqobat davri boshlandi</h3>
                        <p>Onlayn savdo platformalari sun'iy intellekt va tezkor yetkazib berish tizimlarini qanday rivojlantirmoqda?</p>
                        <div class="card-meta">📅 2 kun oldin | 👁️ 3.4k</div>
                    </div>
                </article>

                <article class="news-card">
                    <div class="card-image bg-biz4"><img src="./Imeges/bank.jpg" alt="FinTech"></div>
                    <div class="card-content">
                        <span class="category">Moliya / FinTech</span>
                        <h3>Raqamli banklar an'anaviy moliya tizimini qanday o'zgartirmoqda?</h3>
                        <p>Fintex startaplari an'anaviy banklarga nisbatan qanday qulayliklar va xizmatlarni taqdim etmoqda?</p>
                        <div class="card-meta">📅 3 kun oldin | 👁️ 5.0k</div>
                    </div>
                </article>
            </div>
        </section>

        <!-- Yon panel (Sidebar) -->
        <aside class="sidebar">
            <div class="widget">
                <h3>Biznes yo'nalishlari</h3>
                <ul class="tech-categories-list">
                    <li><a href="#">Venchur Fondlar <span>21</span></a></li>
                    <li><a href="#">FinTech <span>38</span></a></li>
                    <li><a href="#">E-Commerce <span>45</span></a></li>
                    <li><a href="#">EdTech <span>19</span></a></li>
                    <li><a href="#">SaaS loyihalar <span>27</span></a></li>
                </ul>
            </div>

            <div class="widget pitch-widget">
                <h3>Startap Pitches 💡</h3>
                <p style="font-size: 0.9rem; color: #4a5568; margin-bottom: 12px;">O'z loyihangiz uchun investor topmoqchimisiz? Bizning platformaga o'z taqdimotingizni yuboring.</p>
                <a href="#" class="btn-pitch">Pitch yuborish</a>
            </div>
        </aside>

    </main>

<?php require __DIR__ . '/inc/footer.php'; ?>
