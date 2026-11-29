"use strict";

const STUDENTS_STORAGE_KEY = "unicore.students";

// Muestra u oculta el mensaje asociado a un control y mantiene su estado accesible.
function setFieldError(control, message) {
    const error = document.getElementById(`${control.id}-error`);
    const invalid = message !== "";
    if (invalid) control.setAttribute("aria-invalid", "true");
    else control.removeAttribute("aria-invalid");
    if (error) {
        if (invalid && message) error.textContent = message;
        error.hidden = !invalid;
    }
    return invalid;
}

// Valida un campo obligatorio, incluido su formato de correo o patrón.
function validateControl(control) {
    if (!control.required) return setFieldError(control, "");
    const validity = control.validity;
    let message = "";

    if (validity.valueMissing) {
        const requiredMessages = {
            nombre: "Escribe el nombre completo.",
            matricula: "Escribe tu número de matrícula.",
            correo: "Escribe tu correo electrónico.",
            telefono: "Escribe tu número de teléfono.",
            carrera: "Selecciona una carrera.",
            asignatura: "Escribe el nombre de la asignatura.",
            aceptacion: "Confirma los datos para continuar."
        };
        message = requiredMessages[control.id] || "Completa este campo obligatorio.";
    } else if (validity.typeMismatch && control.type === "email") {
        message = "Escribe un correo electrónico válido (ejemplo@correo.com).";
    } else if (validity.patternMismatch && control.id === "matricula") {
        message = "Usa el formato de matrícula 2026-0034.";
    } else if (validity.patternMismatch && control.id === "telefono") {
        message = "Escribe un teléfono válido con al menos 10 dígitos.";
    } else if (control.id === "telefono" && control.value.replace(/\D/g, "").length < 10) {
        message = "Escribe un teléfono válido con al menos 10 dígitos.";
    } else if (!validity.valid) {
        message = "Revisa el formato de este campo.";
    }

    return setFieldError(control, message);
}

// Filtra las tarjetas de módulos según su texto y actualiza el estado vacío.
function filterServiceCards(query, cards, emptyState) {
    const normalizedQuery = query.trim().toLocaleLowerCase("es");
    let visibleCount = 0;

    cards.forEach((card) => {
        const matches = card.textContent.toLocaleLowerCase("es").includes(normalizedQuery);
        card.hidden = !matches;
        if (matches) visibleCount += 1;
    });

    if (emptyState) emptyState.hidden = visibleCount > 0;
    return visibleCount;
}

// Recupera los registros guardados en el navegador.
function loadStudents(storage = window.localStorage) {
    try {
        return JSON.parse(storage.getItem(STUDENTS_STORAGE_KEY) || "[]");
    } catch {
        return [];
    }
}

// Guarda los datos académicos básicos del formulario en el navegador.
function saveStudent(form, storage = window.localStorage) {
    const formData = new FormData(form);
    const student = {
        nombre: String(formData.get("nombre")).trim(),
        matricula: String(formData.get("matricula")).trim(),
        correo: String(formData.get("correo")).trim(),
        carrera: form.elements.carrera.selectedOptions[0].textContent.trim(),
        asignatura: String(formData.get("asignatura")).trim()
    };
    const students = loadStudents(storage);
    students.push(student);
    storage.setItem(STUDENTS_STORAGE_KEY, JSON.stringify(students));
    return student;
}

// Dibuja la lista de estudiantes registrados sin insertar texto HTML del usuario.
function renderStudents(students, tableBody, emptyState, countTarget) {
    if (!tableBody) return;
    tableBody.replaceChildren(...students.map((student) => {
        const row = document.createElement("tr");
        [student.nombre, student.matricula, student.correo, student.carrera, student.asignatura]
            .forEach((value) => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.append(cell);
            });
        return row;
    }));
    if (countTarget) countTarget.textContent = String(students.length);
    if (emptyState) emptyState.hidden = students.length > 0;
    tableBody.closest("table").hidden = students.length === 0;
}

// Configura el registro de estudiantes.
function initializeRegistrationForm(form) {
    const success = document.querySelector("[data-form-success]");
    if (!form || !success) return;

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const invalid = Array.from(form.elements)
            .filter((control) => control.willValidate && control.required && validateControl(control));

        if (invalid.length) {
            success.hidden = true;
            invalid[0].focus({ preventScroll: true });
            invalid[0].scrollIntoView({ behavior: "smooth", block: "center" });
            return;
        }

        saveStudent(form);
        form.reset();
        success.hidden = false;
        success.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    form.addEventListener("input", ({ target }) => {
        if (target.getAttribute("aria-invalid") === "true") validateControl(target);
        success.hidden = true;
    });

    form.addEventListener("change", ({ target }) => {
        if (target.getAttribute("aria-invalid") === "true") validateControl(target);
    });

    form.addEventListener("reset", () => {
        form.querySelectorAll("[aria-invalid]").forEach((control) => control.removeAttribute("aria-invalid"));
        form.querySelectorAll(".field-error").forEach((error) => (error.hidden = true));
        success.hidden = true;
    });
}

const registrationForm = document.querySelector("[data-registration-form]");
initializeRegistrationForm(registrationForm);

const serviceSearch = document.querySelector("#service-search");
if (serviceSearch) {
    const serviceCards = Array.from(document.querySelectorAll("[data-service-card]"));
    const emptyState = document.querySelector("[data-service-empty]");
    serviceSearch.addEventListener("input", () => {
        filterServiceCards(serviceSearch.value, serviceCards, emptyState);
    });
}

const studentList = document.querySelector("[data-student-list]");
if (studentList) {
    renderStudents(
        loadStudents(),
        studentList,
        document.querySelector("[data-student-empty]"),
        document.querySelector("[data-student-count]")
    );
}

const app = document.querySelector(".app");
const navToggle = document.querySelector("[data-nav-toggle]");
navToggle?.addEventListener("click", () => {
    app.dataset.nav = app.dataset.nav === "open" ? "closed" : "open";
});
app?.addEventListener("click", (event) => {
    if (app.dataset.nav === "open" && !event.target.closest(".sidebar")) {
        app.dataset.nav = "closed";
    }
});
