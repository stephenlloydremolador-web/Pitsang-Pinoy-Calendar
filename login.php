<?php
declare(strict_types=1);
require_once __DIR__ . '/auth_helpers.php';
start_secure_session();
require_post();

$data = read_json_input();
$username = trim((string)($data['username'] ?? ''));
$password = (string)($data['password'] ?? '');
if ($username === '' || strlen($username) > 254 || $password === '') {
    json_response(422, ['success' => false, 'message' => 'Enter your username and password.']);
}

try {
    require __DIR__ . '/Database.php';
    $stmt = $conn->prepare('SELECT id, username, email, password_hash, role FROM users WHERE username = ? OR email = ? LIMIT 1');
    $stmt->bind_param('ss', $username, $username);
    $stmt->execute();
    $result = $stmt->get_result();
    $account = $result->fetch_assoc();
    $stmt->close();

    if (!$account || !password_verify($password, (string)$account['password_hash'])) {
        if (isset($conn) && $conn instanceof mysqli) {
            try { log_auth_event($conn, $account ? (int)$account['id'] : null, $username, 'login_failed'); } catch (Throwable $ignored) {}
        }
        json_response(401, ['success' => false, 'message' => 'Incorrect username/email or password.']);
    }

    if (password_needs_rehash((string)$account['password_hash'], PASSWORD_DEFAULT)) {
        $newHash = password_hash($password, PASSWORD_DEFAULT);
        $updateHash = $conn->prepare('UPDATE users SET password_hash = ? WHERE id = ?');
        $id = (int)$account['id'];
        $updateHash->bind_param('si', $newHash, $id);
        $updateHash->execute();
        $updateHash->close();
    }

    $id = (int)$account['id'];
    $update = $conn->prepare('UPDATE users SET last_login_at = NOW(), login_count = login_count + 1 WHERE id = ?');
    $update->bind_param('i', $id);
    $update->execute();
    $update->close();
    log_auth_event($conn, $id, (string)$account['username'], 'login');

    session_regenerate_id(true);
    $_SESSION['user_id'] = $id;
    $_SESSION['username'] = (string)$account['username'];
    $_SESSION['role'] = (string)$account['role'];

    json_response(200, ['success' => true, 'user' => [
        'username' => (string)$account['username'],
        'email' => (string)$account['email'],
        'role' => (string)$account['role']
    ]]);
} catch (Throwable $e) {
    error_log('PitsangPinoy login error: ' . $e->getMessage());
    json_response(500, ['success' => false, 'message' => 'Unable to log in right now. Check the database connection.']);
}
