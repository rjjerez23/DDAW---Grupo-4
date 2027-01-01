




<?php
$baseUrl = BASE_URL;
?>

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>UniCore | Gestión de Cursos</title>

    <style>
        body {
            font-family: Arial, sans-serif;
            background: #f4f6f9;
            padding: 40px;
        }

        .contenedor {
            max-width: 1000px;
            margin: auto;
            background: white;
            padding: 30px;
            border-radius: 10px;
        }

        h1 { color: #263b65; }

        .nuevo {
            display: inline-block;
            padding: 10px 15px;
            background: #263b65;
            color: white;
            text-decoration: none;
            border-radius: 5px;
        }

        table {
            width: 100%;
            margin-top: 25px;
            border-collapse: collapse;
        }

        th, td {
            border: 1px solid #ddd;
            padding: 12px;
            text-align: left;
        }

        th {
            background: #263b65;
            color: white;
        }

        .editar { color: #1769aa; }

        button {
            background: #c0392b;
            color: white;
            border: none;
            padding: 7px 10px;
            cursor: pointer;
        }
    </style>
</head>

<body>

<div class="contenedor">

    <h1>Gestión de Cursos - UniCore</h1>

    <a class="nuevo" href="<?= $baseUrl ?>/cursos/create">
        Registrar nuevo curso
    </a>

    <table>
        <tr>
            <th>ID</th>
            <th>Nombre del curso</th>
            <th>Descripción</th>
            <th>Acciones</th>
        </tr>

        <?php if (!empty($cursos)): ?>

            <?php foreach ($cursos as $curso): ?>

                <tr>
                    <td><?= htmlspecialchars((string)$curso['id']) ?></td>
                    <td><?= htmlspecialchars($curso['nombre']) ?></td>
                    <td><?= htmlspecialchars($curso['descripcion']) ?></td>

                    <td>
                        <a class="editar"
                           href="<?= $baseUrl ?>/cursos/<?= (int)$curso['id'] ?>/edit">
                            Editar
                        </a>

                        <form action="<?= $baseUrl ?>/cursos/<?= (int)$curso['id'] ?>/delete"
                              method="POST"
                              style="display:inline;">

                            <button type="submit"
                                    onclick="return confirm('¿Seguro que deseas eliminar este curso?')">
                                Eliminar
                            </button>

                        </form>
                    </td>
                </tr>

            <?php endforeach; ?>

        <?php else: ?>

            <tr>
                <td colspan="4">No hay cursos registrados.</td>
            </tr>

        <?php endif; ?>

    </table>

</div>

</body>
</html>



