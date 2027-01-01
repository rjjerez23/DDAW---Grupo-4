


<?php

// Dirección base del proyecto
$baseUrl = defined('BASE_URL')
    ? BASE_URL
    : '/UniCore%20Controlador%20Cursos';

// Comprobar que existe el curso
if (!isset($curso) || !is_array($curso)) {
    die('No se encontró el curso que deseas editar.');
}

$id = (int) $curso['id'];
$nombre = htmlspecialchars($curso['nombre'] ?? '', ENT_QUOTES, 'UTF-8');
$descripcion = htmlspecialchars($curso['descripcion'] ?? '', ENT_QUOTES, 'UTF-8');

?>

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Editar Curso | UniCore</title>

    <style>
        body {
            font-family: Arial, sans-serif;
            background: #f4f6f9;
            padding: 40px;
        }

        .contenedor {
            max-width: 550px;
            margin: auto;
            background: white;
            padding: 30px;
            border-radius: 10px;
        }

        h1 {
            color: #263b65;
        }

        label {
            display: block;
            margin-top: 15px;
        }

        input, textarea {
            width: 100%;
            padding: 10px;
            margin-top: 5px;
            box-sizing: border-box;
        }

        button {
            margin-top: 20px;
            padding: 12px 20px;
            background: #263b65;
            color: white;
            border: none;
            cursor: pointer;
        }
    </style>
</head>

<body>

<div class="contenedor">

    <h1>Editar curso</h1>

    <form action="<?= $baseUrl ?>/cursos/<?= $id ?>/update" method="POST">

        <label>Nombre del curso:</label>

        <input
            type="text"
            name="nombre"
            value="<?= $nombre ?>"
            required
        >

        <label>Descripción:</label>

        <textarea name="descripcion" required><?= $descripcion ?></textarea>

        <button type="submit">Actualizar curso</button>

    </form>

    <p>
        <a href="<?= $baseUrl ?>/cursos">Volver a cursos</a>
    </p>

</div>

</body>
</html>



