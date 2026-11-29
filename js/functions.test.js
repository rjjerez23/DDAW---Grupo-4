// Run with: node --test js/functions.test.js
const test = require("node:test");
const assert = require("node:assert/strict");

// Make the constants global, like the browser does with two <script> tags.
Object.assign(globalThis, require("./constants.js"));
const validators = require("./functions.js");

// For each field id: values that must pass and values that must fail.
const samples = {
  nombre: {
    valid: ["Ana Rodríguez", "  José   Peña Núñez  "],
    invalid: ["", "   ", "Ana", "Ana123 Pérez"]
  },
  matricula: {
    valid: ["100053078", " 100053078 "],
    invalid: ["", "10005307", "1000530789", "2026-0034", "10005307A"]
  },
  correo: {
    valid: ["ana@p.uapa.edu.do", "ana@uapa.edu.do", "prof@docentes.uapa.edu.do"],
    invalid: ["", "ana@gmail.com", "ana@uapa", "ana@fakeuapa.edu.do", "ana@uapa.edu.do.com"]
  },
  telefono: {
    valid: ["809-555-0134", "(829) 555 0134", "8495550134", "+1 809 555 0134"],
    invalid: ["", "----------", "555-123-4567", "809-555-013", "809-ABC-0134"]
  },
  carrera: {
    valid: ["ing-software", "lic-derecho", "ts-agrimensura"],
    invalid: ["", "edu-secundaria-ciencias-sociales", "hacked-value"]
  },
  asignatura: {
    valid: ["Introducción a la programación", "Ética"],
    invalid: ["", "   ", "Ma"]
  },
  comentarios: {
    valid: ["", "Hello", "a".repeat(500)],
    invalid: ["a".repeat(501)]
  },
  aceptacion: {
    valid: [true],
    invalid: [false]
  }
};

for (const [field, { valid, invalid }] of Object.entries(samples)) {
  test(field, () => {
    for (const value of valid) {
      assert.equal(validators[field](value), "", `expected valid: ${JSON.stringify(value)}`);
    }
    for (const value of invalid) {
      assert.notEqual(validators[field](value), "", `expected invalid: ${JSON.stringify(value)}`);
    }
  });
}
