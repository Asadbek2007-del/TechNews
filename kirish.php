<?php
require_once __DIR__ . '/inc/sozlamalar.php';
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

$pageTitle = 'Tizimga kirish - TechNews';
$pageCss = 'kirish.css';
$pageJs = '';
$activePage = 'kirish';
$isAuthPage = true;

$authError = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email = filter_var(trim((string) ($_POST['email'] ?? '')), FILTER_VALIDATE_EMAIL);
    $password = trim((string) ($_POST['password'] ?? ''));

    if (!$email) {
        $authError = "Iltimos, to'g'ri email manzil kiriting!";
    } elseif (strlen($password) < 6) {
        $authError = "Parol kamida 6 ta belgidan iborat bo'lishi kerak!";
    } else {
        $_SESSION['user_email'] = $email;
        header('Location: ./index.php');
        exit;
    }
}

require __DIR__ . '/inc/header.php';
?>

    <main class="container auth-container">
        <div class="auth-wrapper">
            <h2 class="auth-title">Hisobga kirish</h2>
            <?php if ($authError !== ''): ?>
                <div style="margin-bottom: 15px; padding: 12px; border-radius: 10px; background-color: #fee2e2; color: #b91c1c; font-weight: 600; text-align: center;">
                    ⚠️ <?= htmlspecialchars($authError, ENT_QUOTES, 'UTF-8') ?>
                </div>
            <?php endif; ?>
            <form class="auth-form" action="./kirish.php" method="POST">
                <div class="field-group">
                    <label class="field-label">Email manzil</label>
                    <input type="email" name="email" class="field-input" placeholder="nomingiz@mail.com" required>
                </div>
                <div class="field-group">
                    <label class="field-label">Parol</label>
                    <input type="password" name="password" class="field-input" placeholder="••••••••" required>
                </div>
                <button type="submit" class="auth-submit">Tizimga kirish</button>
            </form>
        </div>
    </main>

