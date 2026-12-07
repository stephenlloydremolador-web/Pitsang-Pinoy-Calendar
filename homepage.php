<?php
require_once 'Database.php';

$sql = "SELECT id, title, description, event_date
        FROM homepage
        WHERE event_date >= CURDATE()
          AND YEAR(event_date) = 2026
        ORDER BY event_date ASC";

$result = $conn->query($sql);
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>PitsangPinoy — Homepage</title>
  <link rel="icon" type="image/png" href="logo.png">
  <link rel="stylesheet" href="CSS.css?v=3">
</head>
<body class="page-homepage">

  <nav class="topnav">
    <div class="nav-logo">PitsangPinoy</div>
    <div class="nav-links">
      <a href="homepage.php" class="active">Homepage</a>
      <a href="DASHBOARD.html">Dashboard</a>
      <a href="notification.php">Notifications</a>
    </div>
  </nav>

  <main class="homepage-main">
    <h1>Upcoming Events (2026)</h1>

    <?php if ($result && $result->num_rows > 0): ?>
      <div class="events-list">
        <?php while ($row = $result->fetch_assoc()): ?>
          <article class="event-card">
            <span class="event-date"><?php echo htmlspecialchars($row['event_date']); ?></span>
            <h2><?php echo htmlspecialchars($row['title']); ?></h2><?php
require_once 'Database.php';

$userId = 10;

$homepageData = [
    // January (5 items)
    ['Bag-ong Tuig / New Year\'s Day', 'January | Jan 1 (Holiday) — Regular holiday that marks the start of the new year.', '2026-01-01'],
    ['Feast of the Black Nazarene', 'January | Jan 9 (Tradition) — Millions of devotees join the Traslacion procession in Quiapo, Manila.', '2026-01-09'],
    ['Sinulog Festival', 'January | 3rd Sun / Jan 17 (Festival) — A grand parade and dance in Cebu in honor of the Santo Niño.', '2026-01-17'],
    ['Ati-Atihan Festival', 'January | 3rd Sun / Jan 17 (Festival) — The \'mother of all festivals\' in Kalibo, Aklan, full of colorful street dancing.', '2026-01-17'],
    ['Dinagyang Festival', 'January | 4th Sun / Jan 24 (Festival) — Iloilo\'s tribal dance festival, also in honor of the Santo Niño.', '2026-01-24'],

    // February (3 items)
    ['Chinese New Year', 'February | Date varies (Holiday) — Special non-working day celebrated by Chinese-Filipinos across the country.', '2026-02-17'],
    ['EDSA People Power Anniversary', 'February | Feb 25 (Holiday) — Commemorates the 1986 revolution that restored democracy.', '2026-02-25'],
    ['Panagbenga Flower Festival', 'February | All month / Feb 1 (Festival) — Baguio City\'s month-long flower festival with a grand float parade.', '2026-02-01'],

    // March / April (8 items)
    ['Maundy Thursday', 'March / April | Date varies (Holiday) — Start of the Holy Week observance nationwide.', '2026-04-02'],
    ['Good Friday', 'March / April | Date varies (Holiday) — Regular holiday for the Passion and Death of Christ.', '2026-04-03'],
    ['Black Saturday', 'March / April | Date varies (Holiday) — Special non-working day marking the end of the Holy Week observance.', '2026-04-04'],
    ['Araw ng Kagitingan', 'March / April | Apr 9 (Holiday) — Day of Valor, in memory of the Bataan Death March and the heroes of war.', '2026-04-09'],
    ['Moriones Festival', 'March / April | Holy Week (Festival) — Marinduque\'s costumed reenactment of the story of Longinus.', '2026-04-02'],
    ['Visita Iglesia', 'March / April | Maundy Thursday (Tradition) — Visiting seven churches to pray and follow the Stations of the Cross.', '2026-04-02'],
    ['Pabasa', 'March / April | Holy Week (Tradition) — The sung reading of the Passion of Christ over many hours or days.', '2026-04-01'],
    ['Salubong', 'March / April | Easter Sunday (Tradition) — Dawn reenactment of the meeting of Mary and the risen Christ.', '2026-04-05'],

    // May (3 items)
    ['Araw ng Manggagawa / Labor Day', 'May | May 1 (Holiday) — Regular holiday honoring workers.', '2026-05-01'],
    ['Flores de Mayo & Santacruzan', 'May | All month / May 1 (Tradition) — Daily flower offerings to the Virgin Mary, ending with the Santacruzan pageant.', '2026-05-01'],
    ['Pahiyas Festival', 'May | May 15 (Festival) — Lucban, Quezon decorates its houses with harvest produce and kiping.', '2026-05-15'],

    // June (1 item)
    ['Araw ng Kalayaan / Independence Day', 'June | Jun 12 (Holiday) — Commemorates the declaration of Philippine independence from Spain.', '2026-06-12'],

    // August (3 items)
    ['Ninoy Aquino Day', 'August | Aug 21 (Holiday) — Special non-working day remembering the assassination of Senator Ninoy Aquino.', '2026-08-21'],
    ['National Heroes Day', 'August | Last Monday / Aug 30 (Holiday) — Regular holiday honoring all Philippine heroes.', '2026-08-31'],
    ['Kadayawan Festival', 'August | 3rd week / Aug 15 (Festival) — Davao City\'s harvest festival, giving thanks for abundant harvests and culture.', '2026-08-15'],

    // October (1 item)
    ['MassKara Festival', 'October | 3rd week / Oct 15 (Festival) — Bacolod\'s \'Smile City\' festival, full of smiling masks and color.', '2026-10-15'],

    // November (5 items)
    ['Araw ng mga Santo / All Saints\' Day', 'November | Nov 1 (Holiday) — Special non-working day for visiting the graves of loved ones.', '2026-11-01'],
    ['Araw ng mga Kaluluwa / All Souls\' Day', 'November | Nov 2 (Holiday) — A continuation of Undas, remembering the departed.', '2026-11-02'],
    ['Bonifacio Day', 'November | Nov 30 — Today! Regular holiday, the birthday of Andres Bonifacio.', '2026-11-30'],
    ['Higantes Festival', 'November | Nov 22-23 (Festival) — Angono, Rizal parades giant papier-mâché figures through the streets.', '2026-11-22'],
    ['Undas', 'November | Nov 1-2 (Tradition) — Families gather, clean, and stay at the cemetery to remember the departed.', '2026-11-01'],

    // December (7 items)
    ['Feast of the Immaculate Conception', 'December | Dec 8 (Holiday) — A religious special non-working day.', '2026-12-08'],
    ['Simbang Gabi', 'December | Dec 16-24 (Tradition) — Nine dawn masses leading up to Christmas.', '2026-12-16'],
    ['Giant Lantern Festival', 'December | Mid-Dec / Dec 15 (Festival) — San Fernando, Pampanga, the \'Christmas Capital of the Philippines,\' shows off giant parols.', '2026-12-15'],
    ['Bisperas ng Pasko / Christmas Eve', 'December | Dec 24 (Holiday) — Special non-working day with the Noche Buena feast at midnight.', '2026-12-24'],
    ['Araw ng Pasko / Christmas Day', 'December | Dec 25 (Holiday) — Regular holiday and the biggest celebration in the Philippines.', '2026-12-25'],
    ['Araw ni Rizal / Rizal Day', 'December | Dec 30 (Holiday) — Regular holiday remembering the death of Dr. Jose Rizal.', '2026-12-30'],
    ['Bisperas ng Bagong Taon', 'December | Dec 31 (Tradition) — Media Noche, a midnight dinner to welcome the new year.', '2026-12-31'],

    // Anytime (Life-Cycle) (7 items)
    ['Binyag (Baptism)', 'Anytime — Life-Cycle (Tradition) — Followed by a family celebration after the ceremony at church.', '2026-12-31'],
    ['Debut', 'Anytime — Life-Cycle (Tradition) — A girl\'s 18th birthday, with the tradition of 18 roses and 18 candles.', '2026-12-31'],
    ['Kasal (Wedding)', 'Anytime — Life-Cycle (Tradition) — A Catholic wedding includes the veil, cord (yugal), and coin (arrhae) ceremonies.', '2026-12-31'],
    ['Pamamanhikan', 'Anytime — Life-Cycle (Tradition) — A formal visit by the groom\'s family to ask for the bride\'s hand.', '2026-12-31'],
    ['Lamay at Pasiyam', 'Anytime — Life-Cycle (Tradition) — A multi-day wake, followed by nine days of prayer after a death.', '2026-12-31'],
    ['Fiesta sa Barangay', 'Anytime — Life-Cycle (Tradition) — Every town or barangay celebrates its own patron saint\'s feast day during the year.', '2026-12-31'],
    ['Bayanihan', 'Anytime — Life-Cycle (Tradition) — The spirit of community cooperation, from the tradition of carrying a house to a new site.', '2026-12-31'],
];

