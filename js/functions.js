/*
By the way, you must import first ./constants.js file first, some functions depends on those constants.
*/

// Requires at least first and last name, letters only (accents and ñ are allowed).
function validateName(value) {
  const name = value.trim().replace(/\s+/g, " ");

  if (name === "") {
    return "Escribe tu nombre completo.";
  }

  if (!/^\p{L}+(?: \p{L}+)+$/u.test(name)) {
    return "Escribe nombre y apellido, solo con letras.";
  }

  return "";
}

// Valid student ID must have 9 digits.
function validateStudentId(value) {
  const id = value.trim();

  if (id === "") {
    return "Escribe tu número de matrícula.";
  }

  if (!/^\d+$/.test(id)) {
    return "Usa solo números.";
  }

  if (id.length !== STUDENT_ID_LENGTH) {
    return `La matrícula debe tener ${STUDENT_ID_LENGTH} dígitos.`;
  }

  return "";
}

function validateEmail(value) {

  const email = value.trim();

  if (email === "") {
    return "Escribe tu correo institucional.";
  }

  if (!EMAIL_PATTERN.test(email)) {
    return "Usa tu correo institucional que termina en uapa.edu.do.";
  }

  return "";
}

// Dominican number: 10 digits starting with 809, 829 or 849 (optional leading 1).
function validatePhone(value) {
  const phone = value.trim();

  if (phone === "") {
    return "Escribe tu número de teléfono.";
  }

  let digits = phone.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) {
    digits = digits.slice(1);
  }

  if (!/^[\d\s()+-]+$/.test(phone) || digits.length !== 10 || !DR_AREA_CODES.includes(digits.slice(0, 3))) {
    return "Escribe un número de 10 dígitos que empiece por 809, 829 u 849.";
  }

  return "";
}

// Career must be one of the known options.
function validateCareer(value) {
  return CAREERS.has(value) ? "" : "Selecciona una carrera de la lista.";
}

// Optional field, only the length is checked.
function validateComments(value) {
  return value.length <= MAX_COMMENTS_LENGTH ? "" : `Usa como máximo ${MAX_COMMENTS_LENGTH} caracteres.`;
}

function validateTerms(checked) {
  return checked ? "" : "Confirma los datos para continuar.";
}

// Maps each form field id to its validator.
const VALIDATORS = {
  nombre: validateName,
  matricula: validateStudentId,
  correo: validateEmail,
  telefono: validatePhone,
  carrera: validateCareer,
  comentarios: validateComments,
  aceptacion: validateTerms
};

// Validates one field, shows its error message and returns true when valid.
function validateField(control) {
  const message = VALIDATORS[control.id](control.type === "checkbox" ? control.checked : control.value);
  const error = document.getElementById(`${control.id}-error`);

  control.toggleAttribute("aria-invalid", message !== "");
  if (error) {
    error.textContent = message;
    error.hidden = message === "";
  }

  return message === "";
}

// Runs every validator when the registration form is submitted.
function initRegistrationForm(form) {
  if (!form) return;
  const success = document.querySelector("[data-form-success]");
  const fields = () => Array.from(form.elements).filter((control) => control.id in VALIDATORS);

  fields().forEach((control) => {
    const eventName = control.type === "checkbox" || control.tagName === "SELECT" ? "change" : "input";
    control.addEventListener(eventName, () => {
      if (success) success.hidden = true;
      validateField(control);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const invalid = fields().filter((control) => !validateField(control));
    success.hidden = invalid.length > 0;

    if (invalid.length > 0) {
      invalid[0].focus();
      return;
    }

    form.reset();
    success.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  form.addEventListener("reset", () => {
    fields().forEach((control) => control.removeAttribute("aria-invalid"));
    form.querySelectorAll(".field-error").forEach((error) => (error.hidden = true));
  });
}

if (typeof document !== "undefined") {
  initRegistrationForm(document.querySelector("[data-registration-form]"));
}

// Node (tests) only, skipped in the browser.
if (typeof module !== "undefined") {
  module.exports = VALIDATORS;
}
