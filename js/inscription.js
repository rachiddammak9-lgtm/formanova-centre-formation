const registrationForm = document.querySelector('#registration-form');
const formMessage = document.querySelector('#form-message');
const firstName = document.querySelector('#first-name');
const lastName = document.querySelector('#last-name');
const email = document.querySelector('#email');
const trainingChoice = document.querySelector('#training-choice');
const contactConsent = document.querySelector('#contact-consent');
const selectionStorageKey = 'itech-formation-selection';

try {
  const selectedIds = JSON.parse(localStorage.getItem(selectionStorageKey) || '[]');
  const firstSelectedCourse = Array.isArray(selectedIds) ? selectedIds[0] : '';
  const courseNames = {
    web: 'Développement web',
    uiux: 'UI/UX Design',
    data: 'Initiation à la data',
    digital: 'Marketing digital',
    javascript: 'JavaScript essentiel',
    figma: 'Maquettes avec Figma',
  };

  if (courseNames[firstSelectedCourse]) {
    trainingChoice.value = courseNames[firstSelectedCourse];
    document.querySelector('#selection-note').textContent = 'La formation choisie dans votre sélection a été présélectionnée.';
  }
} catch {
  // The form remains available when browser storage is disabled.
}

function showFieldError(field, message) {
  const error = document.querySelector(`#${field.id}-error`);
  field.setAttribute('aria-invalid', String(Boolean(message)));
  error.textContent = message;
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

function validateRegistration() {
  let isValid = true;
  const firstNameValue = firstName.value.trim();
  const lastNameValue = lastName.value.trim();
  const emailValue = email.value.trim();

  showFieldError(firstName, firstNameValue ? '' : 'Veuillez saisir votre prénom.');
  showFieldError(lastName, lastNameValue ? '' : 'Veuillez saisir votre nom.');
  showFieldError(email, !emailValue ? 'Veuillez saisir votre adresse e-mail.' : (!isValidEmail(emailValue) ? 'Veuillez saisir une adresse e-mail valide.' : ''));
  showFieldError(trainingChoice, trainingChoice.value ? '' : 'Veuillez choisir une formation.');
  document.querySelector('#consent-error').textContent = contactConsent.checked ? '' : 'Veuillez confirmer les informations saisies.';

  const requiredFields = [firstName, lastName, email, trainingChoice];
  for (const field of requiredFields) {
    if (field.getAttribute('aria-invalid') === 'true') isValid = false;
  }
  if (!contactConsent.checked) isValid = false;
  return isValid;
}

registrationForm.addEventListener('submit', (event) => {
  event.preventDefault();
  formMessage.hidden = true;

  if (!validateRegistration()) {
    const firstInvalidField = registrationForm.querySelector('[aria-invalid="true"]');
    if (firstInvalidField) firstInvalidField.focus();
    return;
  }

  const name = firstName.value.trim();
  const chosenTraining = trainingChoice.value;
  formMessage.textContent = `Merci ${name} ! Votre demande de préinscription pour « ${chosenTraining} » est confirmée dans cette démonstration.`;
  formMessage.classList.remove('error');
  formMessage.hidden = false;
  registrationForm.reset();
  document.querySelector('#consent-error').textContent = '';
  formMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

for (const field of [firstName, lastName, email, trainingChoice]) {
  field.addEventListener('input', () => {
    if (field.getAttribute('aria-invalid') === 'true') showFieldError(field, '');
  });
  field.addEventListener('change', () => {
    if (field.getAttribute('aria-invalid') === 'true') showFieldError(field, '');
  });
}

contactConsent.addEventListener('change', () => {
  if (contactConsent.checked) document.querySelector('#consent-error').textContent = '';
});
