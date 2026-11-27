const authBtn = document.getElementById('auth-btn');
const authModal = document.getElementById('auth-modal');
const closeModalBtn = document.getElementById('close-modal-btn');
const authForm = document.getElementById('auth-form');

const tabButtons = document.querySelectorAll('.tab-btn');
const registerOnlyFields = document.querySelectorAll('.register-only');
const modalTitle = document.getElementById('modal-title');
const submitAuthBtn = document.getElementById('submit-auth-btn');
const formStatus = document.getElementById('form-status');

const nameInput = document.getElementById('auth-name');
const emailInput = document.getElementById('auth-email');
const passwordInput = document.getElementById('auth-password');
const confirmInput = document.getElementById('auth-confirm');

let currentMode = 'login';
let currentUser = null;

function openModal() {
  authModal.classList.add('open');
  authModal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  authModal.classList.remove('open');
  authModal.setAttribute('aria-hidden', 'true');
  clearErrors();
  formStatus.textContent = '';
  formStatus.className = 'form-status';
}

function clearErrors() {
  const inputs = [nameInput, emailInput, passwordInput, confirmInput];
  inputs.forEach((input) => input.classList.remove('invalid'));

  document.getElementById('error-name').textContent = '';
  document.getElementById('error-email').textContent = '';
  document.getElementById('error-password').textContent = '';
  document.getElementById('error-confirm').textContent = '';
}

function setError(inputEl, errorId, message) {
  inputEl.classList.add('invalid');
  document.getElementById(errorId).textContent = message;
}

function switchMode(mode) {
  currentMode = mode;
  clearErrors();
  formStatus.textContent = '';

  tabButtons.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === mode);
  });

  if (mode === 'register') {
    registerOnlyFields.forEach((el) => el.classList.remove('hidden'));
    modalTitle.textContent = 'Реєстрація користувача';
    submitAuthBtn.textContent = 'Зареєструватися';
  } else {
    registerOnlyFields.forEach((el) => el.classList.add('hidden'));
    modalTitle.textContent = 'Вхід до системи';
    submitAuthBtn.textContent = 'Увійти';
  }
}

function validateForm() {
  clearErrors();
  let isValid = true;

  const emailValue = emailInput.value.trim();
  const passwordValue = passwordInput.value;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordHasLetterAndDigit = /^(?=.*[A-Za-zА-Яа-яІіЇїЄє])(?=.*\d).{6,}$/;

  if (currentMode === 'register') {
    const nameValue = nameInput.value.trim();
    if (nameValue.length < 2) {
      setError(nameInput, 'error-name', "Введіть ім'я (мінімум 2 символи)");
      isValid = false;
    }
  }

  if (emailValue === '') {
    setError(emailInput, 'error-email', "Поле email є обов'язковим");
    isValid = false;
  } else if (!emailPattern.test(emailValue)) {
    setError(emailInput, 'error-email', 'Некоректний формат електронної пошти');
    isValid = false;
  }

  if (passwordValue === '') {
    setError(passwordInput, 'error-password', "Введіть пароль");
    isValid = false;
  } else if (!passwordHasLetterAndDigit.test(passwordValue)) {
    setError(
      passwordInput,
      'error-password',
      'Мінімум 6 символів, обов’язково літера та цифра'
    );
    isValid = false;
  }

  if (currentMode === 'register') {
    if (confirmInput.value !== passwordValue || confirmInput.value === '') {
      setError(confirmInput, 'error-confirm', 'Паролі не співпадають');
      isValid = false;
    }
  }

  return isValid;
}

authBtn.addEventListener('click', (event) => {
  event.preventDefault();
  if (currentUser) {
    currentUser = null;
    authBtn.textContent = 'Вхід / Реєстрація';
    return;
  }
  openModal();
});

closeModalBtn.addEventListener('click', closeModal);

authModal.addEventListener('click', (event) => {
  if (event.target === authModal) {
    closeModal();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && authModal.classList.contains('open')) {
    closeModal();
  }
});

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => switchMode(btn.dataset.tab));
});

authForm.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!validateForm()) {
    return;
  }

  const displayName =
    currentMode === 'register'
      ? nameInput.value.trim()
      : emailInput.value.trim().split('@')[0];

  currentUser = displayName;
  formStatus.textContent = `Успішно! Вітаємо, ${displayName}`;
  formStatus.className = 'form-status success';

  setTimeout(() => {
    authBtn.textContent = `${currentUser} (Вийти)`;
    authForm.reset();
    closeModal();
  }, 900);
});