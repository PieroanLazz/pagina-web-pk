<?php
// db_connection.php

try {
    // Ruta a tu base de datos SQLite
    $dsn = 'sqlite:"C:\Users\T460S\OneDrive\proyecto x\ pagina-web-pk\lornetss.db'; // Reemplaza 'mi_base_de_datos.sqlite' con el nombre real de tu archivo de base de datos

    // Crear una instancia de PDO
    $db = new PDO($dsn);

    // Establecer el modo de error a excepciones
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // Mensaje opcional para verificar la conexión
    // echo "Conexión exitosa";
} catch (PDOException $e) {
    // Capturar el error y mostrar un mensaje
    echo "Error en la conexión: " . $e->getMessage();
    exit();
}
?>
