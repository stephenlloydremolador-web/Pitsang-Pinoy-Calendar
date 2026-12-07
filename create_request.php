<?php
declare(strict_types=1);
require_once __DIR__ . '/auth_helpers.php';
start_secure_session();
require_post();
$user = require_login();

$data = read_json_input();

// CSRF check: token from header (or body) must match the session token.
$sent = (string)($_SERVER['HTTP_X_CSRF_TOKEN'] ?? ($data['csrf_token'] ?? ''));
$real = (string)($_SESSION['csrf_token'] ?? '');
if ($real === '' || !hash_equals($real, $sent)) {
    json_response(403, ['success' => false, 'message' => 'Security token is invalid. Refresh the page and try again.']);
}

$title   = trim((string)($data['request_title'] ?? ''));
$details = trim((string)($data['request_details'] ?? ''));
$date    = trim((string)($data['requested_date'] ?? ''));

if (mb_strlen($title) < 3 || mb_strlen($title) > 150) {
    json_response(422, ['success' => false, 'message' => 'Name must be 3-150 characters.']);
}
if (mb_strlen($details) < 10 || mb_strlen($details) > 2100) {
    json_response(422, ['success' => false, 'message' => 'Description must be at least 10 characters.']);
}
$d = DateTime::createFromFormat('Y-m-d', $date);
if (!$d || $d->format('Y-m-d') !== $date) {
    json_response(422, ['success' => false, 'message' => 'Date must look like 2026-03-15.']);
}

try {
    require __DIR__ . '/Database.php';
    $stmt = $conn->prepare('INSERT INTO requests (user_id, request_title, request_details, requested_date) VALUES (?, ?, ?, ?)');
    $stmt->bind_param('isss', $user['id'], $title, $details, $date);
    $stmt->execute();
    $id = (int)$conn->insert_id;
    $stmt->close();
    json_response(201, ['success' => true, 'request' => ['id' => $id, 'status' => 'Pending']]);
} catch (Throwable $e) {
    error_log('PitsangPinoy create_request error: ' . $e->getMessage());
    json_response(500, ['success' => false, 'message' => 'Unable to save the request. Did you run database.sql (requests table)?']);
}
