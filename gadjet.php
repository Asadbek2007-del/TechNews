<?php
require_once __DIR__ . '/inc/sozlamalar.php';
$pageTitle = 'Gadjetlar - TechNews';
$pageCss = 'gatjet.css';
$pageJs = 'gadjet.js';
$activePage = 'gadjet';

require __DIR__ . '/inc/header.php';
?>

    <!-- Sahifa sarlavhasi -->
    <section class="page-header">
        <div class="container">
            <h1>Gadjetlar olami</h1>
            <p>Eng so'nggi smartfonlar, aqlli soatlar, quloqchinlar va zamonaviy texnikalar sharhlari</p>
        </div>
    </section>

    <!-- Asosiy qism -->
    <main class="container main-content">
        
        <!-- Yangiliklar lentasi -->
        <section class="news-feed">
            <h2>So'nggi gadjet yangiliklari</h2>
            
            <div class="news-grid">
                <article class="news-card">
                    <div class="card-image bg-gadget1"><img src="./Imeges/telefon.jpg" alt="Smartfonlar"></div>
                    <div class="card-content">
                        <span class="category">Smartfonlar</span>
                        <h3>Flagman smartfonlar kamerasi bo'yicha yangi rekord o'rnatdi</h3>
                        <p>Kuni kecha taqdim etilgan yangi 200MP sensorli kamera professional darajadagi suratlarni olish imkonini bermoqda.</p>
                        <div class="card-meta">📅 Bugun, 13:40 | 👁️ 3.1k</div>
                    </div>
                </article>

                <article class="news-card">
                    <div class="card-image bg-gadget2"><img src="./Imeges/soat.jpg" alt="Aqlli soatlar"></div>
                    <div class="card-content">
                        <span class="category">Aqlli Soatlar</span>
                        <h3>Batareyasi 2 hafta chidaydigan yangi smart-soat sotuvga chiqdi</h3>
                        <p>Sportchilar va faol hayot tarzini yoqtiruvchilar uchun mo'ljallangan ushbu soat sog'liqni monitoring qilishda juda aniq.</p>
                        <div class="card-meta">📅 Kecha, 16:20 | 👁️ 2.8k</div>
                    </div>
                </article>

                <article class="news-card">
                    <div class="card-image bg-gadget3"><img src="./Imeges/quloqchinlar.jpg" alt="Simsiz quloqchinlar"></div>
                    <div class="card-content">
                        <span class="category">Quloqchinlar</span>
                        <h3>Sun'iy intellektga ega simsiz quloqchinlar taqdim etildi</h3>
                        <p>Ushbu quloqchinlar tashqi shovqinlarni 99% gacha o'chiribgina qolmay, chet tilini real vaqt rejimida tarjima qila oladi.</p>
                        <div class="card-meta">📅 2 kun oldin | 👁️ 4.5k</div>
                    </div>
                </article>

                <article class="news-card">
                    <div class="card-image bg-gadget4"><img src="./Imeges/kortativ konsollar.jpg" alt="Portativ konsollar"></div>
                    <div class="card-content">
                        <span class="category">Portativ Konsollar</span>
                        <h3>Mobil geymerlar uchun yangi avlod o'yin konsoli sinovdan o'tmoqda</h3>
                        <p>Kuchli protsessor va yuqori chastotali ekranga ega ushbu qurilma eng og'ir o'yinlarni ham qotmasdan ishga tushiradi.</p>
                        <div class="card-meta">📅 3 kun oldin | 👁️ 1.9k</div>
                    </div>
                </article>
            </div>
        </section>

        <!-- Yon panel (Sidebar) -->
        <aside class="sidebar">
            <div class="widget">
                <h3>Gadjet toifalari</h3>
                <ul class="tech-categories-list">
                    <li><a href="#">Smartfonlar <span>56</span></a></li>
                    <li><a href="#">Planshetlar <span>18</span></a></li>
                    <li><a href="#">Aqlli Soatlar <span>29</span></a></li>
                    <li><a href="#">Quloqchinlar <span>37</span></a></li>
                    <li><a href="#">Aksessuarlar <span>44</span></a></li>
                </ul>
            </div>

            <div class="widget">
                <h3>Hafta Hit Gadjeti</h3>
                <p style="font-size: 0.9rem; color: #4a5568;">Foydalanuvchilar o'rtasida eng ko'p tanlangan va ijobiy baholangan — <strong>Samsung / Apple</strong> flagman modellarining taqqoslama testi chiqdi.</p>
            </div>
        </aside>

    </main>

<?php require __DIR__ . '/inc/footer.php'; ?>
