<?php
require_once __DIR__ . '/inc/sozlamalar.php';
$pageTitle = 'Texnologiyalar - TechNews';
$pageCss = 'texno.css';
$pageJs = 'textno.js';
$activePage = 'texno';

require __DIR__ . '/inc/header.php';
?>

    <!-- Sahifa sarlavhasi -->
    <section class="page-header">
        <div class="container">
            <h1>Texnologiyalar olami</h1>
            <p>Zamonaviy innovatsiyalar, kelajak gadjetlari va ilg'or texnologik yangiliklar</p>
        </div>
    </section>

    <!-- Asosiy qism -->
    <main class="container main-content">
        
        <!-- Yangiliklar lentasi -->
        <section class="news-feed">
            <h2>So'nggi texnologik yangiliklar</h2>
            
            <div class="news-grid">
                <article class="news-card">
                    <div class="card-image bg-tech1"><img src="./Imeges/ai1.jpg" alt="Sun'iy yo'ldosh aloqasi"></div>
                    <div class="card-content">
                        <span class="category">Innovatsiya</span>
                        <h3>Sun'iy yo'ldosh aloqasi oddiy smartfonlarga qanday ta'sir qiladi?</h3>
                        <p>Yangi avlod aloqa texnologiyalari yordamida endi istalgan nuqtadan to'g'ridan-to'g'ri internetga ulanish imkoniyati yaratilmoqda.</p>
                        <div class="card-meta">📅 Bugun, 11:15 | 👁️ 2.4k</div>
                    </div>
                </article>

                <article class="news-card">
                    <div class="card-image bg-tech2"><img src="./Imeges/chip1.jpg" alt="2 nanometrli chiplar"></div>
                    <div class="card-content">
                        <span class="category">Yarimo'tkazgichlar</span>
                        <h3>2 nanometrli chiplar ommaviy ishlab chiqarishga tayyorlanmoqda</h3>
                        <p>Jahonning yetakchi chip ishlab chiqaruvchilari energiya samaradorligini keskin oshiruvchi yangi texnologiyaga o'tishmoqda.</p>
                        <div class="card-meta">📅 Kecha, 15:40 | 👁️ 4.1k</div>
                    </div>
                </article>

                <article class="news-card">
                    <div class="card-image bg-tech3"><img src="./Imeges/robot1.jpg" alt="Android robotlar"></div>
                    <div class="card-content">
                        <span class="category">Robototexnika</span>
                        <h3>Inson qiyofasidagi android robotlar zavodlarda ish boshladi</h3>
                        <p>Sanoat korxonalari og'ir va xavfli jarayonlarni bajarish uchun sun'iy intellektga ega robotlardan foydalanishni kengaytirmoqda.</p>
                        <div class="card-meta">📅 2 kun oldin | 👁️ 3.9k</div>
                    </div>
                </article>

                <article class="news-card">
                    <div class="card-image bg-tech4"><img src="./Imeges/kuyosh.png" alt="Quyosh batareyalari"></div>
                    <div class="card-content">
                        <span class="category">Energetika</span>
                        <h3>Quyosh batareyalarining yangi avlodi 40% yuqori samaradorlik ko'rsatmoqda</h3>
                        <p>Olimlar yaratgan yangi perovskit asosidagi elementlar quyosh energiyasini elektrga aylantirishda rekord natija qayd etdi.</p>
                        <div class="card-meta">📅 3 kun oldin | 👁️ 1.7k</div>
                    </div>
                </article>
            </div>
        </section>

        <!-- Yon panel (Sidebar) -->
        <aside class="sidebar">
            <div class="widget">
                <h3>Texnologiya yo'nalishlari</h3>
                <ul class="tech-categories-list">
                    <li><a href="#">Sun'iy Intellekt <span>42</span></a></li>
                    <li><a href="#">Kvant Fizikasi <span>15</span></a></li>
                    <li><a href="#">Nanotexnologiyalar <span>24</span></a></li>
                    <li><a href="#">Robototexnika <span>31</span></a></li>
                    <li><a href="#">Yashil Energetika <span>19</span></a></li>
                </ul>
            </div>

            <div class="widget">
                <h3>Muhim E'lon</h3>
                <p style="font-size: 0.9rem; color: #4a5568;">Kelasi hafta Toshkentda bo'lib o'tadigan "TechFuture 2026" xalqaro ko'rgazmasiga ro'yxatdan o'tish boshlandi.</p>
            </div>
        </aside>

    </main>

<?php require __DIR__ . '/inc/footer.php'; ?>
