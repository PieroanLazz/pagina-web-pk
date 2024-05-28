<?php
try {
    $db = new PDO('sqlite:C:/Users/T460S/OneDrive/proyecto x/pagina-web-pk/lornetss.db');
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (Exception $e) {
    echo "No se pudo conectar a la base de datos: " . $e->getMessage();
    exit();
}
?>
