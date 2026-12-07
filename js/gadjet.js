document.addEventListener("DOMContentLoaded", () => {
    // 1. Tungi rejim va ikonka stillari (CSS faylga tegmasdan)
    const style = document.createElement("style");
    style.textContent = `
        .header-controls {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-left: 15px;
        }
        .icon-btn {
            background: rgba(255, 255, 255, 0.12);
            border: 1px solid rgba(255, 255, 255, 0.25);
            color: #fff;
            width: 38px;
            height: 38px;
            border-radius: 50%;
            font-size: 1.15rem;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: transform 0.2s ease, background 0.2s ease;
        }
        .icon-btn:hover {
            background: #3182ce;
            transform: scale(1.08);
        }

        /* TUNGI REJIM */
        body.dark-mode {
            background-color: #0f172a;
            color: #e2e8f0;
        }
        body.dark-mode .navbar,
        body.dark-mode .footer {
            background-color: #020617;
        }
        body.dark-mode .news-feed h2 {
            color: #93c5fd;
        }
        body.dark-mode .news-card,
        body.dark-mode .widget {
            background-color: #1e293b;
            color: #f8fafc;
            border-color: #334155;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
        }
        body.dark-mode .news-card h3,
        body.dark-mode .widget h3 {
            color: #f8fafc;
        }
        body.dark-mode .news-card p,
        body.dark-mode .widget p,
        body.dark-mode .tech-categories-list a {
            color: #cbd5e1 !important;
        }
        body.dark-mode .tech-categories-list a:hover {
            color: #60a5fa !important;
        }
        body.dark-mode .card-meta {
            color: #94a3b8;
            border-top-color: #334155;
        }
    `;
    document.head.appendChild(style);

    // 2. Navbar ichiga faqat ikonkalardan iborat tugmalarni qo'shish
    const navContainer = document.querySelector(".navbar .container");
    const controlsDiv = document.createElement("div");
    controlsDiv.className = "header-controls";

    const langBtn = document.createElement("button");
    langBtn.type = "button";
    langBtn.id = "lang-toggle";
    langBtn.className = "icon-btn";
    langBtn.title = "UZ / RU";

    const themeBtn = document.createElement("button");
    themeBtn.type = "button";
    themeBtn.id = "theme-toggle";
    themeBtn.className = "icon-btn";
    themeBtn.title = "Tungi / Kunduzgi rejim";

    controlsDiv.appendChild(langBtn);
    controlsDiv.appendChild(themeBtn);
    navContainer.appendChild(controlsDiv);

    // 3. Tungi / Kunduzgi rejim (boshqa sahifalar bilan umumiy xotira)
    let isDark = localStorage.getItem("technews_theme") === "dark";

    function applyTheme() {
        document.body.classList.toggle("dark-mode", isDark);
        themeBtn.textContent = isDark ? "☀️" : "🌙";
    }

    themeBtn.addEventListener("click", () => {
        isDark = !isDark;
        localStorage.setItem("technews_theme", isDark ? "dark" : "light");
        applyTheme();
    });

    // 4. Gadjetlar sahifasi uchun UZ / RU tarjima bazasi
    const translations = {
        uz: {
            pageTitle: "Gadjetlar - TechNews",
            nav: ["Bosh sahifa", "Texnologiyalar", "Gadjetlar", "Dasturlash", "Biznes & Startap", "Kiberxavfsizlik", "Kirish"],
            headerTitle: "Gadjetlar olami",
            headerDesc: "Eng so'nggi smartfonlar, aqlli soatlar, quloqchinlar va zamonaviy texnikalar sharhlari",
            feedTitle: "So'nggi gadjet yangiliklari",
            cardCats: ["Smartfonlar", "Aqlli Soatlar", "Quloqchinlar", "Portativ Konsollar"],
            cardTitles: [
                "Flagman smartfonlar kamerasi bo'yicha yangi rekord o'rnatdi",
                "Batareyasi 2 hafta chidaydigan yangi smart-soat sotuvga chiqdi",
                "Sun'iy intellektga ega simsiz quloqchinlar taqdim etildi",
                "Mobil geymerlar uchun yangi avlod o'yin konsoli sinovdan o'tmoqda"
            ],
            cardDescs: [
                "Kuni kecha taqdim etilgan yangi 200MP sensorli kamera professional darajadagi suratlarni olish imkonini bermoqda.",
                "Sportchilar va faol hayot tarzini yoqtiruvchilar uchun mo'ljallangan ushbu soat sog'liqni monitoring qilishda juda aniq.",
                "Ushbu quloqchinlar tashqi shovqinlarni 99% gacha o'chiribgina qolmay, chet tilini real vaqt rejimida tarjima qila oladi.",
                "Kuchli protsessor va yuqori chastotali ekranga ega ushbu qurilma eng og'ir o'yinlarni ham qotmasdan ishga tushiradi."
            ],
            cardMetas: [
                "📅 Bugun, 13:40 | 👁️ 3.1k",
                "📅 Kecha, 16:20 | 👁️ 2.8k",
                "📅 2 kun oldin | 👁️ 4.5k",
                "📅 3 kun oldin | 👁️ 1.9k"
            ],
            widgetTitles: ["Gadjet toifalari", "Hafta Hit Gadjeti"],
            gadgetCats: [
                { name: "Smartfonlar ", count: "56" },
                { name: "Planshetlar ", count: "18" },
                { name: "Aqlli Soatlar ", count: "29" },
                { name: "Quloqchinlar ", count: "37" },
                { name: "Aksessuarlar ", count: "44" }
            ],
            hitHtml: "Foydalanuvchilar o'rtasida eng ko'p tanlangan va ijobiy baholangan — <strong>Samsung / Apple</strong> flagman modellarining taqqoslama testi chiqdi.",
            footerDesc: "O'zbekistondagi eng yirik va tezkor texnologik portal. Biz bilan IT olamining markazida bo'ling.",
            footerCols: ["Ruknlar", "Biz bilan aloqa"],
            footerLinks: ["Yangiliklar", "Maqolalar", "Intervyular"],
            footerRights: "© 2026 TechNews. Barcha huquqlar himoyalangan."
        },
        ru: {
            pageTitle: "Гаджеты - TechNews",
            nav: ["Главная", "Технологии", "Гаджеты", "Программирование", "Бизнес и Стартапы", "Кибербезопасность", "Войти"],
            headerTitle: "Мир гаджетов",
            headerDesc: "Обзоры новейших смартфонов, умных часов, наушников и современной техники",
            feedTitle: "Последние новости гаджетов",
            cardCats: ["Смартфоны", "Умные часы", "Наушники", "Портативные консоли"],
            cardTitles: [
                "Флагманские смартфоны установили новый рекорд по камерам",
                "В продажу поступили новые смарт-часы с батареей на 2 недели",
                "Представлены беспроводные наушники с искусственным интеллектом",
                "Тестируется игровая консоль нового поколения для мобильных геймеров"
            ],
            cardDescs: [
                "Представленная накануне новая камера с сенсором 200 МП позволяет делать снимки профессионального уровня.",
                "Эти часы, созданные для спортсменов и любителей активного образа жизни, очень точно отслеживают состояние здоровья.",
                "Эти наушники не только подавляют до 99% внешних шумов, но и способны переводить иностранную речь в реальном времени.",
                "Устройство с мощным процессором и экраном высокой частоты запускает даже самые тяжелые игры без зависаний."
            ],
            cardMetas: [
                "📅 Сегодня, 13:40 | 👁️ 3.1k",
                "📅 Вчера, 16:20 | 👁️ 2.8k",
                "📅 2 дня назад | 👁️ 4.5k",
                "📅 3 дня назад | 👁️ 1.9k"
            ],
            widgetTitles: ["Категории гаджетов", "Хит гаджет недели"],
            gadgetCats: [
                { name: "Смартфоны ", count: "56" },
                { name: "Планшеты ", count: "18" },
                { name: "Умные часы ", count: "29" },
                { name: "Наушники ", count: "37" },
                { name: "Аксессуары ", count: "44" }
            ],
            hitHtml: "Вышел сравнительный тест флагманских моделей <strong>Samsung / Apple</strong>, получивших наибольшее количество положительных оценок пользователей.",
            footerDesc: "Крупнейший и самый оперативный технологический портал в Узбекистане. Будьте в центре IT-мира с нами.",
            footerCols: ["Разделы", "Контакты"],
            footerLinks: ["Новости", "Статьи", "Интервью"],
            footerRights: "© 2026 TechNews. Все права защищены."
        }
    };

    let currentLang = localStorage.getItem("technews_lang") || "uz";

    function applyLanguage(lang) {
        const t = translations[lang];
        document.title = t.pageTitle;
        document.documentElement.lang = lang;
        langBtn.textContent = lang === "uz" ? "🇺🇿" : "🇷🇺";

        // Navbar
        document.querySelectorAll(".nav-links a").forEach((el, i) => {
            if (t.nav[i]) el.textContent = t.nav[i];
        });

        // Page Header
        document.querySelector(".page-header h1").textContent = t.headerTitle;
        document.querySelector(".page-header p").textContent = t.headerDesc;

        // News Feed
        document.querySelector(".news-feed > h2").textContent = t.feedTitle;
        document.querySelectorAll(".news-card").forEach((card, i) => {
            if (t.cardCats[i]) card.querySelector(".category").textContent = t.cardCats[i];
            if (t.cardTitles[i]) card.querySelector("h3").textContent = t.cardTitles[i];
            if (t.cardDescs[i]) card.querySelector("p").textContent = t.cardDescs[i];
            if (t.cardMetas[i]) card.querySelector(".card-meta").textContent = t.cardMetas[i];
        });

        // Sidebar
        document.querySelectorAll(".widget h3").forEach((el, i) => {
            if (t.widgetTitles[i]) el.textContent = t.widgetTitles[i];
        });
        document.querySelectorAll(".tech-categories-list a").forEach((a, i) => {
            if (t.gadgetCats[i]) {
                a.innerHTML = `${t.gadgetCats[i].name}<span>${t.gadgetCats[i].count}</span>`;
            }
        });
        const hitPara = document.querySelector(".sidebar .widget:nth-child(2) p");
        if (hitPara) hitPara.innerHTML = t.hitHtml;

        // Footer
        document.querySelector(".footer-grid > div:first-child p").textContent = t.footerDesc;
        document.querySelectorAll(".footer-grid h4").forEach((el, i) => {
            if (t.footerCols[i]) el.textContent = t.footerCols[i];
        });
        document.querySelectorAll(".footer-grid ul a").forEach((el, i) => {
            if (t.footerLinks[i]) el.textContent = t.footerLinks[i];
        });
        document.querySelector(".footer-bottom p").textContent = t.footerRights;
    }

    langBtn.addEventListener("click", () => {
        currentLang = currentLang === "uz" ? "ru" : "uz";
        localStorage.setItem("technews_lang", currentLang);
        applyLanguage(currentLang);
    });

    applyTheme();
    applyLanguage(currentLang);
});