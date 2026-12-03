
// Componente dinámico - Persona 5

document.addEventListener("DOMContentLoaded", function () {

    const cursos = [
        {
            titulo: "Informática",
            descripcion: "Aprende programación y desarrollo web.",
            detalles: "Conoce los fundamentos de programación, bases de datos y tecnología."
        },
        {
            titulo: "Administración",
            descripcion: "Desarrolla conocimientos de gestión empresarial.",
            detalles: "Aprende sobre planificación, liderazgo y organización empresarial."
        },
        {
            titulo: "Matemáticas",
            descripcion: "Fortalece tu razonamiento lógico.",
            detalles: "Desarrolla habilidades de análisis y resolución de problemas."
        }
    ];

    let cursoActual = 0;

    const titulo = document.getElementById("curso-titulo");
    const descripcion = document.getElementById("curso-descripcion");
    const contador = document.getElementById("curso-contador");
    const detalles = document.getElementById("curso-detalles");

    const anterior = document.getElementById("curso-anterior");
    const siguiente = document.getElementById("curso-siguiente");
    const explorar = document.getElementById("curso-explorar");

    // Verificar que existan los elementos
    if (!titulo || !descripcion || !contador || !detalles ||
        !anterior || !siguiente || !explorar) {
        return;
    }

    // Actualizar la información del curso
    function mostrarCurso() {
        const curso = cursos[cursoActual];

        titulo.textContent = curso.titulo;
        descripcion.textContent = curso.descripcion;
        detalles.textContent = curso.detalles;

        contador.textContent =
            `Curso ${cursoActual + 1} de ${cursos.length}`;

        detalles.hidden = true;
        explorar.textContent = "Explorar curso";
        explorar.setAttribute("aria-expanded", "false");
    }

    // Mostrar el siguiente curso
    siguiente.addEventListener("click", function () {
        cursoActual = (cursoActual + 1) % cursos.length;
        mostrarCurso();
    });

    // Mostrar el curso anterior
    anterior.addEventListener("click", function () {
        cursoActual =
            (cursoActual - 1 + cursos.length) % cursos.length;

        mostrarCurso();
    });

    // Mostrar u ocultar información adicional
    explorar.addEventListener("click", function () {
        detalles.hidden = !detalles.hidden;

        explorar.textContent = detalles.hidden
            ? "Explorar curso"
            : "Ocultar información";

        explorar.setAttribute(
            "aria-expanded", String(!detalles.hidden)
        );
    });

    mostrarCurso();
});
