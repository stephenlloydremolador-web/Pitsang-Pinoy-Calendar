<?php
declare(strict_types=1);
require_once __DIR__ . '/auth_helpers.php';
start_secure_session();
$user = require_login();
$isAdmin = ($user['role'] === 'admin');

function parse_details(string $d): array {
    if (preg_match('/^\[(Holiday|Festival|Tradition)\]\s*(.*)$/s', $d, $m)) {
        return [strtolower($m[1]), $m[2]];
    }
    return ['festival', $d];
}

function is_valid_selected_date(string $dateStr): bool {
    $dateObj = DateTime::createFromFormat('Y-m-d', $dateStr);
    return $dateObj !== false && $dateObj->format('Y-m-d') === $dateStr;
}

try {
    require_once __DIR__ . '/Database.php';

    if (($_SERVER['REQUEST_METHOD'] ?? '') === 'GET') {
        if ($isAdmin) {
            $res = $conn->query('SELECT r.id, r.request_title, r.request_details, r.requested_date, r.status, u.username, u.email
                                 FROM requests r JOIN users u ON u.id = r.user_id ORDER BY r.id ASC');
        } else {
            $stmt = $conn->prepare('SELECT r.id, r.request_title, r.request_details, r.requested_date, r.status, u.username, u.email
                                    FROM requests r JOIN users u ON u.id = r.user_id WHERE r.user_id = ? ORDER BY r.id ASC');
            $stmt->bind_param('i', $user['id']);
            $stmt->execute();
            $res = $stmt->get_result();
        }
        $out = [];
        while ($row = $res->fetch_assoc()) {
            [$type, $desc] = parse_details((string)$row['request_details']);
            $out[] = [
                'id' => (int)$row['id'],
                'by' => $row['username'],
                'email' => $row['email'],
                'name' => $row['request_title'],
                'type' => $type,
                'when' => $row['requested_date'],
                'desc' => $desc,
                'status' => $row['status'],
            ];
        }
        if (isset($stmt) && $stmt instanceof mysqli_stmt) {
            $stmt->close();
        }
        json_response(200, ['success' => true, 'requests' => $out]);
    }

    require_post();
    $data = read_json_input();
    $sent = (string)($_SERVER['HTTP_X_CSRF_TOKEN'] ?? ($data['csrf_token'] ?? ''));
    $real = (string)($_SESSION['csrf_token'] ?? '');
    if ($real === '' || !hash_equals($real, $sent)) {
        json_response(403, ['success' => false, 'message' => 'Security token is invalid. Refresh the page.']);
    }

    $action = (string)($data['action'] ?? '');

    // Create new request using date selected from date picker only (strict YYYY-MM-DD)
    if ($action === 'create') {
        $title = trim((string)($data['name'] ?? $data['request_title'] ?? ''));
        $typeRaw = strtolower(trim((string)($data['type'] ?? 'festival')));
        $requestedDate = trim((string)($data['when'] ?? $data['requested_date'] ?? ''));
        $desc = trim((string)($data['desc'] ?? $data['request_details'] ?? ''));

        $allowedTypes = [
            'holiday' => 'Holiday',
            'festival' => 'Festival',
            'tradition' => 'Tradition',
        ];
        if ($title === '' || !isset($allowedTypes[$typeRaw])) {
            json_response(422, ['success' => false, 'message' => 'Palihug kumpletoha ang event name ug sakto nga type.']);
        }

        if (!is_valid_selected_date($requestedDate)) {
            json_response(422, ['success' => false, 'message' => 'Palihug pagpili og sakto nga date gikan sa calendar.']);
        }

        $prefix = '[' . $allowedTypes[$typeRaw] . ']';
        $storedDetails = $desc !== '' ? ($prefix . ' ' . $desc) : $prefix;
        $status = 'Pending';

        $stmt = $conn->prepare('INSERT INTO requests (user_id, request_title, request_details, requested_date, status) VALUES (?, ?, ?, ?, ?)');
        $stmt->bind_param('issss', $user['id'], $title, $storedDetails, $requestedDate, $status);
        $stmt->execute();
        $newId = (int)$conn->insert_id;
        $stmt->close();

        json_response(201, [
            'success' => true,
            'id' => $newId,
            'request' => [
                'id' => $newId,
                'by' => $user['username'] ?? '',
                'email' => $user['email'] ?? '',
                'name' => $title,
                'type' => $typeRaw,
                'when' => $requestedDate,
                'desc' => $desc,
                'status' => $status,
            ],
        ]);
    }

    $id = (int)($data['id'] ?? 0);
    if ($id <= 0 || !in_array($action, ['cancel', 'approve', 'reject'], true)) {
        json_response(422, ['success' => false, 'message' => 'Invalid request.']);
    }

    $stmt = $conn->prepare('SELECT user_id, status FROM requests WHERE id = ?');
    $stmt->bind_param('i', $id);
    $stmt->execute();
    $row = $stmt->get_result()->fetch_assoc();
    $stmt->close();
    if (!$row) json_response(404, ['success' => false, 'message' => 'Request not found.']);
    if ($row['status'] !== 'Pending') {
        json_response(409, ['success' => false, 'message' => 'This request is already ' . strtolower($row['status']) . '.']);
    }

    if ($action === 'cancel') {
        if ((int)$row['user_id'] !== $user['id']) json_response(403, ['success' => false, 'message' => 'Not your request.']);
        $new = 'Cancelled';
    } else {
        if (!$isAdmin) json_response(403, ['success' => false, 'message' => 'Admin only.']);
        $new = $action === 'approve' ? 'Approved' : 'Rejected';
    }
    $stmt = $conn->prepare('UPDATE requests SET status = ? WHERE id = ? AND status = \'Pending\'');
    $stmt->bind_param('si', $new, $id);
    $stmt->execute();
    $updated = $stmt->affected_rows > 0;
    $stmt->close();

    if (!$updated) {
        json_response(409, ['success' => false, 'message' => 'Request status was already updated.']);
    }

    json_response(200, ['success' => true, 'status' => $new]);
} catch (Throwable $e) {
    error_log('PitsangPinoy requests_api error: ' . $e->getMessage());
    json_response(500, ['success' => false, 'message' => 'Database error. Did you create the requests table?']);
}