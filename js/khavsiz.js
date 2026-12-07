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
            background: #0284c7;
            transform: scale(1.08);
        }

        /* OQ (KUNDUZGI) REJIM */
        body.light-mode {
            background-color: #f8fafc !important;
            color: #1e293b !important;
        }
        body.light-mode .news-feed h2,
        body.light-mode .expert-section h2 {
            color: #0f172a !important;
        }
        body.light-mode .news-card,
        body.light-mode .expert-card,
        body.light-mode .widget:not(.alert-widget) {
            background-color: #ffffff !important;
            color: #1e293b !important;
            border-color: #e2e8f0 !important;
            box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06) !important;
        }
        body.light-mode .news-card h3,
        body.light-mode .expert-card h3,
        body.light-mode .widget:not(.alert-widget) h3 {
            color: #0f172a !important;
        }
        body.light-mode .news-card p,
        body.light-mode .expert-card p,
        body.light-mode .tech-categories-list a {
            color: #475569 !important;
        }
        body.light-mode .tech-categories-list a:hover {
            color: #0284c7 !important;
        }
        body.light-mode .tech-categories-list span {
            background: #f1f5f9 !important;
            color: #0284c7 !important;
            border-color: #cbd5e1 !important;
        }
        body.light-mode .card-meta {
            color: #64748b !important;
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
    themeBtn.title = "Oq / Qora rejim";

    controlsDiv.appendChild(langBtn);
    controlsDiv.appendChild(themeBtn);
    navContainer.appendChild(controlsDiv);

    // Asl holat qora; bosilganda oq (light) rejimga o'tadi
    let isLight = localStorage.getItem("technews_theme") === "light";

    function applyTheme() {
        document.body.classList.toggle("light-mode", isLight);
        themeBtn.textContent = isLight ? "🌙" : "☀️";
    }

    themeBtn.addEventListener("click", () => {
        isLight = !isLight;
        localStorage.setItem("technews_theme", isLight ? "light" : "dark");
        applyTheme();
    });

    const translations = {
        uz: {
            pageTitle: "Kiberxavfsizlik - TechNews",
            nav: ["Bosh sahifa", "Texnologiyalar", "Gadjetlar", "Dasturlash", "Biznes & Startap", "Kiberxavfsizlik", "Kirish"],
            cyberBadge: "🛡️ Kiber-Himoya Markazi",
            heroTitle: "Raqamli Dunyo Xavfsizligi va Hakerlikka Qarshi Kurash",
            heroDesc: "Ma'lumotlar sizib chiqishining oldini olish, shifrlash texnologiyalari va global kiber-tahdidlar tahlili.",
            status1: '<span class="dot active-dot"></span> Global xavf darajasi: <strong>O\'rtacha</strong>',
            status2: '📅 Bugun qaytarilgan hujumlar: <strong>14,280+</strong>',
            feedTitle: "Kiberxavfsizlik bo'yicha so'nggi tahlillar",
            cardCats: ["Zero-Day Zaifliklar", "Shifrlash & VPN", "Fishing (Phishing)"],
            cardTitles: [
                "Mashhur operatsion tizimlarda yangi xavfli xavfsizlik teshigi topildi",
                "Kvant kompyuterlari mavjud shifrlash usullarini buzib o'ta oladimi?",
                "Sun'iy intellekt yordamida uyushtirilayotgan yangi turdagi firibgarliklar"
            ],
            cardDescs: [
                "Mutaxassislar foydalanuvchilarga tizimni zudlik bilan yangilashni tavsiya qilishmoqda, aks holda shaxsiy ma'lumotlar xavf ostida qolishi mumkin.",
                "Kriptograflar kelajakdagi kvant hujumlariga bardosh bera oladigan yangi post-kvant shifrlash standartlarini faol ishlab chiqishmoqda.",
                "Tovoz va yuz qiyofasini soxtalashtirish (Deepfake) orqali bank xodimlarini aldash holatlari keskin ko'paydi."
            ],
            cardMetas: [
                "📅 Bugun, 12:10 | 👁️ 4.8k",
                "📅 Kecha, 15:00 | 👁️ 3.5k",
                "📅 2 kun oldin | 👁️ 6.2k"
            ],
            expertTitle: "Etik Hakerlik va Himoya Kurslari",
            expertCards: [
                {
                    title: "Ethical Hacking 101",
                    desc: "Noldan boshlab tarmoqlarni tekshirish va zaifliklarni topishni o'rganing.",
                    btn: "Kursni ko'rish"
                },
                {
                    title: "Pentest & Security",
                    desc: "Korporativ darajadagi xavfsizlik tizimlarini qurish va himoya qilish.",
                    btn: "Batafsil"
                }
            ],
            widgetTitles: ["Xavfsizlik Yo'nalishlari", "🚨 Shoshilinch Ogohlantirish"],
            cyberCats: [
                { name: "Tarmoq Himoyasi ", count: "52" },
                { name: "Etik Hakerlik (Ethical Hacking) ", count: "39" },
                { name: "Kriptografiya ", count: "21" },
                { name: "Kiber-Forensika ", count: "16" },
                { name: "Bulutli Xavfsizlik ", count: "28" }
            ],
            alertText: "Notanish havolalarga kirmang va shaxsiy parollaringizni hech qachon hech kimga bermang. Ikki bosqichli autentifikatsiyani (2FA) yoqib qo'ying.",
            footerDesc: "O'zbekistondagi eng yirik va tezkor texnologik portal. Biz bilan IT olamining markazida bo'ling.",
            footerCols: ["Ruknlar", "Biz bilan aloqa"],
            footerLinks: ["Yangiliklar", "Maqolalar", "Intervyular"],
            footerRights: "© 2026 TechNews. Barcha huquqlar himoyalangan."
        },
        ru: {
            pageTitle: "Кибербезопасность - TechNews",
            nav: ["Главная", "Технологии", "Гаджеты", "Программирование", "Бизнес и Стартапы", "Кибербезопасность", "Войти"],
            cyberBadge: "🛡️ Центр Киберзащиты",
            heroTitle: "Безопасность цифрового мира и борьба с хакерством",
            heroDesc: "Предотвращение утечек данных, технологии шифрования и анализ глобальных киберугроз.",
            status1: '<span class="dot active-dot"></span> Глобальный уровень угрозы: <strong>Средний</strong>',
            status2: '📅 Отражено атак сегодня: <strong>14,280+</strong>',
            feedTitle: "Последние аналитические материалы по кибербезопасности",
            cardCats: ["Уязвимости Zero-Day", "Шифрование и VPN", "Фишинг (Phishing)"],
            cardTitles: [
                "В популярных операционных системах обнаружена новая опасная уязвимость",
                "Смогут ли квантовые компьютеры взломать существующие методы шифрования?",
                "Новые виды мошенничества, организуемые с помощью искусственного интеллекта"
            ],
            cardDescs: [
                "Эксперты рекомендуют пользователям немедленно обновить систему, иначе личные данные могут оказаться под угрозой.",
                "Криптографы активно разрабатывают новые постквантовые стандарты шифрования, способные противостоять будущим квантовым атакам.",
                "Резко возросло число случаев обмана банковских сотрудников с помощью подделки голоса и лица (Deepfake)."
            ],
            cardMetas: [
                "📅 Сегодня, 12:10 | 👁️ 4.8k",
                "📅 Вчера, 15:00 | 👁️ 3.5k",
                "📅 2 дня назад | 👁️ 6.2k"
            ],
            expertTitle: "Курсы этичного хакинга и защиты",
            expertCards: [
                {
                    title: "Ethical Hacking 101",
                    desc: "Изучите проверку сетей и поиск уязвимостей с нуля.",
                    btn: "Смотреть курс"
                },
                {
                    title: "Pentest & Security",
                    desc: "Построение и защита корпоративных систем безопасности.",
                    btn: "Подробнее"
                }
            ],
            widgetTitles: ["Направления безопасности", "🚨 Срочное предупреждение"],
            cyberCats: [
                { name: "Защита сетей ", count: "52" },
                { name: "Этичный хакинг (Ethical Hacking) ", count: "39" },
                { name: "Криптография ", count: "21" },
                { name: "Кибер-форензика ", count: "16" },
                { name: "Облачная безопасность ", count: "28" }
            ],
            alertText: "Не переходите по незнакомым ссылкам и никогда никому не передавайте личные пароли. Включите двухфакторную аутентификацию (2FA).",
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

        document.querySelector(".cyber-badge").textContent = t.cyberBadge;
        document.querySelector(".cyber-hero h1").textContent = t.heroTitle;
        document.querySelector(".cyber-hero p").textContent = t.heroDesc;
        const statuses = document.querySelectorAll(".status-item");
        if (statuses[0]) statuses[0].innerHTML = t.status1;
        if (statuses[1]) statuses[1].innerHTML = t.status2;

        document.querySelector(".news-feed > h2").textContent = t.feedTitle;
        document.querySelectorAll(".news-card").forEach((card, i) => {
            if (t.cardCats[i]) card.querySelector(".category").textContent = t.cardCats[i];
            if (t.cardTitles[i]) card.querySelector("h3").textContent = t.cardTitles[i];
            if (t.cardDescs[i]) card.querySelector("p").textContent = t.cardDescs[i];
            if (t.cardMetas[i]) card.querySelector(".card-meta").textContent = t.cardMetas[i];
        });

        document.querySelector(".expert-section > h2").textContent = t.expertTitle;
        document.querySelectorAll(".expert-card").forEach((card, i) => {
            if (t.expertCards[i]) {
                card.querySelector("h3").textContent = t.expertCards[i].title;
                card.querySelector("p").textContent = t.expertCards[i].desc;
                card.querySelector(".expert-btn").textContent = t.expertCards[i].btn;
            }
        });

        document.querySelectorAll(".widget h3").forEach((el, i) => {
            if (t.widgetTitles[i]) el.textContent = t.widgetTitles[i];
        });
        document.querySelectorAll(".tech-categories-list a").forEach((a, i) => {
            if (t.cyberCats[i]) {
                a.innerHTML = `${t.cyberCats[i].name}<span>${t.cyberCats[i].count}</span>`;
            }
        });
        const alertPara = document.querySelector(".alert-widget p");
        if (alertPara) alertPara.textContent = t.alertText;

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