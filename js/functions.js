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

// Dominican number: 10 digits starting with 809, 829 or 849 (optional leading 1).
function validatePhone(value) {
  const phone = value.trim();

  if (phone === "") {
    return "Enter your phone number.";
  }

  let digits = phone.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) {
    digits = digits.slice(1);
  }

  if (!/^[\d\s()+-]+$/.test(phone) || digits.length !== 10 || !DR_AREA_CODES.includes(digits.slice(0, 3))) {
    return "Enter a 10-digit number starting with 809, 829 or 849.";
  }

  return "";
}

// Career must be one of the known options.
function validateCareer(value) {
  return CAREERS.has(value) ? "" : "Select a career from the list.";
}

function validateSubject(value) {
  return value.trim().length >= 3 ? "" : "Enter the subject name.";
}

// Optional field, only the length is checked.
function validateComments(value) {
  return value.length <= MAX_COMMENTS_LENGTH ? "" : `Use at most ${MAX_COMMENTS_LENGTH} characters.`;
}

function validateTerms(checked) {
  return checked ? "" : "Confirm your details to continue.";
}
