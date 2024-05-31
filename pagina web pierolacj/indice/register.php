<?php
// register.php
include 'db.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = $_POST['username'];
    $email = $_POST['email'];
    $password = password_hash($_POST['password'], PASSWORD_BCRYPT);

    try {
        $db = getDB();

        // Preparar y ejecutar la consulta de inserción
        $stmt = $db->prepare('INSERT INTO users (username, email, password) VALUES (?,?,?)');
        $stmt->execute([$username, $email, $password]);
        echo "Registro exitoso";
    } catch (PDOException $e) {
        echo "Error: ". $e->getMessage();
    }
}
?>
