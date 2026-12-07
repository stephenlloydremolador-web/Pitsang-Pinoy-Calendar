<?php
declare(strict_types=1);
require_once __DIR__ . '/auth_helpers.php';
start_secure_session();
require_post();

$data = read_json_input();
$username = trim((string)($data['username'] ?? ''));
$email = trim((string)($data['email'] ?? ''));
$password = (string)($data['password'] ?? '');

if (strlen($username) < 3 || strlen($username) > 50 || !preg_match('/^[A-Za-z0-9_.-]+$/', $username)) {
    json_response(422, ['success' => false, 'message' => 'Username must be 3–50 characters and use only letters, numbers, dot, dash or underscore.']);
}
if (strlen($email) > 254 || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    json_response(422, ['success' => false, 'message' => 'Enter a valid email address.']);
}
if (strlen($password) < 8 || !preg_match('/[A-Za-z]/', $password) || !preg_match('/[0-9]/', $password)) {
    json_response(422, ['success' => false, 'message' => 'Password must be at least 8 characters and contain a letter and a number.']);
}

try {
    require __DIR__ . '/Database.php';

    // I-check kung naa na ang username o email
    $check = $conn->prepare('SELECT id FROM users WHERE username = ? OR email = ? LIMIT 1');
    $check->bind_param('ss', $username, $email);
    $check->execute();
    $check->store_result();
    if ($check->num_rows > 0) {
        $check->close();
        json_response(409, ['success' => false, 'message' => 'That username or email is already registered.']);
    }
    $check->close();

    $hash = password_hash($password, PASSWORD_DEFAULT);
    $role = 'user';

    // 1. I-insert sa 'users' nga table (kini ang gigamit sa login)
    $insert = $conn->prepare('INSERT INTO users (username, email, password_hash, role, last_login_at, login_count) VALUES (?, ?, ?, ?, NOW(), 1)');
    $insert->bind_param('ssss', $username, $email, $hash, $role);
    $insert->execute();
    $id = (int)$conn->insert_id;
    $insert->close();

    // 2. I-insert usab sa 'register' nga table
    try {
        $reg = $conn->prepare('INSERT INTO register (username, email, password_hash) VALUES (?, ?, ?)');
        $reg->bind_param('sss', $username, $email, $hash);
        $reg->execute();
        $reg->close();
    } catch (mysqli_sql_exception $e) {
        // Dili ipa-undang ang registration kung mo-fail ang 'register' nga table
        error_log('PitsangPinoy register table insert error: ' . $e->getMessage());
    }

    log_auth_event($conn, $id, $username, 'register');
    log_auth_event($conn, $id, $username, 'login');
    session_regenerate_id(true);
    $_SESSION['user_id'] = $id;
    $_SESSION['username'] = $username;
    $_SESSION['role'] = $role;

    json_response(201, ['success' => true, 'user' => ['username' => $username, 'email' => $email, 'role' => $role]]);
} catch (mysqli_sql_exception $e) {
    if ($e->getCode() === 1062) json_response(409, ['success' => false, 'message' => 'That username or email is already registered.']);
    error_log('PitsangPinoy registration database error: ' . $e->getMessage());
    json_response(500, ['success' => false, 'message' => 'Unable to create the account. Check the database connection and users table.']);
} catch (Throwable $e) {
    error_log('PitsangPinoy registration error: ' . $e->getMessage());
    json_response(500, ['success' => false, 'message' => 'Unable to create the account right now.']);
}