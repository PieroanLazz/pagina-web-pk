<?php
include 'operaciones_crud.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $nombre = $_POST['nombre'];
    $email = $_POST['email'];
    $contrasena = password_hash($_POST['contrasena'], PASSWORD_DEFAULT);

    if (insertarUsuario($nombre, $email, $contrasena)) {
        echo json_encode(['status' => 'success']);
    } else {
        echo json_encode(['status' => 'error', 'message' => 'No se pudo insertar el usuario.']);
    }
} else {
    http_response_code(405); // Método no permitido
}
?>
