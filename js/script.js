document.addEventListener("DOMContentLoaded", () => {
    const style = document.createElement("style");
    style.innerHTML = `
        .header-controls { display: flex; align-items: center; gap: 10px; margin-left: 15px; }
        .icon-btn {
            background: rgba(255, 255, 255, 0.1); border: 1px solid rgba(255, 255, 255, 0.2);
            color: #fff; width: 38px; height: 38px; border-radius: 50%; font-size: 1.15rem;
            cursor: pointer; display: flex; align-items: center; justify-content: center; transition: 0.3s;
        }
        .icon-btn:hover { background: #3182ce; transform: scale(1.08); }
        .category-box.active-cat { background-color: #3182ce !important; color: #fff !important; }
        .bg-game { background-color: #e53e3e; }
        .bg-space { background-color: #319795; }

        /* MODAL OYNA */
        .article-modal {
            display: none; position: fixed; z-index: 1000; left: 0; top: 0;
            width: 100%; height: 100%; background: rgba(0, 0, 0, 0.75);
            align-items: center; justify-content: center; padding: 20px;
        }
        .article-modal.open { display: flex; }
        .modal-box {
            background: #fff; color: #2d3748; max-width: 650px; width: 100%;
            max-height: 85vh; overflow-y: auto; border-radius: 10px;
            padding: 25px; position: relative; box-shadow: 0 15px 30px rgba(0,0,0,0.3);
        }
        .modal-close {
            position: absolute; top: 12px; right: 18px; font-size: 26px;
            cursor: pointer; border: none; background: none; color: #718096;
        }
        .modal-badge {
            display: inline-block; background: #3182ce; color: #fff;
            padding: 4px 12px; border-radius: 15px; font-size: 0.8rem; margin-bottom: 10px;
        }
        .modal-meta { font-size: 0.85rem; color: #718096; margin: 10px 0 15px; border-bottom: 1px solid #e2e8f0; padding-bottom: 10px; }
        .modal-body p { margin-bottom: 12px; line-height: 1.6; }

        /* TUNGI REJIM */
        body.dark-mode { background-color: #0f172a; color: #e2e8f0; }
        body.dark-mode .navbar, body.dark-mode .footer { background-color: #020617; }
        body.dark-mode .category-box, body.dark-mode .news-card,
        body.dark-mode .video-card, body.dark-mode .widget, body.dark-mode .modal-box {
            background-color: #1e293b; color: #f8fafc; box-shadow: 0 4px 10px rgba(0,0,0,0.4);
        }
        body.dark-mode .news-card p, body.dark-mode .modal-body p { color: #cbd5e1; }
        body.dark-mode .trending-list a { color: #e2e8f0; }
        body.dark-mode .tag { background-color: #334155; color: #cbd5e1; }
        body.dark-mode .newsletter input { background-color: #0f172a; border-color: #334155; color: #fff; }
    `;
    document.head.appendChild(style);

        const newsGrid = document.querySelector(".news-grid");
    if (newsGrid) {
        newsGrid.insertAdjacentHTML("beforeend", `
            <article class="news-card">
                <div class="card-image bg-game"><img src="./Imeges/gta.jpg" alt="GTA VI"></div>
                <div class="card-content">
                    <span class="category">O'yinlar (Gaming)</span>
                    <h3>GTA VI o'yinining yangi treyleri rekord o'rnatdi</h3>
                    <p>O'yin sanoatidagi eng kutilgan loyiha bir sutka ichida yuz millionlab ko'rishlar sonini to'pladi.</p>
                    <div class="card-meta">📅 4 kun oldin | 👁️ 9.5k</div>
                </div>
            </article>
            <article class="news-card">
                <div class="card-image bg-space"><img src="./Imeges/mars.jpg" alt="Mars"></div>
                <div class="card-content">
                    <span class="category">Koinot va Ilm-fan</span>
                    <h3>Marsga uchirilgan yangi sun'iy yo'ldosh ilk suratlarni yubordi</h3>
                    <p>Qizil sayyora yuzasida suv izlari bo'lishi mumkin bo'lgan yangi kraterlar aniqlandi.</p>
                    <div class="card-meta">📅 5 kun oldin | 👁️ 4.3k</div>
                </div>
            </article>
        `);
    }


    const navContainer = document.querySelector(".navbar .container");
    const controlsDiv = document.createElement("div");
    controlsDiv.className = "header-controls";
    const langBtn = document.createElement("button");
    langBtn.className = "icon-btn";
    const themeBtn = document.createElement("button");
    themeBtn.className = "icon-btn";
    controlsDiv.append(langBtn, themeBtn);
    navContainer.appendChild(controlsDiv);

    const modal = document.createElement("div");
    modal.className = "article-modal";
    modal.innerHTML = `<div class="modal-box"><button class="modal-close">&times;</button><span class="modal-badge"></span><h2></h2><div class="modal-meta"></div><div class="modal-body"></div></div>`;
    document.body.appendChild(modal);
    modal.querySelector(".modal-close").onclick = () => modal.classList.remove("open");
    modal.onclick = (e) => { if (e.target === modal) modal.classList.remove("open"); };

    let isDark = localStorage.getItem("technews_theme") === "dark";
    const applyTheme = () => {
        document.body.classList.toggle("dark-mode", isDark);
        themeBtn.textContent = isDark ? "☀️" : "🌙";
    };
    themeBtn.onclick = () => { isDark = !isDark; localStorage.setItem("technews_theme", isDark ? "dark" : "light"); applyTheme(); };
    applyTheme();
    let currentLang = localStorage.getItem("technews_lang") || "uz";

    const data = {
        uz: {
            nav: ["Bosh sahifa", "Texnologiyalar", "Gadjetlar", "Dasturlash", "Biznes & Startap", "Kiberxavfsizlik", "Kirish"],
            badge: "Kun Mavzusi",
            heroTitle: "Kvant kompyuterlari davri boshlanmoqda: Yangi super-mikrosxemalar taqdim etildi",
            heroDesc: "Bugun dunyoning yetakchi laboratoriyalaridan birida ma'lumotlarni hisoblash tezligini 1000 barobarga oshiradigan yangi kvant protsessorlari sinovdan o'tdi.",
            heroBtn: "Maqolani o'qish",
            heroFull: [
                "Bugun dunyoning yetakchi kvant laboratoriyalaridan birida hisoblash tezligini 1000 barobarga oshiradigan yangi kvant mikrosxemalari sinovdan o'tkazildi.",
                "Ushbu texnologiya tibbiyotda yangi dorilarni yaratish, murakkab iqlim modellarini hisoblash va kiberxavfsizlikni yangi bosqichga olib chiqadi."
            ],
            cats: ["💻 Dasturlash", "📱 Smartfonlar", "🤖 Sun'iy Intellekt", "🎮 O'yinlar (Gaming)", "🚀 Koinot va Ilm-fan"],
            latest: "Soʻnggi yangiliklar",
            cCats: ["Sun'iy Intellekt", "Smartfonlar", "Dasturlash", "Kiberxavfsizlik", "O'yinlar (Gaming)", "Koinot va Ilm-fan"],
            cTitles: [
                "Sun'iy intellekt tibbiyotda yangi inqilob qilmoqda",
                "Yangi avlod smartfonlari taqdim etildi",
                "2026-yilda trendda bo'lgan dasturlash tillari",
                "Katta bank tizimlariga global hakerlik hujumi qaytarildi",
                "GTA VI o'yinining yangi treyleri rekord o'rnatdi",
                "Marsga uchirilgan yangi sun'iy yo'ldosh ilk suratlarni yubordi"
            ],
            cDescs: [
                "Yangi neyron tarmoqlari shifokorlarga kasalliklarni bir necha soniya ichida aniqlashga yordam beryapti...",
                "Kuni kecha eng yirik texnologik kompaniya o'zining bukiluvchan va batareyasi 3 kun yetadigan flagmanini namoyish etdi.",
                "Bu yil qaysi tillarni o'rganish sizga yuqori daromadli ish topish imkonini beradi? Batafsil tahlil.",
                "Xalqaro kiberxavfsizlik mutaxassislari birgalikda yuz minglab foydalanuvchilarning pullarini himoya qilib qolishdi.",
                "O'yin sanoatidagi eng kutilgan loyiha bir sutka ichida yuz millionlab ko'rishlar sonini to'pladi.",
                "Qizil sayyora yuzasida suv izlari bo'lishi mumkin bo'lgan yangi kraterlar aniqlandi."
            ],
            cFull: [
                ["Zamonaviy sun'iy intellekt algoritmlari rentgen va MRT tasvirlarini inson ko'zidan ko'ra aniqroq tahlil qilmoqda.", "Yangi neyron tarmoq saraton va yurak kasalliklarini eng erta bosqichda 99% aniqlik bilan topishga qodir."],
                ["Yangi flagman smartfon mustahkam titan korpus, bukiluvchan ekran va yangi avlod batareyasi bilan jihozlangan.", "Bir marta quvvatlash orqali telefondan 72 soat davomida faol foydalanish mumkin."],
                ["2026-yilda Python, TypeScript, Rust va Go dasturlash tillariga talab har qachongidan ham yuqori.", "Sun'iy intellekt loyihalari ko'paygani sababli Python yetakchilikni saqlab turibdi."],
                ["Xalqaro kiberxavfsizlik markazi yirik banklarga uyushtirilgan keng ko'lamli hujumni bartaraf etdi.", "Avtomatlashtirilgan himoya tizimlari tahdidni 3 daqiqa ichida bloklagan."],
                ["Rockstar Games taqdim etgan navbatdagi treyler ilk 24 soatda 150 million martadan ortiq tomosha qilindi.", "Videoda o'yinning yangilangan grafikasi va ulkan ochiq dunyosi ko'rsatilgan."],
                ["Yangi orbital zond Mars yuzasini yuqori aniqlikda suratga olib, Yerga ilk ma'lumotlarni uzatdi.", "Olimlar suratlarda qadimgi daryo o'zanlariga o'xshash tuzilmalarni aniqlashdi."]
            ]
        },
        ru: {
            nav: ["Главная", "Технологии", "Гаджеты", "Программирование", "Бизнес и Стартапы", "Кибербезопасность", "Войти"],
            badge: "Тема дня",
            heroTitle: "Начинается эра квантовых компьютеров: представлены новые супермикросхемы",
            heroDesc: "Сегодня в одной из ведущих лабораторий мира прошли испытания новых квантовых процессоров, увеличивающих скорость вычислений в 1000 раз.",
            heroBtn: "Читать статью",
            heroFull: [
                "Сегодня в ведущей квантовой лаборатории прошли испытания новых микросхем, увеличивающих скорость вычислений в 1000 раз.",
                "Эта технология позволит создавать новые лекарства и вывести кибербезопасность на новый уровень."
            ],
            cats: ["💻 Программирование", "📱 Смартфоны", "🤖 Искусственный интеллект", "🎮 Игры (Gaming)", "🚀 Космос и Наука"],
            latest: "Последние новости",
            cCats: ["Искусственный интеллект", "Смартфоны", "Программирование", "Кибербезопасность", "Игры (Gaming)", "Космос и Наука"],
            cTitles: [
                "Искусственный интеллект совершает новую революцию в медицине",
                "Представлено новое поколение смартфонов",
                "Популярные языки программирования в 2026 году",
                "Отражена глобальная хакерская атака на крупные банковские системы",
                "Новый трейлер игры GTA VI побил рекорд просмотров",
                "Новый спутник на орбите Марса прислал первые снимки"
            ],
            cDescs: [
                "Новые нейронные сети помогают врачам выявлять заболевания за считанные секунды...",
                "Накануне крупнейшая компания представила свой складной флагман с батареей на 3 дня.",
                "Изучение каких языков в этом году позволит вам найти высокооплачиваемую работу?",
                "Международные эксперты по кибербезопасности защитили средства сотен тысяч пользователей.",
                "Самый ожидаемый проект игровой индустрии собрал сотни миллионов просмотров за сутки.",
                "На поверхности Красной планеты обнаружены новые кратеры, где могут быть следы воды."
            ],
            cFull: [
                ["Современные алгоритмы ИИ анализируют рентген и МРТ точнее человеческого глаза.", "Новая нейросеть выявляет заболевания на ранней стадии с точностью 99%."],
                ["Новый смартфон оснащен титановым корпусом, складным экраном и мощной батареей.", "Одного заряда хватает на 72 часа активного использования."],
                ["В 2026 году спрос на Python, TypeScript, Rust и Go выше, чем когда-либо.", "Благодаря проектам в сфере ИИ Python сохраняет лидерство."],
                ["Специалисты кибербезопасности отразили масштабную атаку на крупные банки.", "Автоматизированные системы заблокировали угрозу за 3 минуты."],
                ["Новый трейлер от Rockstar Games набрал более 150 миллионов просмотров за 24 часа.", "В видео показаны обновленная графика и огромный открытый мир."],
                ["Новый орбитальный зонд сделал снимки Марса и передал первые данные на Землю.", "Ученые заметили структуры, напоминающие древние русла рек."]
            ]
        }
    };

    const openModal = (cat, title, meta, paragraphs) => {
        modal.querySelector(".modal-badge").textContent = cat;
        modal.querySelector("h2").textContent = title;
        modal.querySelector(".modal-meta").textContent = meta;
        modal.querySelector(".modal-body").innerHTML = paragraphs.map(p => `<p>${p}</p>`).join("");
        modal.classList.add("open");
    };

    const heroBtn = document.querySelector(".hero-section .btn-main");
    if (heroBtn) {
        heroBtn.onclick = (e) => {
            e.preventDefault();
            const t = data[currentLang];
            openModal(t.badge, t.heroTitle, "📅 Bugun / Сегодня | 👁️ 12.4k", t.heroFull);
        };
    }

    const keys = ["ai", "smartphones", "dev", "cyber", "gaming", "space"];
    const boxKeys = ["dev", "smartphones", "ai", "gaming", "space"];
    const cards = document.querySelectorAll(".news-card");
    const boxes = document.querySelectorAll(".category-box");
    let activeKey = null;

    cards.forEach((card, i) => {
        card.dataset.filter = keys[i];
        card.onclick = () => {
            const t = data[currentLang];
            openModal(t.cCats[i], t.cTitles[i], card.querySelector(".card-meta").textContent, t.cFull[i]);
        };
    });

    boxes.forEach((box, i) => {
        box.onclick = () => {
            const key = boxKeys[i];
            activeKey = (activeKey === key) ? null : key;
            boxes.forEach(b => b.classList.remove("active-cat"));
            if (activeKey) box.classList.add("active-cat");
            cards.forEach(c => c.style.display = (!activeKey || c.dataset.filter === activeKey) ? "flex" : "none");
        };
    });

    const applyLang = (lang) => {
        const t = data[lang];
        langBtn.textContent = lang === "uz" ? "🇷🇺" : "🇺🇿";
        document.querySelectorAll(".nav-links a").forEach((el, i) => { if (t.nav[i]) el.textContent = t.nav[i]; });
        document.querySelector(".hero-section .badge").textContent = t.badge;
        document.querySelector(".hero-section h2").textContent = t.heroTitle;
        document.querySelector(".hero-section p").textContent = t.heroDesc;
        heroBtn.textContent = t.heroBtn;
        boxes.forEach((el, i) => { if (t.cats[i]) el.textContent = t.cats[i]; });
        document.querySelector(".news-feed > h2").textContent = t.latest;
        cards.forEach((c, i) => {
            c.querySelector(".category").textContent = t.cCats[i];
            c.querySelector("h3").textContent = t.cTitles[i];
            c.querySelector("p").textContent = t.cDescs[i];
        });
    };

    langBtn.onclick = () => {
        currentLang = currentLang === "uz" ? "ru" : "uz";
        localStorage.setItem("technews_lang", currentLang);
        applyLang(currentLang);
    };
    applyLang(currentLang);
});
