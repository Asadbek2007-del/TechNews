document.addEventListener("DOMContentLoaded", () => {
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
            background: #10b981;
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
        body.dark-mode .news-card,
        body.dark-mode .widget {
            background-color: #1e293b;
            color: #f8fafc;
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
            color: #34d399 !important;
        }
        body.dark-mode .widget h3 {
            border-bottom-color: #334155;
        }
        body.dark-mode .tech-categories-list span {
            background: #0f172a;
            color: #6ee7b7;
        }
    `;
    document.head.appendChild(style);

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

    const translations = {
        uz: {
            pageTitle: "Biznes & Startap - TechNews",
            nav: ["Bosh sahifa", "Texnologiyalar", "Gadjetlar", "Dasturlash", "Biznes & Startap", "Kiberxavfsizlik", "Kirish"],
            headerTitle: "Biznes & Startaplar olami",
            stats: ["Venchur investitsiyalar", "Yangi startaplar"],
            feedTitle: "Startaplar va venchur yangiliklari",
            cardCats: ["Investitsiya", "Startap Akademiyasi", "E-Commerce", "Moliya / FinTech"],
            cardTitles: [
                "Markaziy Osiyodagi startaplar rekord darajada investitsiya jalb qildi",
                "G'oyadan \"Unicorn\" kompaniyasigacha: Muvaffaqiyat sirlari",
                "Elektron tijorat bozorida yangi raqobat davri boshlandi",
                "Raqamli banklar an'anaviy moliya tizimini qanday o'zgartirmoqda?"
            ],
            cardDescs: [
                "Mintaqamizdagi yosh IT loyihalar xalqaro fondlardan millionlab dollar sarmoya olishga muvaffaq bo'ldi.",
                "O'z biznesini noldan boshlamoqchi bo'lgan tadbirkorlar uchun muhim maslahatlar va xatolar tahlili.",
                "Onlayn savdo platformalari sun'iy intellekt va tezkor yetkazib berish tizimlarini qanday rivojlantirmoqda?",
                "Fintex startaplari an'anaviy banklarga nisbatan qanday qulayliklar va xizmatlarni taqdim etmoqda?"
            ],
            cardMetas: [
                "📅 Bugun, 09:15 | 👁️ 2.9k",
                "📅 Kecha, 17:30 | 👁️ 4.1k",
                "📅 2 kun oldin | 👁️ 3.4k",
                "📅 3 kun oldin | 👁️ 5.0k"
            ],
            widgetTitles: ["Biznes yo'nalishlari", "Startap Pitches 💡"],
            bizCats: [
                { name: "Venchur Fondlar ", count: "21" },
                { name: "FinTech ", count: "38" },
                { name: "E-Commerce ", count: "45" },
                { name: "EdTech ", count: "19" },
                { name: "SaaS loyihalar ", count: "27" }
            ],
            pitchDesc: "O'z loyihangiz uchun investor topmoqchimisiz? Bizning platformaga o'z taqdimotingizni yuboring.",
            pitchBtn: "Pitch yuborish",
            footerDesc: "O'zbekistondagi eng yirik va tezkor texnologik portal. Biz bilan IT olamining markazida bo'ling.",
            footerCols: ["Ruknlar", "Biz bilan aloqa"],
            footerLinks: ["Yangiliklar", "Maqolalar", "Intervyular"],
            footerRights: "© 2026 TechNews. Barcha huquqlar himoyalangan."
        },
        ru: {
            pageTitle: "Бизнес и Стартапы - TechNews",
            nav: ["Главная", "Технологии", "Гаджеты", "Программирование", "Бизнес и Стартапы", "Кибербезопасность", "Войти"],
            headerTitle: "Мир бизнеса и стартапов",
            stats: ["Венчурные инвестиции", "Новые стартапы"],
            feedTitle: "Новости стартапов и венчурного рынка",
            cardCats: ["Инвестиции", "Академия стартапов", "E-Commerce", "Финансы / FinTech"],
            cardTitles: [
                "Стартапы Центральной Азии привлекли рекордный объем инвестиций",
                "От идеи до компании «Unicorn»: секреты успеха",
                "В электронной коммерции началась новая эпоха конкуренции",
                "Как цифровые банки меняют традиционную финансовую систему?"
            ],
            cardDescs: [
                "Молодые IT-проекты нашего региона сумели привлечь миллионы долларов инвестиций от международных фондов.",
                "Важные советы и разбор ошибок для предпринимателей, желающих начать бизнес с нуля.",
                "Как онлайн-платформы развивают искусственный интеллект и системы быстрой доставки?",
                "Какие удобства и сервисы предлагают финтех-стартапы по сравнению с традиционными банками?"
            ],
            cardMetas: [
                "📅 Сегодня, 09:15 | 👁️ 2.9k",
                "📅 Вчера, 17:30 | 👁️ 4.1k",
                "📅 2 дня назад | 👁️ 3.4k",
                "📅 3 дня назад | 👁️ 5.0k"
            ],
            widgetTitles: ["Направления бизнеса", "Питчи стартапов 💡"],
            bizCats: [
                { name: "Венчурные фонды ", count: "21" },
                { name: "FinTech ", count: "38" },
                { name: "E-Commerce ", count: "45" },
                { name: "EdTech ", count: "19" },
                { name: "SaaS проекты ", count: "27" }
            ],
            pitchDesc: "Хотите найти инвестора для своего проекта? Отправьте свою презентацию через нашу платформу.",
            pitchBtn: "Отправить питч",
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

        document.querySelectorAll(".nav-links a").forEach((el, i) => {
            if (t.nav[i]) el.textContent = t.nav[i];
        });

        document.querySelector(".page-header h1").textContent = t.headerTitle;
        document.querySelectorAll(".stat-item p").forEach((el, i) => {
            if (t.stats[i]) el.textContent = t.stats[i];
        });

        document.querySelector(".news-feed > h2").textContent = t.feedTitle;
        document.querySelectorAll(".news-card").forEach((card, i) => {
            if (t.cardCats[i]) card.querySelector(".category").textContent = t.cardCats[i];
            if (t.cardTitles[i]) card.querySelector("h3").textContent = t.cardTitles[i];
            if (t.cardDescs[i]) card.querySelector("p").textContent = t.cardDescs[i];
            if (t.cardMetas[i]) card.querySelector(".card-meta").textContent = t.cardMetas[i];
        });

        document.querySelectorAll(".widget h3").forEach((el, i) => {
            if (t.widgetTitles[i]) el.textContent = t.widgetTitles[i];
        });
        document.querySelectorAll(".tech-categories-list a").forEach((a, i) => {
            if (t.bizCats[i]) {
                a.innerHTML = `${t.bizCats[i].name}<span>${t.bizCats[i].count}</span>`;
            }
        });

        const pitchPara = document.querySelector(".pitch-widget p");
        if (pitchPara) pitchPara.textContent = t.pitchDesc;
        const pitchBtn = document.querySelector(".btn-pitch");
        if (pitchBtn) pitchBtn.textContent = t.pitchBtn;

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