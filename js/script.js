document.addEventListener("DOMContentLoaded", () => {
    // 1. Tungi rejim stillarini JS orqali avtomatik qo'shish (CSS faylga tegmaslik uchun)
    const style = document.createElement("style");
    style.innerHTML = `
        .header-controls {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-left: 15px;
        }
        .icon-btn {
            background: rgba(255, 255, 255, 0.1);
            border: 1px solid rgba(255, 255, 255, 0.2);
            color: #fff;
            width: 38px;
            height: 38px;
            border-radius: 50%;
            font-size: 1.15rem;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
        }
        .icon-btn:hover {
            background: #3182ce;
            transform: scale(1.08);
        }

        /* TUNGI REJIM (DARK MODE) STILLARI */
        body.dark-mode {
            background-color: #0f172a;
            color: #e2e8f0;
        }
        body.dark-mode .navbar {
            background-color: #020617;
            border-bottom: 1px solid #1e293b;
        }
        body.dark-mode .category-box,
        body.dark-mode .news-card,
        body.dark-mode .video-card,
        body.dark-mode .widget {
            background-color: #1e293b;
            color: #f8fafc;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.4);
        }
        body.dark-mode .news-card p {
            color: #94a3b8;
        }
        body.dark-mode .widget h3 {
            border-bottom-color: #334155;
        }
        body.dark-mode .trending-list a {
            color: #e2e8f0;
        }
        body.dark-mode .trending-list a:hover {
            color: #60a5fa;
        }
        body.dark-mode .tag {
            background-color: #334155;
            color: #cbd5e1;
        }
        body.dark-mode .tag:hover {
            background-color: #3182ce;
            color: #fff;
        }
        body.dark-mode .newsletter input {
            background-color: #0f172a;
            border-color: #334155;
            color: #fff;
        }
        body.dark-mode .footer {
            background-color: #020617;
        }
    `;
    document.head.appendChild(style);

    // 2. Navbar ichiga faqat ikonkalardan iborat tugmalarni joylashtirish
    const navContainer = document.querySelector(".navbar .container");
    const controlsDiv = document.createElement("div");
    controlsDiv.className = "header-controls";

    const langBtn = document.createElement("button");
    langBtn.className = "icon-btn";
    langBtn.id = "lang-toggle";
    langBtn.title = "Tilni o'zgartirish / Сменить язык";

    const themeBtn = document.createElement("button");
    themeBtn.className = "icon-btn";
    themeBtn.id = "theme-toggle";
    themeBtn.title = "Tungi/Kunduzgi rejim";

    controlsDiv.appendChild(langBtn);
    controlsDiv.appendChild(themeBtn);
    navContainer.appendChild(controlsDiv);

    // 3. TUNGI VA KUNDUZGI REJIM LOGIKASI
    let isDark = localStorage.getItem("technews_theme") === "dark";

    function applyTheme() {
        if (isDark) {
            document.body.classList.add("dark-mode");
            themeBtn.textContent = "☀️"; // Tungi rejimda kunduzga qaytish ikonkasi
        } else {
            document.body.classList.remove("dark-mode");
            themeBtn.textContent = "🌙"; // Kunduzgi rejimda tunga o'tish ikonkasi
        }
    }

    themeBtn.addEventListener("click", () => {
        isDark = !isDark;
        localStorage.setItem("technews_theme", isDark ? "dark" : "light");
        applyTheme();
    });

    applyTheme();

    // 4. O'ZBEKCHA VA RUSCHA TARJIMALAR BAZASI
    const translations = {
        uz: {
            nav: ["Bosh sahifa", "Texnologiyalar", "Gadjetlar", "Dasturlash", "Biznes & Startap", "Kiberxavfsizlik", "Kirish"],
            badge: "Kun Mavzusi",
            heroTitle: "Kvant kompyuterlari davri boshlanmoqda: Yangi super-mikrosxemalar taqdim etildi",
            heroDesc: "Bugun dunyoning yetakchi laboratoriyalaridan birida ma'lumotlarni hisoblash tezligini 1000 barobarga oshiradigan yangi kvant protsessorlari sinovdan o'tdi.",
            heroBtn: "Maqolani o'qish",
            categories: ["💻 Dasturlash", "📱 Smartfonlar", "🤖 Sun'iy Intellekt", "🎮 O'yinlar (Gaming)", "🚀 Koinot va Ilm-fan"],
            latestNews: "Soʻnggi yangiliklar",
            cardCats: ["Sun'iy Intellekt", "Gadjetlar", "Dasturlash", "Kiberxavfsizlik"],
            cardTitles: [
                "Sun'iy intellekt tibbiyotda yangi inqilob qilmoqda",
                "Yangi avlod smartfonlari taqdim etildi",
                "2026-yilda trendda bo'lgan dasturlash tillari",
                "Katta bank tizimlariga global hakerlik hujumi qaytarildi"
            ],
            cardDescs: [
                "Yangi neyron tarmoqlari shifokorlarga kasalliklarni bir necha soniya ichida aniqlashga yordam beryapti...",
                "Kuni kecha eng yirik texnologik kompaniya o'zining bukiluvchan va batareyasi 3 kun yetadigan flagmanini namoyish etdi.",
                "Bu yil qaysi tillarni o'rganish sizga yuqori daromadli ish topish imkonini beradi? Batafsil tahlil.",
                "Xalqaro kiberxavfsizlik mutaxassislari birgalikda yuz minglab foydalanuvchilarning pullarini himoya qilib qolishdi."
            ],
            cardMetas: [
                "📅 Bugun, 14:20 | 👁️ 1.2k",
                "📅 Kecha, 18:05 | 👁️ 3.4k",
                "📅 2 kun oldin | 👁️ 5.8k",
                "📅 3 kun oldin | 👁️ 2.1k"
            ],
            videoTitle: "Video Sharhlar",
            videoThumbs: ["▶ Video pleyer o'rni", "▶ Video pleyer o'rni"],
            videoCards: [
                "iPhone 17 Pro Max qurilmasining to'liq tahlili",
                "PlayStation 6 konsoli haqida ilk rasmiy ma'lumotlar"
            ],
            widgets: ["Eng ko'p o'qilgan maqolalar", "Ommabop teglar", "Yangiliklarga obuna bo'ling"],
            trending: [
                "Telegramda yangi maxfiylik funksiyalari ishga tushdi",
                "Uydan turib dollarda daromad topish mumkin bo'lgan 5 ta kasb",
                "Kriptovalyuta bozorida keskin ko'tarilish kutilmoqda"
            ],
            newsletterDesc: "Eng qaynoq IT yangiliklarni pochtangizga qabul qiling.",
            newsletterPlaceholder: "Email manzilingiz",
            newsletterBtn: "Obuna bo'lish",
            footerDesc: "O'zbekistondagi eng yirik va tezkor texnologik portal. Biz bilan IT olamining markazida bo'ling.",
            footerCols: ["Ruknlar", "Biz bilan aloqa"],
            footerLinks: ["Yangiliklar", "Maqolalar", "Intervyular"],
            footerRights: "© 2026 TechNews. Barcha huquqlar himoyalangan."
        },
        ru: {
            nav: ["Главная", "Технологии", "Гаджеты", "Программирование", "Бизнес и Стартапы", "Кибербезопасность", "Войти"],
            badge: "Тема дня",
            heroTitle: "Начинается эра квантовых компьютеров: представлены новые супермикросхемы",
            heroDesc: "Сегодня в одной из ведущих лабораторий мира прошли испытания новых квантовых процессоров, увеличивающих скорость вычислений в 1000 раз.",
            heroBtn: "Читать статью",
            categories: ["💻 Программирование", "📱 Смартфоны", "🤖 Искусственный интеллект", "🎮 Игры (Gaming)", "🚀 Космос и Наука"],
            latestNews: "Последние новости",
            cardCats: ["Искусственный интеллект", "Гаджеты", "Программирование", "Кибербезопасность"],
            cardTitles: [
                "Искусственный интеллект совершает новую революцию в медицине",
                "Представлено новое поколение смартфонов",
                "Популярные языки программирования в 2026 году",
                "Отражена глобальная хакерская атака на крупные банковские системы"
            ],
            cardDescs: [
                "Новые нейронные сети помогают врачам выявлять заболевания за считанные секунды...",
                "Накануне крупнейшая технологическая компания представила свой складной флагман с батареей на 3 дня.",
                "Изучение каких языков в этом году позволит вам найти высокооплачиваемую работу? Подробный анализ.",
                "Международные эксперты по кибербезопасности совместно защитили средства сотен тысяч пользователей."
            ],
            cardMetas: [
                "📅 Сегодня, 14:20 | 👁️ 1.2k",
                "📅 Вчера, 18:05 | 👁️ 3.4k",
                "📅 2 дня назад | 👁️ 5.8k",
                "📅 3 дня назад | 👁️ 2.1k"
            ],
            videoTitle: "Видеообзоры",
            videoThumbs: ["▶ Место видеоплеера", "▶ Место видеоплеера"],
            videoCards: [
                "Полный обзор устройства iPhone 17 Pro Max",
                "Первая официальная информация о консоли PlayStation 6"
            ],
            widgets: ["Самые читаемые статьи", "Популярные теги", "Подпишитесь на новости"],
            trending: [
                "В Telegram запущены новые функции конфиденциальности",
                "5 профессий, позволяющих зарабатывать в долларах из дома",
                "На рынке криптовалют ожидается резкий рост"
            ],
            newsletterDesc: "Получайте самые горячие IT-новости на свою почту.",
            newsletterPlaceholder: "Ваш Email адрес",
            newsletterBtn: "Подписаться",
            footerDesc: "Крупнейший и самый оперативный технологический портал в Узбекистане. Будьте в центре IT-мира с нами.",
            footerCols: ["Разделы", "Контакты"],
            footerLinks: ["Новости", "Статьи", "Интервью"],
            footerRights: "© 2026 TechNews. Все права защищены."
        }
    };

    let currentLang = localStorage.getItem("technews_lang") || "uz";

    function applyLanguage(lang) {
        const t = translations[lang];
        // Bayroq ikonkasi (hozirgi tilni ko'rsatadi)
        langBtn.textContent = lang === "uz" ? "🇺🇿" : "🇷🇺";

        // Navbar
        document.querySelectorAll(".nav-links a").forEach((el, i) => {
            if (t.nav[i]) el.textContent = t.nav[i];
        });

        // Hero
        document.querySelector(".badge").textContent = t.badge;
        document.querySelector(".hero-content h2").textContent = t.heroTitle;
        document.querySelector(".hero-content p").textContent = t.heroDesc;
        document.querySelector(".btn-main").textContent = t.heroBtn;

        // Kategoriyalar
        document.querySelectorAll(".category-box").forEach((el, i) => {
            if (t.categories[i]) el.textContent = t.categories[i];
        });

        // Yangiliklar
        document.querySelector(".news-feed > h2").textContent = t.latestNews;
        document.querySelectorAll(".news-card").forEach((card, i) => {
            if (t.cardCats[i]) card.querySelector(".category").textContent = t.cardCats[i];
            if (t.cardTitles[i]) card.querySelector("h3").textContent = t.cardTitles[i];
            if (t.cardDescs[i]) card.querySelector("p").textContent = t.cardDescs[i];
            if (t.cardMetas[i]) card.querySelector(".card-meta").textContent = t.cardMetas[i];
        });

        // Video sharhlar
        document.querySelector(".video-section h2").textContent = t.videoTitle;
        document.querySelectorAll(".video-thumb").forEach((el, i) => {
            if (t.videoThumbs[i]) el.textContent = t.videoThumbs[i];
        });
        document.querySelectorAll(".video-card h4").forEach((el, i) => {
            if (t.videoCards[i]) el.textContent = t.videoCards[i];
        });

        // Sidebar
        document.querySelectorAll(".widget h3").forEach((el, i) => {
            if (t.widgets[i]) el.textContent = t.widgets[i];
        });
        document.querySelectorAll(".trending-list a").forEach((el, i) => {
            if (t.trending[i]) el.textContent = t.trending[i];
        });
        document.querySelector(".newsletter p").textContent = t.newsletterDesc;
        document.querySelector(".newsletter input").placeholder = t.newsletterPlaceholder;
        document.querySelector(".newsletter button").textContent = t.newsletterBtn;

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

    // Sahifa ochilganda oxirgi tanlangan tilni qo'llash
    applyLanguage(currentLang);
});