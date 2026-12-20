# UniCore

A modern college platform built as a student project for the **Web Development** subject.

UniCore is a ground-up replacement for our institution's Moodle-based platform, which suffers from slow page loads, poor mobile responsiveness, and a confusing user experience. Our goal is a fast, accessible, and genuinely pleasant platform for the people who use it every day: students and teachers.

> **Status:** early development — scope and architecture are still being defined.

---

## Core features (MVP)

- **Authentication & roles** — student, teacher, admin
- **Courses** — enroll, browse enrolled courses, view course overview
- **Materials** — upload and download files, organized by course and topic
- **Assignments** — create, submit, and grade, with file uploads
- **Deadlines dashboard** — one feed of everything due, across all courses
- **Announcements** — per-course news from teachers
- **Responsive UI** — usable down to a 360px-wide viewport

### Explicitly out of scope (for now)

- Real-time video classes or conferencing
- Integration with the institution's real SIS / grade database
- Native mobile apps
- Offline mode

These are candidates for a later phase, not MVP.

---

## License

Course project — all rights reserved by the team unless stated otherwise.


## Preparación de la Fase 2 - JavaScript

### Revisión de la estructura del proyecto

Se revisó la organización de los archivos desarrollados durante la Fase 1 para comprobar que permiten integrar las funcionalidades JavaScript.

- `index.html`: página principal de UniCore.
- `views/registro.html`: formulario de registro de estudiantes.
- `css/styles.css`: estilos compartidos del proyecto.
- `js/constants.js`: constantes y reglas utilizadas en las validaciones.
- `js/functions.js`: funciones JavaScript y eventos del formulario.
- `js/functions.test.js`: pruebas automatizadas de las validaciones.

### Integración de JavaScript externo

Se verificó que el formulario de registro utiliza archivos JavaScript externos mediante las siguientes etiquetas:

```html
<script src="../js/constants.js"></script>
<script src="../js/functions.js"></script>
```

El orden de carga es importante porque `functions.js` utiliza constantes definidas en `constants.js`.

Esta estructura permite mantener separados el HTML, los estilos CSS y la lógica JavaScript, facilitando el mantenimiento y el trabajo colaborativo.

### Verificación

Las pruebas automatizadas pueden ejecutarse desde la raíz del proyecto mediante:

`node --test js/functions.test.js`

Los resultados deben revisarse nuevamente después de integrar los cambios de los demás integrantes.

- `js/script.js`: contiene la lógica del menú lateral, separada del HTML.

## Preparación de las fases 3 y 4

El proyecto se prepara para el backend de la Fase 3 con PHP tradicional y MySQL/MariaDB, y para la Fase 4 con Laravel. Ambas fases trabajarán con la base de datos `unicore` y el CRUD de la entidad `estudiantes`.
