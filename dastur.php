<?php
require_once __DIR__ . '/inc/sozlamalar.php';
$pageTitle = 'Dasturlash - TechNews';
$pageCss = 'dastur.css';
$pageJs = 'dastur.js';
$activePage = 'dastur';

require __DIR__ . '/inc/header.php';
?>

    <section class="page-header">
        <div class="container">
            <h1>Dasturlash olami</h1>
            <p>Zamonaviy freymworklar, kod yozish sirlari va dasturchilar uchun foydali maslahatlar</p>
        </div>
    </section>

    <main class="container main-content">
        <section class="news-feed">
            <h2>Dasturlash bo'yicha so'nggi maqolalar</h2>
            <div class="news-grid">
                <article class="news-card feature-card">
                    <div class="card-image bg-prog1"><img src="./Imeges/react.jpg" alt="React 19"></div>
                    <div class="card-content">
                        <span class="category">Web Dasturlash</span>
                        <h3>React 19 va yangi xususiyatlar: Nima o'zgardi?</h3>
                        <p>Frontend dasturchilar uzoq kutgan yangi versiyada Server Actions va yangi hooklar qanday ishlatilishini o'rganamiz.</p>
                        <div class="card-meta">📅 Bugun, 10:30 | 👁️ 4.2k</div>
                    </div>
                </article>

                <article class="news-card">
                    <div class="card-image bg-prog2"><img src="./Imeges/sai.jpg" alt="AI va Kod"></div>
                    <div class="card-content">
                        <span class="category">Sun'iy Intellekt va Kod</span>
                        <h3>Sun'iy intellekt yordamida dastur kodini 2 barobar tez yozish</h3>
                        <p>AI yordamchilardan to'g'ri foydalanish va ularni kundalik dasturlash jarayoniga integratsiya qilish bo'yicha maslahatlar.</p>
                        <div class="card-meta">📅 Kecha, 14:15 | 👁️ 5.6k</div>
                    </div>
                </article>

                <article class="news-card">
                    <div class="card-image bg-prog3"><img src="./Imeges/pyton.jpg" alt="Python va Go"></div>
                    <div class="card-content">
                        <span class="category">Backend</span>
                        <h3>Python va Go: Qaysi biri loyihalar uchun mos keladi?</h3>
                        <p>Katta hajmli ma'lumotlar bazasi va tezkor mikroservislar yaratishda ikkala tilning afzalliklari tahlili.</p>
                        <div class="card-meta">📅 2 kun oldin | 👁️ 3.8k</div>
                    </div>
                </article>

                <article class="news-card">
                    <div class="card-image bg-prog4"><img src="./Imeges/junior.jpg" alt="Junior dasturchilar"></div>
                    <div class="card-content">
                        <span class="category">Karyera</span>
                        <h3>Junior dasturchilar uchun 2026-yilda ish topish yo'llari</h3>
                        <p>Ish beruvchilar hozirgi kunda yosh mutaxassislardan qanday ko'nikmalar va portfolio talab qilmoqda? Batafsil qo'llanma.</p>
                        <div class="card-meta">📅 3 kun oldin | 👁️ 6.1k</div>
                    </div>
                </article>
            </div>
        </section>

        <aside class="sidebar">
            <div class="widget category-widget">
                <h3>Dasturlash tillari</h3>
                <ul class="tech-categories-list">
                    <li><a href="#">JavaScript / TypeScript <span>84</span></a></li>
                    <li><a href="#">Python <span>72</span></a></li>
                    <li><a href="#">Java / C# <span>45</span></a></li>
                    <li><a href="#">Go / Rust <span>33</span></a></li>
                    <li><a href="#">SQL / Database <span>50</span></a></li>
                </ul>
            </div>
            <div class="widget tip-widget">
                <h3>Foydali Maslahat</h3>
                <p>Har kuni kamida bitta kichik algoritmni yechish mantiqiy fikrlashni rivojlantiradi va intervyularga tayyorlaydi.</p>
            </div>
        </aside>
    </main>

<?php require __DIR__ . '/inc/footer.php'; ?>
