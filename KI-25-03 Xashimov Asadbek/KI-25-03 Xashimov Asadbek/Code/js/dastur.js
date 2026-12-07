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
            background: #2563eb;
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
        body.dark-mode .widget:not(.tip-widget),
        body.dark-mode .category-widget {
            background: #1e293b !important;
            color: #f8fafc;
            border-color: #334155;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.35);
        }
        body.dark-mode .news-card h3,
        body.dark-mode .widget:not(.tip-widget) h3 {
            color: #f8fafc;
        }
        body.dark-mode .news-card p,
        body.dark-mode .tech-categories-list a {
            color: #cbd5e1 !important;
        }
        body.dark-mode .tech-categories-list a:hover {
            color: #60a5fa !important;
        }
        body.dark-mode .category {
            background: rgba(37, 99, 235, 0.2);
            color: #93c5fd;
        }
        body.dark-mode .card-meta {
            color: #94a3b8;
            border-top-color: #334155;
        }
        body.dark-mode .tech-categories-list span {
            background: #0f172a;
            color: #93c5fd;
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
            pageTitle: "Dasturlash - TechNews",
            nav: ["Bosh sahifa", "Texnologiyalar", "Gadjetlar", "Dasturlash", "Biznes & Startap", "Kiberxavfsizlik", "Kirish"],
            headerTitle: "Dasturlash olami",
            headerDesc: "Zamonaviy dasturlash tillari, freymvorklar, sun'iy intellekt va kodlash bo'yicha foydali maqolalar",
            feedTitle: "Dasturlash bo'yicha so'nggi maqolalar",
            widgetTitle: "Dasturlash yo'nalishlari",
            tipTitle: "Kun Maslahati 💡",
            footerDesc: "O'zbekistondagi eng yirik va tezkor texnologik portal. Biz bilan IT olamining markazida bo'ling.",
            footerCols: ["Ruknlar", "Biz bilan aloqa"],
            footerLinks: ["Yangiliklar", "Maqolalar", "Intervyular"],
            footerRights: "© 2026 TechNews. Barcha huquqlar himoyalangan."
        },
        ru: {
            pageTitle: "Программирование - TechNews",
            nav: ["Главная", "Технологии", "Гаджеты", "Программирование", "Бизнес и Стартапы", "Кибербезопасность", "Войти"],
            headerTitle: "Мир программирования",
            headerDesc: "Современные языки программирования, фреймворки, искусственный интеллект и полезные статьи по разработке",
            feedTitle: "Последние статьи по программированию",
            widgetTitle: "Направления разработки",
            tipTitle: "Совет дня 💡",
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

        const h1 = document.querySelector(".page-header h1");
        const hp = document.querySelector(".page-header p");
        if (h1) h1.textContent = t.headerTitle;
        if (hp) hp.textContent = t.headerDesc;

        const feedH2 = document.querySelector(".news-feed > h2");
        if (feedH2) feedH2.textContent = t.feedTitle;

        const catH3 = document.querySelector(".category-widget h3, .sidebar .widget:first-child h3");
        if (catH3) catH3.textContent = t.widgetTitle;

        const tipH3 = document.querySelector(".tip-widget h3");
        if (tipH3) tipH3.textContent = t.tipTitle;

        const fDesc = document.querySelector(".footer-grid > div:first-child p");
        if (fDesc) fDesc.textContent = t.footerDesc;

        document.querySelectorAll(".footer-grid h4").forEach((el, i) => {
            if (t.footerCols[i]) el.textContent = t.footerCols[i];
        });
        document.querySelectorAll(".footer-grid ul a").forEach((el, i) => {
            if (t.footerLinks[i]) el.textContent = t.footerLinks[i];
        });
        const fBottom = document.querySelector(".footer-bottom p");
        if (fBottom) fBottom.textContent = t.footerRights;
    }

    langBtn.addEventListener("click", () => {
        currentLang = currentLang === "uz" ? "ru" : "uz";
        localStorage.setItem("technews_lang", currentLang);
        applyLanguage(currentLang);
    });

    applyTheme();
    applyLanguage(currentLang);
});