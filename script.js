window.onload = () => {
  const passwordInput = document.getElementById('password');
  const confirmPasswordInput = document.getElementById('confirm-password');
  const confirmPasswordRow = document.getElementById('confirm-password-row');
  const showPasswordButton = document.getElementById('show-password');
  const inputMessages = document.getElementById('input-message');
  const inputConfirmMessages = document.getElementById('input-confirm-message');
  const itemsList = document.querySelectorAll('#messages li');
  const messages = document.querySelectorAll('#messages li p');
  const icons = document.querySelectorAll('#messages li i');
  const submitButton = document.getElementById('submit-button');
  let confirmIsValid = false;
  let isValid = true;

  passwordInput.addEventListener('input', (e) => {
    isValid = true;
    confirmIsValid = false;
    const regexes = [
      /[a-z]/g,
      /[A-Z]/g,
      /[0-9]/g,
      /[!@#$%^&*(),.?":{}|<>]/g,
      /.{8,}/g
    ];

    for (let i = 0; i < regexes.length; i++) {

      if (!regexes[i].test(e.target.value)) {
        isValid = false;
        itemsList[i].classList.replace('is-valid', 'is-invalid');
        icons[i].classList.replace('fa-lock', 'fa-lock-open');
        inputMessages.classList.remove('is-valid');
        inputMessages.classList.add('is-invalid');
        inputMessages.innerHTML = messages[i].innerHTML;
      } else {
        itemsList[i].classList.replace('is-invalid', 'is-valid');
        icons[i].classList.replace('fa-lock-open', 'fa-lock');
        inputMessages.classList.add('is-valid');
        inputMessages.classList.remove('is-invalid');
      }

    }

    if (isValid) {
      confirmPasswordRow.classList.replace('hidden', 'visible');
    } else {
      confirmPasswordRow.classList.replace('visible', 'hidden');
      confirmIsValid = false;
      confirmPasswordInput.value = '';
      inputConfirmMessages.innerHTML = '&nbsp;';
    }

  })

  confirmPasswordInput.addEventListener('input', (e) => {
    if (e.target.value === passwordInput.value && isValid) {
      confirmIsValid = true;
      inputConfirmMessages.classList.add('is-valid');
      inputConfirmMessages.classList.remove('is-invalid');
      inputConfirmMessages.innerHTML = 'The passwords match';
      submitButton.classList.replace('hidden', 'visible');
    } else {
      confirmIsValid = false;
      inputConfirmMessages.classList.add('is-invalid');
      inputConfirmMessages.classList.remove('is-valid');
      inputConfirmMessages.innerHTML = 'The passwords do not match';
      submitButton.classList.replace('visible', 'hidden');
    }
  })



  function verifyPasswordStrength() {
    return confirmIsValid;
  };

  showPasswordButton.addEventListener('click', () => {
    const isPasswordVisible = document.getElementById('password').type === 'text';
    passwordInput.type = isPasswordVisible ? 'password' : 'text';
    showPasswordButton.innerHTML = isPasswordVisible ? '<i class="fa-solid fa-eye"></i>' : '<i class="fa-regular fa-eye-slash"></i>';
  });
}