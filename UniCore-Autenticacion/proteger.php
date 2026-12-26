
<?php

session_start();

if (!isset($_SESSION['usuario_id'])) {

    $_SESSION['error'] = "Debes iniciar sesión para acceder.";

    header("Location: index.php");
    exit;
}
