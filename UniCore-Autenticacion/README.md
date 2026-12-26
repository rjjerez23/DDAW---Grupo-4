
# UniCore - Módulo de Autenticación

## Descripción
Módulo encargado de gestionar el acceso de los usuarios
a la plataforma universitaria UniCore.

## Funcionalidades
1. Formulario de inicio de sesión.
2. Validación de correo y contraseña.
3. Consulta de usuarios en la base de datos.
4. Verificación de contraseñas mediante hashes seguros.
5. Creación y control de sesiones.
6. Almacenamiento del ID, nombre y rol.
7. Redirección al panel interno.
8. Visualización del usuario autenticado.
9. Cierre de sesión.
10. Protección de páginas internas.

## Tecnologías utilizadas
- HTML
- CSS
- PHP
- MySQL

## Archivos principales
- index.php: formulario de inicio de sesión.
- login.php: proceso de autenticación.
- dashboard.php: panel interno.
- logout.php: cierre de sesión.
- proteger.php: protección de páginas.
- config/conexion.php: conexión con la base de datos.

## Integración
Este módulo está preparado para conectarse
con la base de datos general de UniCore.

La tabla de usuarios deberá contener:
id, nombre, rol, correo y contrasena.