$selectStmt = $conn->prepare("SELECT id FROM homepage WHERE title = ? LIMIT 1");
$updateStmt = $conn->prepare("UPDATE homepage SET user_id = ?, description = ?, event_date = ? WHERE id = ?");
$insertStmt = $conn->prepare("INSERT INTO homepage (user_id, title, description, event_date) VALUES (?, ?, ?, ?)");

$updatedCount  = 0;
$insertedCount = 0;

foreach ($homepageData as [$title, $description, $eventDate]) {
    $selectStmt->bind_param("s", $title);
    $selectStmt->execute();
    $selectStmt->bind_result($existingId);

    if ($selectStmt->fetch()) {
        $selectStmt->free_result();
        $updateStmt->bind_param("issi", $userId, $description, $eventDate, $existingId);
        if ($updateStmt->execute()) {
            $updatedCount++;
        }
    } else {
        $selectStmt->free_result();
        $insertStmt->bind_param("isss", $userId, $title, $description, $eventDate);
        if ($insertStmt->execute()) {
            $insertedCount++;
        }
    }
}

$selectStmt->close();
$updateStmt->close();
$insertStmt->close();
$conn->close();

echo "<h2>Homepage Sync Complete</h2>";
echo "<p>Na-update: <strong>{$updatedCount}</strong></p>";
echo "<p>Bag-ong na-insert: <strong>{$insertedCount}</strong></p>";
</body>
</html>
<?php
$conn->close();
?>