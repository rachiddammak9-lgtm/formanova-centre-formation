const form = document.querySelector("#registration-form");
const message = document.querySelector("#form-message");
const firstName = document.querySelector("#first-name");
const lastName = document.querySelector("#last-name");
const email = document.querySelector("#email");
const training = document.querySelector("#training-choice");
const consent = document.querySelector("#consent");

function showError(field, text) {
  const error = document.querySelector("#" + field.id + "-error");
  field.setAttribute("aria-invalid", text ? "true" : "false");
  if (error) {
    error.textContent = text;
  }
}

function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  let valid = true;

  if (firstName.value.trim() === "") {
    showError(firstName, "Veuillez saisir votre prénom.");
    valid = false;
  } else {
    showError(firstName, "");
  }

  if (lastName.value.trim() === "") {
    showError(lastName, "Veuillez saisir votre nom.");
    valid = false;
  } else {
    showError(lastName, "");
  }

  if (email.value.trim() === "") {
    showError(email, "Veuillez saisir votre adresse e-mail.");
    valid = false;
  } else if (!validEmail(email.value.trim())) {
    showError(email, "Adresse e-mail invalide.");
    valid = false;
  } else {
    showError(email, "");
  }

  if (training.value === "") {
    showError(training, "Veuillez choisir une formation.");
    valid = false;
  } else {
    showError(training, "");
  }

  if (!consent.checked) {
    document.querySelector("#consent-error").textContent = "Veuillez confirmer les informations.";
    valid = false;
  } else {
    document.querySelector("#consent-error").textContent = "";
  }

  if (!valid) {
    const invalidField = form.querySelector('[aria-invalid="true"]');
    if (invalidField) {
      invalidField.focus();
    }
    return;
  }

  message.hidden = false;
  message.textContent = "Merci " + firstName.value.trim() + ". Votre demande pour « " + training.value + " » est enregistrée dans cette démonstration.";
  form.reset();
});
