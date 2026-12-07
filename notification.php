<?php
// notification.php — Awtomatikong mag-seed sa Bonifacio Day / upcoming 2026 notifications ug mo-display sa listahan

$host = "127.0.0.1";
$db   = "pitsangpinoy_login";
$user = "root";
$pass = "";

$conn = new mysqli($host, $user, $pass, $db);
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
$conn->set_charset("utf8mb4");

$userId = 10; // Existing user_id sa `users` table (admin)

// Mga upcoming 2026 notifications (nagsugod sa Bonifacio Day, Nov 30, 2026)
$seedItems = [
    ['Bonifacio Day', 'Karong adlawa (Nov 30, 2026) ang Bonifacio Day — regular holiday sa Pilipinas.', '2026-11-30'],
    ['Feast of the Immaculate Conception', 'Upcoming holiday sa Disyembre 8, 2026.', '2026-12-08'],
    ['Simbang Gabi', 'Upcoming tradition sugod Disyembre 16 hangtod 24, 2026.', '2026-12-16'],
    ['Bisperas ng Pasko / Christmas Eve', 'Upcoming holiday eve sa Disyembre 24, 2026.', '2026-12-24'],
    ['Araw ng Pasko / Christmas Day', 'Upcoming holiday sa Disyembre 25, 2026.', '2026-12-25'],
    ['Araw ni Rizal / Rizal Day', 'Upcoming holiday sa Disyembre 30, 2026.', '2026-12-30'],
    ['Bisperas ng Bagong Taon', 'Upcoming year-end tradition sa Disyembre 31, 2026.', '2026-12-31'],
];

// I-check kung naa na daan ang title para dili mag-doble
$checkStmt = $conn->prepare("SELECT id FROM notification WHERE user_id = ? AND title = ? LIMIT 1");
$insertStmt = $conn->prepare("INSERT INTO notification (user_id, title, message) VALUES (?, ?, ?)");

if ($checkStmt && $insertStmt) {
    foreach ($seedItems as [$title, $message, $eventDate]) {
        if ($eventDate < date('Y-m-d')) {
            continue;
        }
        $checkStmt->bind_param("is", $userId, $title);
        $checkStmt->execute();
        $checkStmt->store_result();

        if ($checkStmt->num_rows === 0) {
            $insertStmt->bind_param("iss", $userId, $title, $message);
            $insertStmt->execute();
        }
    }
    $checkStmt->close();
    $insertStmt->close();
}

// Kuhaa ang notifications gikan sa `notification` table
$sql = "SELECT id, title, message, created_at
        FROM notification
        WHERE user_id = ?
        ORDER BY id DESC";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $userId);
$stmt->execute();
$result = $stmt->get_result();
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>PitsangPinoy — Notifications</title>
  <link rel="icon" type="image/png" href="logo.png">
  <link rel="stylesheet" href="CSS.css?v=3">
</head>
<body class="page-notif">

  <nav class="topnav">
    <div class="nav-logo">PitsangPinoy</div>
    <div class="nav-links">
      <a href="homepage.php">Homepage</a>
      <a href="DASHBOARD.html">Dashboard</a>
      <a href="notification.php" class="active">Notifications</a>
    </div>
  </nav>

  <main class="notif-container">
    <h1>Notifications</h1>

    <?php if ($result && $result->num_rows > 0): ?>
      <ul class="notif-list">
        <?php while ($row = $result->fetch_assoc()): ?>
          <li class="notif-item">
            <div class="notif-content">
              <h3><?php echo htmlspecialchars($row['title'] ?? 'Notification'); ?></h3>
              <p><?php echo htmlspecialchars($row['message'] ?? ''); ?></p>
              <small><?php echo htmlspecialchars($row['created_at'] ?? ''); ?></small>
            </div>
          </li>
        <?php endwhile; ?>
      </ul>
    <?php else: ?>
      <p class="empty-notif">Walay notifications sa pagkakaron.</p>
    <?php endif; ?>
  </main>

</body>
</html>
<?php
$stmt->close();
$conn->close();
?>