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
            color: #60a5fa !important;
        }
        body.dark-mode .widget h3 {
            border-bottom-color: #334155;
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
            pageTitle: "Texnologiyalar - TechNews",
            nav: ["Bosh sahifa", "Texnologiyalar", "Gadjetlar", "Dasturlash", "Biznes & Startap", "Kiberxavfsizlik", "Kirish"],
            headerTitle: "Texnologiyalar olami",
            headerDesc: "Zamonaviy innovatsiyalar, kelajak gadjetlari va ilg'or texnologik yangiliklar",
            feedTitle: "So'nggi texnologik yangiliklar",
            cardCats: ["Innovatsiya", "Yarimo'tkazgichlar", "Robototexnika", "Energetika"],
            cardTitles: [
                "Sun'iy yo'ldosh aloqasi oddiy smartfonlarga qanday ta'sir qiladi?",
                "2 nanometrli chiplar ommaviy ishlab chiqarishga tayyorlanmoqda",
                "Inson qiyofasidagi android robotlar zavodlarda ish boshladi",
                "Quyosh batareyalarining yangi avlodi 40% yuqori samaradorlik ko'rsatmoqda"
            ],
            cardDescs: [
                "Yangi avlod aloqa texnologiyalari yordamida endi istalgan nuqtadan to'g'ridan-to'g'ri internetga ulanish imkoniyati yaratilmoqda.",
                "Jahonning yetakchi chip ishlab chiqaruvchilari energiya samaradorligini keskin oshiruvchi yangi texnologiyaga o'tishmoqda.",
                "Sanoat korxonalari og'ir va xavfli jarayonlarni bajarish uchun sun'iy intellektga ega robotlardan foydalanishni kengaytirmoqda.",
                "Olimlar yaratgan yangi perovskit asosidagi elementlar quyosh energiyasini elektrga aylantirishda rekord natija qayd etdi."
            ],
            cardMetas: [
                "📅 Bugun, 11:15 | 👁️ 2.4k",
                "📅 Kecha, 15:40 | 👁️ 4.1k",
                "📅 2 kun oldin | 👁️ 3.9k",
                "📅 3 kun oldin | 👁️ 1.7k"
            ],
            widgetTitles: ["Texnologiya yo'nalishlari", "Muhim E'lon"],
            techCats: [
                { name: "Sun'iy Intellekt ", count: "42" },
                { name: "Kvant Fizikasi ", count: "15" },
                { name: "Nanotexnologiyalar ", count: "24" },
                { name: "Robototexnika ", count: "31" },
                { name: "Yashil Energetika ", count: "19" }
            ],
            announcementText: "Kelasi hafta Toshkentda bo'lib o'tadigan \"TechFuture 2026\" xalqaro ko'rgazmasiga ro'yxatdan o'tish boshlandi.",
            footerDesc: "O'zbekistondagi eng yirik va tezkor texnologik portal. Biz bilan IT olamining markazida bo'ling.",
            footerCols: ["Ruknlar", "Biz bilan aloqa"],
            footerLinks: ["Yangiliklar", "Maqolalar", "Intervyular"],
            footerRights: "© 2026 TechNews. Barcha huquqlar himoyalangan."
        },
        ru: {
            pageTitle: "Технологии - TechNews",
            nav: ["Главная", "Технологии", "Гаджеты", "Программирование", "Бизнес и Стартапы", "Кибербезопасность", "Войти"],
            headerTitle: "Мир технологий",
            headerDesc: "Современные инновации, гаджеты будущего и передовые технологические новости",
            feedTitle: "Последние технологические новости",
            cardCats: ["Инновации", "Полупроводники", "Робототехника", "Энергетика"],
            cardTitles: [
                "Как спутниковая связь повлияет на обычные смартфоны?",
                "2-нанометровые чипы готовятся к массовому производству",
                "Человекоподобные роботы-андроиды начали работу на заводах",
                "Новое поколение солнечных батарей показывает на 40% более высокую эффективность"
            ],
            cardDescs: [
                "Благодаря технологиям связи нового поколения создается возможность подключаться к интернету напрямую из любой точки.",
                "Ведущие мировые производители чипов переходят на новую технологию, резко повышающую энергоэффективность.",
                "Промышленные предприятия расширяют использование роботов с искусственным интеллектом для тяжелых и опасных процессов.",
                "Новые элементы на основе перовскита, созданные учеными, показали рекордный результат в преобразовании солнечной энергии в электричество."
            ],
            cardMetas: [
                "📅 Сегодня, 11:15 | 👁️ 2.4k",
                "📅 Вчера, 15:40 | 👁️ 4.1k",
                "📅 2 дня назад | 👁️ 3.9k",
                "📅 3 дня назад | 👁️ 1.7k"
            ],
            widgetTitles: ["Направления технологий", "Важное объявление"],
            techCats: [
                { name: "Искусственный интеллект ", count: "42" },
                { name: "Квантовая физика ", count: "15" },
                { name: "Нанотехнологии ", count: "24" },
                { name: "Робототехника ", count: "31" },
                { name: "Зеленая энергетика ", count: "19" }
            ],
            announcementText: "Открыта регистрация на международную выставку \"TechFuture 2026\", которая пройдет в Ташкенте на следующей неделе.",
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
        document.querySelector(".page-header p").textContent = t.headerDesc;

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
            if (t.techCats[i]) {
                a.innerHTML = `${t.techCats[i].name}<span>${t.techCats[i].count}</span>`;
            }
        });
        const announcePara = document.querySelector(".sidebar .widget:nth-child(2) p");
        if (announcePara) announcePara.textContent = t.announcementText;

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