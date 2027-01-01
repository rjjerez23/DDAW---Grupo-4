




<?php

require_once __DIR__ . '/../controllers/CursoController.php';

$controller = new CursoController();

$metodo = $_SERVER['REQUEST_METHOD'];

// Obtener la dirección solicitada
$ruta = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$ruta = rawurldecode($ruta);

// Quitar la carpeta principal del proyecto
$base = BASE_PATH;

if (strpos($ruta, $base) === 0) {
    $ruta = substr($ruta, strlen($base));
}

// Normalizar la ruta
$ruta = '/' . trim($ruta, '/');

// 1. Listar cursos
if ($metodo === 'GET' && ($ruta === '/' || $ruta === '/index.php' || $ruta === '/cursos')) {
    $controller->index();
}

// 2. Mostrar formulario de registro
elseif ($metodo === 'GET' && $ruta === '/cursos/create') {
    $controller->create();
}

// 3. Guardar curso
elseif ($metodo === 'POST' && $ruta === '/cursos') {
    $controller->store($_POST);
}

// 4. Mostrar formulario de edición
elseif ($metodo === 'GET' && preg_match('#^/cursos/(\d+)/edit$#', $ruta, $coincidencias)) {
    $controller->edit($coincidencias[1]);
}

// 5. Actualizar curso
elseif ($metodo === 'POST' && preg_match('#^/cursos/(\d+)/update$#', $ruta, $coincidencias)) {
    $controller->update($coincidencias[1], $_POST);
}

// 6. Eliminar curso
elseif ($metodo === 'POST' && preg_match('#^/cursos/(\d+)/delete$#', $ruta, $coincidencias)) {
    $controller->destroy($coincidencias[1]);
}

// Ruta no encontrada
else {
    http_response_code(404);
    echo 'Ruta no encontrada: ' . htmlspecialchars($ruta);
}



