<?php
require_once __DIR__ . '/../inc/sozlamalar.php';
$pageTitle = 'Tizimga kirish - TechNews';
$pageCss = 'kirish.css';
$activePage = 'kirish';
require __DIR__ . '/../inc/header.php';
?>

<main class="container auth-container">
        <div class="auth-wrapper">
            <h2 class="auth-title">Hisobga kirish</h2>
            <form class="auth-form" action="/index.php">
                <div class="field-group">
                    <label class="field-label">Email manzil</label>
                    <input type="email" class="field-input" placeholder="nomingiz@mail.com" required>
                </div>
                <div class="field-group">
                    <label class="field-label">Parol</label>
                    <input type="password" class="field-input" placeholder="••••••••" required>
                </div>
                <button type="submit" class="auth-submit">Tizimga kirish</button>
            </form>
        </div>
    </main>

<script src="/js/jquery-4.0.0.js"></script>
<script>
    $(function () {
        const $form = $('.auth-form');
        const $passInput = $('input[type="password"]');
        const $emailInput = $('input[type="email"]');
        const $submitBtn = $('.auth-submit');

        // 1. Xabar qutisini yaratish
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

        // 2. Parolni ko'rish / yashirish ko'zchasi (👁️)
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

        // 3. Kirish tugmasi bosilganda tekshirish
        $form.on('submit', function (e) {
            e.preventDefault();

            const email = String($emailInput.val() || '').trim();
            const parol = String($passInput.val() || '').trim();

            if (parol.length < 6) {
                $msgBox.css({
                    display: 'block',
                    backgroundColor: '#fee2e2',
                    color: '#b91c1c'
                }).text("⚠️ Parol kamida 6 ta belgidan iborat bo'lishi kerak!");
                $passInput.css('border-color', '#ef4444');
                return;
            }

            // Hammasi to'g'ri bo'lsa:
            $passInput.css('border-color', '#22c55e');
            $submitBtn.text('⏳ Tekshirilmoqda...');

            setTimeout(function () {
                $msgBox.css({
                    display: 'block',
                    backgroundColor: '#dcfce7',
                    color: '#15803d'
                }).text("✅ Xush kelibsiz! Bosh sahifaga o'tilmoqda...");

                localStorage.setItem('userEmail', email);

                setTimeout(function () {
                    window.location.href = '/index.php';
                }, 1500);
            }, 800);
        });
    });
</script>

<?php require __DIR__ . '/../inc/footer.php'; ?>
