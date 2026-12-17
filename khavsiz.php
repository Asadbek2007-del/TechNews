<?php
require_once __DIR__ . '/inc/sozlamalar.php';
$pageTitle = 'Kiberxavfsizlik - TechNews';
$pageCss = 'khavsiz.css';
$pageJs = 'khavsiz.js';
$activePage = 'khavsiz';

require __DIR__ . '/inc/header.php';
?>

    <!-- 1-SECTION: Hero / Sarlavha qismi -->
    <section class="cyber-hero">
        <div class="container">
            <div class="cyber-badge">🛡️ Kiber-Himoya Markazi</div>
            <h1>Raqamli Dunyo Xavfsizligi va Hakerlikka Qarshi Kurash</h1>
            <p>Ma'lumotlar sizib chiqishining oldini olish, shifrlash texnologiyalari va global kiber-tahdidlar tahlili.</p>
            
            <div class="threat-status-bar">
                <div class="status-item">
                    <span class="dot active-dot"></span> Global xavf darajasi: <strong>O'rtacha</strong>
                </div>
                <div class="status-item">
                    📅 Bugun qaytarilgan hujumlar: <strong>14,280+</strong>
                </div>
            </div>
        </div>
    </section>

    <!-- Asosiy qism (Grid) -->
    <main class="container main-content">
        
        <div class="left-content-area">
            
            <!-- 2-SECTION: Yangiliklar lentasi -->
            <section class="news-feed">
                <h2>Kiberxavfsizlik bo'yicha so'nggi tahlillar</h2>
                
                <div class="news-grid">
                    <article class="news-card">
                        <div class="card-image bg-cyber1"><img src="./Imeges/zero.jpg" alt="Zero-Day Zaifliklar"></div>
                        <div class="card-content">
                            <span class="category">Zero-Day Zaifliklar</span>
                            <h3>Mashhur operatsion tizimlarda yangi xavfli xavfsizlik teshigi topildi</h3>
                            <p>Mutaxassislar foydalanuvchilarga tizimni zudlik bilan yangilashni tavsiya qilishmoqda, aks holda shaxsiy ma'lumotlar xavf ostida qolishi mumkin.</p>
                            <div class="card-meta">📅 Bugun, 12:10 | 👁️ 4.8k</div>
                        </div>
                    </article>

                    <article class="news-card">
                        <div class="card-image bg-cyber2"><img src="./Imeges/shifr.jpg" alt="Shifrlash va VPN"></div>
                        <div class="card-content">
                            <span class="category">Shifrlash &amp; VPN</span>
                            <h3>Kvant kompyuterlari mavjud shifrlash usullarini buzib o'ta oladimi?</h3>
                            <p>Kriptograflar kelajakdagi kvant hujumlariga bardosh bera oladigan yangi post-kvant shifrlash standartlarini faol ishlab chiqishmoqda.</p>
                            <div class="card-meta">📅 Kecha, 15:00 | 👁️ 3.5k</div>
                        </div>
                    </article>

                    <article class="news-card">
                        <div class="card-image bg-cyber3"><img src="./Imeges/firib.jpg" alt="Phishing"></div>
                        <div class="card-content">
                            <span class="category">Fishing (Phishing)</span>
                            <h3>Sun'iy intellekt yordamida uyushtirilayotgan yangi turdagi firibgarliklar</h3>
                            <p>Tovoz va yuz qiyofasini soxtalashtirish (Deepfake) orqali bank xodimlarini aldash holatlari keskin ko'paydi.</p>
                            <div class="card-meta">📅 2 kun oldin | 👁️ 6.2k</div>
                        </div>
                    </article>
                </div>
            </section>

            <!-- 3-SECTION: Ekspert Maslahatlari va Kurslar -->
            <section class="expert-section">
                <h2>Etik Hakerlik va Himoya Kurslari</h2>
                <div class="expert-grid">
                    <div class="expert-card">
                        <div class="expert-icon">🎯</div>
                        <h3>Ethical Hacking 101</h3>
                        <p>Noldan boshlab tarmoqlarni tekshirish va zaifliklarni topishni o'rganing.</p>
                        <a href="#" class="expert-btn">Kursni ko'rish</a>
                    </div>
                    <div class="expert-card">
                        <div class="expert-icon">🔒</div>
                        <h3>Pentest &amp; Security</h3>
                        <p>Korporativ darajadagi xavfsizlik tizimlarini qurish va himoya qilish.</p>
                        <a href="#" class="expert-btn">Batafsil</a>
                    </div>
                </div>
            </section>

        </div>

        <!-- Yon panel (Sidebar) -->
        <aside class="sidebar">
            <div class="widget">
                <h3>Xavfsizlik Yo'nalishlari</h3>
                <ul class="tech-categories-list">
                    <li><a href="#">Tarmoq Himoyasi <span>52</span></a></li>
                    <li><a href="#">Etik Hakerlik (Ethical Hacking) <span>39</span></a></li>
                    <li><a href="#">Kriptografiya <span>21</span></a></li>
                    <li><a href="#">Kiber-Forensika <span>16</span></a></li>
                    <li><a href="#">Bulutli Xavfsizlik <span>28</span></a></li>
                </ul>
            </div>

            <div class="widget alert-widget">
                <h3>🚨 Shoshilinch Ogohlantirish</h3>
                <p style="font-size: 0.9rem; color: #cbd5e0; line-height: 1.5;">Notanish havolalarga kirmang va shaxsiy parollaringizni hech qachon hech kimga bermang. Ikki bosqichli autentifikatsiyani (2FA) yoqib qo'ying.</p>
            </div>
        </aside>

    </main>

<?php require __DIR__ . '/inc/footer.php'; ?>
