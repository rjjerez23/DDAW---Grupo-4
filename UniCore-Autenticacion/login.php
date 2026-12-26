
<?php

session_start();

require_once "config/conexion.php";

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header("Location: index.php");
    exit;
}

// Validar token de seguridad
$token = $_POST['token'] ?? '';

if (
    empty($_SESSION['token']) ||
    !hash_equals($_SESSION['token'], $token)
) {
    $_SESSION['error'] = "Solicitud no válida. Intenta nuevamente.";
    header("Location: index.php");
    exit;
}

// Obtener datos
$correo = trim($_POST['correo'] ?? '');
$contrasena = $_POST['contrasena'] ?? '';

// Validar campos
if (empty($correo) || empty($contrasena)) {
    $_SESSION['error'] = "Todos los campos son obligatorios.";
    header("Location: index.php");
    exit;
}

// Validar correo
if (!filter_var($correo, FILTER_VALIDATE_EMAIL)) {
    $_SESSION['error'] = "El correo electrónico no es válido.";
    header("Location: index.php");
    exit;
}

try {

    // Buscar usuario en la base de datos
    $consulta = $conexion->prepare(
        "SELECT id, nombre, rol, correo, contrasena
         FROM usuarios
         WHERE correo = :correo
         LIMIT 1"
    );

    $consulta->execute([
        ':correo' => $correo
    ]);

    $usuario = $consulta->fetch();

    // Verificar contraseña
    if (
        $usuario &&
        password_verify($contrasena, $usuario['contrasena'])
    ) {

        // Renovar identificador de sesión
        session_regenerate_id(true);

        // Guardar información del usuario
        $_SESSION['usuario_id'] = $usuario['id'];
        $_SESSION['usuario_nombre'] = $usuario['nombre'];
        $_SESSION['usuario_rol'] = $usuario['rol'];

        unset($_SESSION['token']);
        unset($_SESSION['error']);

        // Redirigir al panel
        header("Location: dashboard.php");
        exit;

    } else {

        $_SESSION['error'] = "Correo o contraseña incorrectos.";

        header("Location: index.php");
        exit;
    }

} catch (PDOException $error) {

    error_log("Error de autenticación: " . $error->getMessage());

    $_SESSION['error'] = "No fue posible iniciar sesión. Intenta más tarde.";

    header("Location: index.php");
    exit;
}
