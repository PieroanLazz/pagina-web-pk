<?php
// db.php
function getDB() {
    $dbPath = 'C:\pagina web pierolacj\indice\lornetss.db';
    $db = new PDO('sqlite:' . $dbPath);
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    return $db;
}
?>
