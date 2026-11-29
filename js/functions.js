/*
By the way, you must import first ./constants.js file first, some functions depends on those constants.
*/

// Requires at least first and last name, letters only (accents and ñ are allowed).
function validateName(value) {
  const name = value.trim().replace(/\s+/g, " ");

  if (name === "") {
    return "Enter your full name.";
  }

  if (!/^\p{L}+(?: \p{L}+)+$/u.test(name)) {
    return "Enter first and last name, using letters only.";
  }

  return "";
}

// Valid student ID must have 9 digits.
function validateStudentId(value) {
  const id = value.trim();

  if (id === "") {
    return "Enter your student ID.";
  }

  if (!/^\d+$/.test(id)) {
    return "Use digits only.";
  }

  if (id.length !== STUDENT_ID_LENGTH) {
    return `The student ID must have ${STUDENT_ID_LENGTH} digits.`;
  }

  return "";
}

function validateEmail(value) {

  const email = value.trim();

  if (email === "") {
    return "Enter your institutional email address.";
  }

  if (!EMAIL_PATTERN.test(email)) {
    return "Use your institutional email that ends as @X.uapa.edu.do";
  }

  return "";
}
