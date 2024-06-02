<?php
try {
    $db = new PDO('sqlite:cratyll.db');
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // Verificar si el email ya existe
    $email = $_POST['email'];
    $stmt = $db->prepare("SELECT COUNT(*) FROM usuarios WHERE email = ?");
    $stmt->execute([$email]);
    $emailExists = $stmt->fetchColumn();

    if ($emailExists) {
        echo "Error: El email ya está registrado.";
    } else {
        // Insertar el nuevo usuario
        $stmt = $db->prepare("INSERT INTO usuarios (full_name, email, password) VALUES (?, ?, ?)");
        $stmt->execute([$_POST['full_name'], $_POST['email'], password_hash($_POST['password'], PASSWORD_DEFAULT)]);

        // Redirigir al inicio de sesión después del registro exitoso
        header("Location: purt.html");
        exit();
    }
} catch (PDOException $e) {
    echo "Error irrecuperable: " . $e->getMessage();
}
?>
