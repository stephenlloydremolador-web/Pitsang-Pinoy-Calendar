<?php
declare(strict_types=1);
require_once __DIR__ . '/auth_helpers.php';
start_secure_session();
require_login();

if (empty($_SESSION['csrf_token'])) {
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
}
json_response(200, ['success' => true, 'csrf_token' => $_SESSION['csrf_token']]);
