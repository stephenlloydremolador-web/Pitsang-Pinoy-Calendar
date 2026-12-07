<?php

mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

$dbHost = getenv('PITSANGPINOY_DB_HOST') ?: 'localhost';
$dbUser = getenv('PITSANGPINOY_DB_USER') ?: 'user';
$dbPass = getenv('PITSANGPINOY_DB_PASS') ?: 'autida11@gmail.com';
$dbName = 'pitsangpinoy_login';

$conn = new mysqli($dbHost, $dbUser, $dbPass, $dbName);
$conn->set_charset('utf8mb4');