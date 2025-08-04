const form = document.getElementById("jobForm");


const regexName = /^[A-Za-z]{3,}$/;
const regexEmail = /^[\w.-]+@[\w.-]+\.\w{2,}$/;
const regexPhone = /^\d{11}$/;
const regexPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

const inputs = form.querySelectorAll("input[type=text], input[type=email], input[type=password], input[type=number], select");


function validateField(field) {
  const val = field.value.trim();
  let isValid = false;

  switch (field.id) {
    case "name":
      isValid = regexName.test(val);
      break;

    case "email":
      isValid = regexEmail.test(val);
      break;

    case "phone":
      isValid = regexPhone.test(val);
      break;

    case "password":
      isValid = regexPassword.test(val);
      break;

    case "experience":
      isValid = val !== "";
      break;

    case "salary":
      isValid = val !== "" && Number(val) > 0;
      break;

    default:
      isValid = false;
  }

  if (isValid) {
    field.classList.add("valid");
    field.classList.remove("invalid");
  } else {
    field.classList.add("invalid");
    field.classList.remove("valid");
  }

  return isValid;
}


function validateTerms() {
  const terms = form.elements["terms"];
  if (terms.checked) {
    terms.classList.remove("invalid");
    terms.classList.add("valid");
    return true;
  } else {
    terms.classList.remove("valid");
    terms.classList.add("invalid");
    return false;
  }
}

inputs.forEach(input => {
  input.addEventListener("focus", () => input.classList.add("focused"));
  input.addEventListener("blur", () => input.classList.remove("focused"));
  input.addEventListener("input", () => validateField(input));
});

const termsCheckbox = form.elements["terms"];
termsCheckbox.addEventListener("change", () => validateTerms());
termsCheckbox.addEventListener("focus", () => termsCheckbox.classList.add("focused"));
termsCheckbox.addEventListener("blur", () => termsCheckbox.classList.remove("focused"));


form.addEventListener("submit", function (e) {
  e.preventDefault();

  let allValid = true;
  let errors = [];

  inputs.forEach(input => {
    if (!validateField(input)) {
      allValid = false;
      switch (input.id) {
        case "name":
          errors.push("Name must be at least 3 letters, alphabets only.");
          break;
        case "email":
          errors.push("Please enter a valid email address.");
          break;
        case "phone":
          errors.push("Phone must be exactly 11 digits.");
          break;
        case "password":
          errors.push("Password must be at least 8 characters, including uppercase, lowercase, and a digit.");
          break;
        case "experience":
          errors.push("Please select an experience level.");
          break;
        case "salary":
          errors.push("Expected Salary must be a positive number.");
          break;
      }
    }
  });

  if (!validateTerms()) {
    allValid = false;
    errors.push("You must agree to the terms and conditions.");
  }

  if (!allValid) {
    alert("Please fix the following errors:\n\n" + errors.join("\n"));
  } else {
    alert("Form submitted successfully!");
    form.reset();
    inputs.forEach(input => input.classList.remove("valid"));
    termsCheckbox.classList.remove("valid");
  }
});
