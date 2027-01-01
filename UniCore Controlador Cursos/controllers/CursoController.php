





<?php

class CursoController
{
    // Redireccionar al listado de cursos
    private function redireccionar()
    {
        header('Location: ' . BASE_URL . '/cursos');
        exit;
    }

    // Mostrar todos los cursos
    public function index()
    {
        $cursos = $_SESSION['cursos'] ?? [];
        require __DIR__ . '/../views/cursos/index.php';
    }

    // Mostrar formulario de registro
    public function create()
    {
        require __DIR__ . '/../views/cursos/create.php';
    }

    // Guardar un curso
    public function store($datos)
    {
        $cursos = $_SESSION['cursos'] ?? [];

        $nombre = trim($datos['nombre'] ?? '');
        $descripcion = trim($datos['descripcion'] ?? '');

        if ($nombre === '' || $descripcion === '') {
            die('Debes completar todos los campos.');
        }

        $nuevoCurso = [
            'id' => count($cursos) > 0
                ? max(array_column($cursos, 'id')) + 1
                : 1,
            'nombre' => $nombre,
            'descripcion' => $descripcion
        ];

        $cursos[] = $nuevoCurso;
        $_SESSION['cursos'] = $cursos;

        $this->redireccionar();
    }

    // Mostrar formulario de edición
    public function edit($id)
    {
        $cursos = $_SESSION['cursos'] ?? [];
        $curso = null;

        foreach ($cursos as $item) {
            if ($item['id'] == $id) {
                $curso = $item;
                break;
            }
        }

        if (!$curso) {
            http_response_code(404);
            die('Curso no encontrado.');
        }

        require __DIR__ . '/../views/cursos/edit.php';
    }

    // Actualizar un curso
    public function update($id, $datos)
    {
        $cursos = $_SESSION['cursos'] ?? [];
        $encontrado = false;

        foreach ($cursos as &$curso) {
            if ($curso['id'] == $id) {
                $nombre = trim($datos['nombre'] ?? '');
                $descripcion = trim($datos['descripcion'] ?? '');

                if ($nombre === '' || $descripcion === '') {
                    die('Debes completar todos los campos.');
                }

                $curso['nombre'] = $nombre;
                $curso['descripcion'] = $descripcion;
                $encontrado = true;
                break;
            }
        }

        unset($curso);

        if (!$encontrado) {
            http_response_code(404);
            die('Curso no encontrado.');
        }

        $_SESSION['cursos'] = $cursos;
        $this->redireccionar();
    }

    // Eliminar un curso
    public function destroy($id)
    {
        $cursos = $_SESSION['cursos'] ?? [];

        $_SESSION['cursos'] = array_values(
            array_filter($cursos, function ($curso) use ($id) {
                return $curso['id'] != $id;
            })
        );

        $this->redireccionar();
    }
}






