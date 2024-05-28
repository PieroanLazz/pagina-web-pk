<?php
include 'database.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $username = $_POST['username'];
    $email = $_POST['email'];
    $password = password_hash($_POST['password'], PASSWORD_BCRYPT);

    $sql = "INSERT INTO users (username, email, password) VALUES (:username, :email, :password)";
    $stmt = $pdo->prepare($sql);

    if ($stmt->execute([':username' => $username, ':email' => $email, ':password' => $password])) {
        echo "Registro exitoso";
    } else {
        echo "Error al registrar";
    }
}
?>