<?php require __DIR__ . '/inc/footer.php'; ?>

    <script src="./jq/jquery-4.0.0.js"></script>
    <script>
        $(function () {
            const $form = $('.auth-form');
            const $passInput = $('input[type="password"]');
            const $emailInput = $('input[type="email"]');
            const $submitBtn = $('.auth-submit');

            // 1. Navbar ichiga faqat ikonkalardan iborat UZ/RU va Tungi/Kunduzgi tugmalar
            const $controls = $('<div>').css({
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                marginLeft: '15px'
            });

            const $langBtn = $('<button>', {
                type: 'button',
                id: 'lang-toggle',
                title: 'UZ / RU'
            });

            const $themeBtn = $('<button>', {
                type: 'button',
                id: 'theme-toggle',
                title: 'Tungi / Kunduzgi rejim'
            });

            $langBtn.add($themeBtn).css({
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: '#fff',
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                fontSize: '1.15rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            });

            $controls.append($langBtn, $themeBtn);
            $('.navbar .container').append($controls);

            // 2. Tungi / Kunduzgi rejim (jQuery)
            let isDark = localStorage.getItem('technews_theme') === 'dark';

            function applyTheme() {
                $('body').toggleClass('dark-mode', isDark);
                $themeBtn.text(isDark ? '☀️' : '🌙');

                if (isDark) {
                    $('body').css({ backgroundColor: '#0f172a', color: '#e2e8f0' });
                    $('.navbar, .footer').css({ backgroundColor: '#020617' });
                    $('.auth-wrapper').css({
                        backgroundColor: '#1e293b',
                        borderColor: '#334155',
                        color: '#f8fafc'
                    });
                    $('.auth-title').css('color', '#93c5fd');
                    $('.field-label').css('color', '#cbd5e1');
                    $('.field-input').css({
                        backgroundColor: '#0f172a',
                        borderColor: '#334155',
                        color: '#ffffff'
                    });
                } else {
                    $('body').css({ backgroundColor: '#f0f4f8', color: '#1e293b' });
                    $('.navbar, .footer').css({ backgroundColor: '#1a202c' });
                    $('.auth-wrapper').css({
                        backgroundColor: '#ffffff',
                        borderColor: 'rgba(226, 232, 240, 0.8)',
                        color: '#1e293b'
                    });
                    $('.auth-title').css('color', '#1e3a8a');
                    $('.field-label').css('color', '#475569');
                    $('.field-input').css({
                        backgroundColor: '#f8fafc',
                        borderColor: '#e2e8f0',
                        color: '#0f172a'
                    });
                }
            }

            $themeBtn.on('click', function () {
                isDark = !isDark;
                localStorage.setItem('technews_theme', isDark ? 'dark' : 'light');
                applyTheme();
            });

            // 3. UZ / RU tarjima (jQuery)
            const dict = {
                uz: {
                    title: 'Tizimga kirish - TechNews',
                    nav: ['Bosh sahifa', 'Texnologiyalar', 'Gadjetlar', 'Dasturlash', 'Biznes & Startap', 'Kiberxavfsizlik', 'Kirish'],
                    authTitle: 'Hisobga kirish',
                    emailLabel: 'Email manzil',
                    passLabel: 'Parol',
                    submitBtn: 'Tizimga kirish',
                    shortPass: "⚠️ Parol kamida 6 ta belgidan iborat bo'lishi kerak!",
                    checking: '⏳ Tekshirilmoqda...',
                    success: "✅ Xush kelibsiz! Bosh sahifaga o'tilmoqda...",
                    footerDesc: "O'zbekistondagi eng yirik va tezkor texnologik portal. Biz bilan IT olamining markazida bo'ling.",
                    footerCols: ['Ruknlar', 'Bizning portal'],
                    footerLinks: ['Yangiliklar', 'Maqolalar', 'Intervyular', 'Tizimga kirish', 'Foydalanish shartlari', 'Maxfiylik siyosati'],
                    footerRights: '© 2026 TechNews. Barcha huquqlar himoyalangan.'
                },
                ru: {
                    title: 'Вход в систему - TechNews',
                    nav: ['Главная', 'Технологии', 'Гаджеты', 'Программирование', 'Бизнес и Стартапы', 'Кибербезопасность', 'Войти'],
                    authTitle: 'Вход в аккаунт',
                    emailLabel: 'Email адрес',
                    passLabel: 'Пароль',
                    submitBtn: 'Войти в систему',
                    shortPass: '⚠️ Пароль должен содержать не менее 6 символов!',
                    checking: '⏳ Проверка...',
                    success: '✅ Добро пожаловать! Переход на главную страницу...',
                    footerDesc: 'Крупнейший и самый оперативный технологический портал в Узбекистане. Будьте в центре IT-мира с нами.',
                    footerCols: ['Разделы', 'Наш портал'],
                    footerLinks: ['Новости', 'Статьи', 'Интервью', 'Вход в систему', 'Условия использования', 'Политика конфиденциальности'],
                    footerRights: '© 2026 TechNews. Все права защищены.'
                }
            };

            let currentLang = localStorage.getItem('technews_lang') || 'uz';

            function applyLang(lang) {
                const t = dict[lang];
                document.title = t.title;
                $langBtn.text(lang === 'uz' ? '🇺🇿' : '🇷🇺');

                $('.nav-links a').each(function (i) {
                    if (t.nav[i]) $(this).text(t.nav[i]);
                });

                $('.auth-title').text(t.authTitle);
                $('.field-label').eq(0).text(t.emailLabel);
                $('.field-label').eq(1).text(t.passLabel);
                $submitBtn.text(t.submitBtn);

                $('.footer-grid > div:first-child p').text(t.footerDesc);
                $('.footer-grid h4').each(function (i) {
                    if (t.footerCols[i]) $(this).text(t.footerCols[i]);
                });
                $('.footer-grid ul a').each(function (i) {
                    if (t.footerLinks[i]) $(this).text(t.footerLinks[i]);
                });
                $('.footer-bottom p').text(t.footerRights);
            }

            $langBtn.on('click', function () {
                currentLang = currentLang === 'uz' ? 'ru' : 'uz';
                localStorage.setItem('technews_lang', currentLang);
                applyLang(currentLang);
            });

            // 4. Xabar qutisi
            const $msgBox = $('<div>').css({
                display: 'none',
                marginTop: '15px',
                padding: '12px',
                borderRadius: '10px',
                fontSize: '0.9rem',
                fontWeight: '600',
                textAlign: 'center'
            });
            $form.append($msgBox);

            // 5. Parolni ko'rish / yashirish ko'zchasi
            $passInput.parent().css('position', 'relative');
            const $toggleBtn = $('<span>', { text: '👁️' }).css({
                position: 'absolute',
                right: '15px',
                top: '38px',
                cursor: 'pointer',
                fontSize: '1.2rem',
                userSelect: 'none'
            });
            $passInput.parent().append($toggleBtn);

            $toggleBtn.on('click', function () {
                const isPassword = $passInput.attr('type') === 'password';
                $passInput.attr('type', isPassword ? 'text' : 'password');
                $(this).text(isPassword ? '🙈' : '👁️');
            });

            // 6. Forma yuborilganda tekshirish va PHP ga jo'natish
            $form.on('submit', function (e) {
                const t = dict[currentLang];
                const email = String($emailInput.val() || '').trim();
                const parol = String($passInput.val() || '').trim();

                if (parol.length < 6) {
                    e.preventDefault();
                    $msgBox.css({
                        display: 'block',
                        backgroundColor: '#fee2e2',
                        color: '#b91c1c'
                    }).text(t.shortPass);
                    $passInput.css('border-color', '#ef4444');
                    return;
                }

                $passInput.css('border-color', '#22c55e');
                $submitBtn.text(t.checking);
                localStorage.setItem('userEmail', email);
            });

            applyTheme();
            applyLang(currentLang);
        });
    </script>
