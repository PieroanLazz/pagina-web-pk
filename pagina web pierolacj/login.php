<?php
try {
    $db = new PDO('sqlite:cratyll.db');
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    $stmt = $db->prepare("SELECT * FROM usuarios WHERE email = ?");
    $stmt->execute([$_POST['email']]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($user && password_verify($_POST['password'], $user['password'])) {
        // Redirigir a la página principal después del inicio de sesión exitoso
        header("Location: index.html");
        exit();
    } else {
        echo "Error: Email o contraseña incorrectos.";
    }
} catch (PDOException $e) {
    echo "Error irrecuperable: " . $e->getMessage();
}
?>
C:\Users\T460S\OneDrive\proyecto x\pagina-web-pk\pagina web pierolacj\contenido