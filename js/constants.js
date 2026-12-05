// Careers offered by UAPA (the <option> values in registro.html).
const CAREERS = new Set([

    // Ciencias Jurídicas y Políticas
    "lic-derecho",

    // Negocios y Turismo
    "lic-administracion-empresas",
    "lic-administracion-empresas-turisticas",
    "lic-contabilidad-empresarial",
    "lic-lenguas-modernas-turismo",
    "lic-mercadeo",

    // Ingeniería y Tecnología
    "ts-agrimensura",
    "lic-ciencia-datos",
    "lic-informatica-gerencial",
    "ing-software",

    // Ciencias de la Salud y Psicología
    "lic-enfermeria",
    "lic-psicologia",
    "lic-psicologia-clinica",
    "lic-psicologia-educativa",
    "lic-psicologia-industrial",

    // Educación y Formación General
    "lic-educacion-artistica",
    "lic-educacion-inicial",
    "edu-lenguas-extranjeras-frances",
    "edu-lenguas-extranjeras-ingles",
    "lic-educacion-primaria-primer-ciclo",
    "edu-secundaria-lengua-espanola-literatura",
    "edu-secundaria-matematica-fisica",

    // Ciencias Sociales y Comunicación
    "lic-periodismo-digital"
]);

// Any address on uapa.edu.do or one of its subdomains (p.uapa.edu.do for students).
const EMAIL_PATTERN = /^[^\s@]+@([a-z0-9-]+\.)*uapa\.edu\.do$/i;

const DR_AREA_CODES = ["809", "829", "849"];
const MAX_COMMENTS_LENGTH = 500;
const STUDENT_ID_LENGTH = 9;

// Node (tests) only, skipped in the browser.
if (typeof module !== "undefined") {
  module.exports = { CAREERS, EMAIL_PATTERN, DR_AREA_CODES, MAX_COMMENTS_LENGTH, STUDENT_ID_LENGTH };
}
