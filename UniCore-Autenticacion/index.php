
<?php
session_start();

if (isset($_SESSION['usuario_id'])) {
    header("Location: dashboard.php");
    exit;
}

if (empty($_SESSION['token'])) {
    $_SESSION['token'] = bin2hex(random_bytes(32));
}

$error = $_SESSION['error'] ?? "";
unset($_SESSION['error']);
?>

<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Iniciar sesión | UniCore</title>

    <link rel="stylesheet" href="css/estilos.css">
</head>

<body>

    <main class="contenedor">

        <section class="tarjeta-login">

            <div class="logo">
                <h1>Uni<span>Core</span></h1>
                <p>Plataforma de Gestión Universitaria</p>
            </div>

            <div class="encabezado">
                <h2>Bienvenido</h2>
                <p>Ingresa tus credenciales para continuar.</p>
            </div>

            <?php if (!empty($error)): ?>
                <div class="mensaje-error">
                    <?= htmlspecialchars($error) ?>
                </div>
            <?php endif; ?>

            <form action="login.php" method="POST">

                <input
                    type="hidden"
                    name="token"
                    value="<?= htmlspecialchars($_SESSION['token']) ?>"
                >

                <div class="campo">
                    <label for="correo">Correo electrónico</label>

                    <input
                        type="email"
                        id="correo"
                        name="correo"
                        placeholder="Introduce tu correo"
                        maxlength="254"
                        autocomplete="username"
                        required
                    >
                </div>

                <div class="campo">
                    <label for="contrasena">Contraseña</label>

                    <input
                        type="password"
                        id="contrasena"
                        name="contrasena"
                        placeholder="Introduce tu contraseña"
                        autocomplete="current-password"
                        required
                    >
                </div>

                <button type="submit">
                    Iniciar sesión
                </button>

            </form>

            <div class="pie">
                <p>© 2026 UniCore. Todos los derechos reservados.</p>
            </div>

        </section>

    </main>

</body>
</html>
