<?php
declare(strict_types=1);

if (!defined('OQISH_TEZLIGI')) {
    define('OQISH_TEZLIGI', 180);
}

$dbHost = '127.0.0.1';
$dbName = 'technews_db';
$dbUser = 'root';
$dbPass = '';

$pdo = null;
$newsList = [];
$trendingNews = [
    ['title' => "Sun'iy intellekt 2026-yilda dasturchilar ishini qanday o'zgartiradi?"],
    ['title' => "Kvant kompyuterlari va zamonaviy kiberxavfsizlik"],
    ['title' => "O'zbekistonda startap ekotizimi: yangi imkoniyatlar"],
    ['title' => "2 nanometrli protsessorlar davri boshlandi"]
];

try {
    $pdo = new PDO(
        "mysql:host={$dbHost};dbname={$dbName};charset=utf8mb4",
        $dbUser,
        $dbPass,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]
    );

    $cat = isset($_GET['cat']) ? trim((string) $_GET['cat']) : '';
    if ($cat !== '') {
        $stmt = $pdo->prepare("SELECT * FROM news WHERE category = :cat ORDER BY created_at DESC LIMIT 12");
        $stmt->execute([':cat' => $cat]);
    } else {
        $stmt = $pdo->query("SELECT * FROM news ORDER BY created_at DESC LIMIT 12");
    }
    $rows = $stmt->fetchAll();
    if (is_array($rows) && count($rows) > 0) {
        $newsList = $rows;
    }

    $tStmt = $pdo->query("SELECT title FROM news ORDER BY views DESC LIMIT 4");
    $tRows = $tStmt->fetchAll();
    if (is_array($tRows) && count($tRows) > 0) {
        $trendingNews = $tRows;
    }
} catch (Throwable $e) {
    $pdo = null;
}

if (!function_exists('getBgClass')) {
    function getBgClass(string $category): string
    {
        return match ($category) {
            "Sun'iy Intellekt" => 'bg-ai',
            'Gadjetlar' => 'bg-gadget',
            'Dasturlash' => 'bg-dev',
            'Kiberxavfsizlik' => 'bg-cyber',
            default => 'bg-ai',
        };
    }
}

if (!function_exists('formatViews')) {
    function formatViews(int|string $views): string
    {
        $num = (int) $views;
        if ($num >= 1000) {
            return number_format($num / 1000, 1) . 'k';
        }
        return (string) $num;
    }
}
