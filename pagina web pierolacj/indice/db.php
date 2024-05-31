<?php
// db.php
function getDB() {
    $dbPath = 'C:\Users\T460S\OneDrive\proyecto x\pagina-web-pk\pagina web pierolacj\indice\lornetss.db';
    $db = new PDO('sqlite:' . $dbPath);
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    return $db;
}
?>
