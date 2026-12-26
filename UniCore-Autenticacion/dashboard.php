
<?php

require_once "proteger.php";

$nombre = htmlspecialchars($_SESSION['usuario_nombre']);
$rol = htmlspecialchars($_SESSION['usuario_rol']);

?>

<!DOCTYPE html>
<html lang="es">

<head>

    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Panel principal | UniCore</title>

    <link rel="stylesheet" href="css/estilos.css">

</head>

<body>

    <main class="contenedor">

        <section class="tarjeta-panel">

            <div class="logo">
                <h1>Uni<span>Core</span></h1>
                <p>Panel de gestión universitaria</p>
            </div>

            <div class="bienvenida">

                <h2>¡Bienvenido, <?= $nombre ?>!</h2>

                <p>Has iniciado sesión correctamente.</p>

                <div class="informacion">
                    <p><strong>Usuario:</strong> <?= $nombre ?></p>

                    <p><strong>Rol:</strong> <?= $rol ?></p>

                    <p><strong>ID:</strong>
                        <?= (int) $_SESSION['usuario_id'] ?>
                    </p>
                </div>

                <form action="logout.php" method="POST">

                    <button type="submit" class="boton-salir">
                        Cerrar sesión
                    </button>

                </form>

            </div>

        </section>

    </main>

</body>
</html>
