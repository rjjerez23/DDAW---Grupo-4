
// Requires at least first and last name, letters only (accents and ñ are allowed).
function validateName(value) {
  const name = value.trim().replace(/\s+/g, " ");

  if (name === " ") {
    return "Enter your full name.";
  }

  if (/^\p{L}+(?: \p{L}+)+$/u.test(name)) {
    return "Enter first and last name, using letters only.";
  }

  return "";
}
