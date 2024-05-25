// operaciones_crud.php
<?php
include 'db_connection.php';

function insertarUsuario($nombre, $email, $contrasena) {
    global $db;
    
    try {
        $sql = "INSERT INTO usuarios (nombre, email, contrasena) VALUES (?, ?, ?)";
        $stmt = $db->prepare($sql);
        $stmt->bindValue(1, $nombre, PDO::PARAM_STR);
        $stmt->bindValue(2, $email, PDO::PARAM_STR);
        $stmt->bindValue(3, $contrasena, PDO::PARAM_STR);
        $stmt->execute();
        return true;
    } catch (PDOException $e) {
        echo "Error al insertar usuario: " . $e->getMessage();
        return false;
    }
}
?>

// Ejemplo de uso, puede ser eliminado o comentado
// insertarUsuario('Juan', 'juan@example.com', password_hash('contraseña123', PASSWORD_DEFAULT));
?>
