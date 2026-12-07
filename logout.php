<?php
declare(strict_types=1);
require_once __DIR__ . '/auth_helpers.php';
start_secure_session();
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') json_response(405, ['success' => false, 'message' => 'Method not allowed.']);
$userId = isset($_SESSION['user_id']) ? (int)$_SESSION['user_id'] : null;
$username = (string)($_SESSION['username'] ?? '');
if ($userId && $username !== '') {
    try { require __DIR__ . '/Database.php'; log_auth_event($conn, $userId, $username, 'logout'); }
    catch (Throwable $e) { error_log('PitsangPinoy logout error: ' . $e->getMessage()); }
}
$_SESSION = [];
if (ini_get('session.use_cookies')) {
    $p = session_get_cookie_params();
    setcookie(session_name(), '', time() - 42000, $p['path'], $p['domain'], $p['secure'], $p['httponly']);
}
session_destroy();
json_response(200, ['success' => true]);
