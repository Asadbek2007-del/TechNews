<?php
$pageJs = $pageJs ?? 'script.js';
$isAuthPage = $isAuthPage ?? false;
?>
    <!-- Footer qismi -->
    <footer class="footer">
        <div class="container footer-grid">
            <div>
                <h3>TechNews</h3>
                <p>O'zbekistondagi eng yirik va tezkor texnologik portal. Biz bilan IT olamining markazida bo'ling.</p>
            </div>
            <div>
                <h4>Ruknlar</h4>
                <ul>
                    <li><a href="./index.php">Yangiliklar</a></li>
                    <li><a href="./texno.php">Maqolalar</a></li>
                    <li><a href="./dastur.php">Intervyular</a></li>
                </ul>
            </div>
            <?php if ($isAuthPage): ?>
            <div>
                <h4>Bizning portal</h4>
                <ul>
                    <li><a href="./kirish.php">Tizimga kirish</a></li>
                    <li><a href="#">Foydalanish shartlari</a></li>
                    <li><a href="#">Maxfiylik siyosati</a></li>
                </ul>
            </div>
            <?php else: ?>
            <div>
                <h4>Biz bilan aloqa</h4>
                <p>Email: info@technews.uz</p>
                <p>Tel: +998 (90) 123-45-67</p>
            </div>
            <?php endif; ?>
        </div>
        <div class="footer-bottom">
            <p>&copy; 2026 TechNews. Barcha huquqlar himoyalangan.</p>
        </div>
    </footer>

    <?php if (!empty($pageJs)): ?>
        <script src="./js/<?= htmlspecialchars($pageJs, ENT_QUOTES, 'UTF-8') ?>"></script>
    <?php endif; ?>
</body>
</html>
