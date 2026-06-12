const EMAIL_PATTERN = /@(gmail|outlook)\.com$/i;
const PASSWORD_PATTERN = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;

export function validateUsername(username) {
  if (typeof username !== 'string' || username.trim().length < 6) {
    return 'El nombre de usuario debe tener al menos 6 caracteres';
  }
  return null;
}

export function validateEmail(email) {
  if (typeof email !== 'string' || !EMAIL_PATTERN.test(email.trim())) {
    return 'Por favor ingresa un correo válido de Gmail o Outlook';
  }
  return null;
}

export function validatePassword(password) {
  if (typeof password !== 'string' || !PASSWORD_PATTERN.test(password)) {
    return 'La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula, un número y un carácter especial';
  }
  return null;
}

export function validateRegistrationInput({ username, email, password }) {
  return (
    validateUsername(username) ||
    validateEmail(email) ||
    validatePassword(password)
  );
}

export function validateLoginInput({ username, password }) {
  if (validateUsername(username)) {
    return 'Usuario o contraseña inválidos, intenta con las credenciales correctas';
  }
  if (typeof password !== 'string' || password.length === 0) {
    return 'Usuario o contraseña inválidos, intenta con las credenciales correctas';
  }
  return null;
}
