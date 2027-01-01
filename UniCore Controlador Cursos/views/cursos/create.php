


<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Registrar Curso | UniCore</title>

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

        h1 { color: #263b65; }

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

    <h1>Registrar nuevo curso</h1>

    <form action="<?= BASE_URL ?>/cursos" method="POST">

        <label>Nombre del curso:</label>
        <input type="text" name="nombre" required>

        <label>Descripción:</label>
        <textarea name="descripcion" required></textarea>

        <button type="submit">Guardar curso</button>

    </form>

    <p>
        <a href="<?= BASE_URL ?>/cursos">Volver a cursos</a>
    </p>

</div>

</body>
</html>

