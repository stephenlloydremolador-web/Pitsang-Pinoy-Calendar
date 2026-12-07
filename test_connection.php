<?php
// Open http://localhost/pitsangpinoy/test_connection.php, then DELETE this file.
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
try {
    require_once __DIR__ . '/Database.php';
    $need = ['users', 'login_logs', 'register', 'requests'];
    $have = [];
    $r = $conn->query('SHOW TABLES');
    while ($row = $r->fetch_row()) $have[] = $row[0];
    echo '<h1>SUCCESS!</h1><p>Connected to MySQL.</p><ul>';
    foreach ($need as $t) echo '<li>' . htmlspecialchars($t) . ': ' . (in_array($t, $have, true) ? 'OK' : 'MISSING - run database.sql') . '</li>';
    echo '</ul>';
} catch (Throwable $e) {
    echo '<h1>CONNECTION FAILED</h1><p>' . htmlspecialchars($e->getMessage()) . '</p>';
}
