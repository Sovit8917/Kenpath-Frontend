// Mirrors the backend rules and wording (auth.validator.js). The server stays authoritative.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function emailError(value) {
  const email = value.trim();
  if (!email) return 'Please enter your email.';
  if (!EMAIL.test(email)) return 'Please enter a valid email.';
  if (email.length > 255) return 'Email is too long.';
  return '';
}

const compact = (errors) => Object.fromEntries(Object.entries(errors).filter(([, v]) => v));

export function validateLogin({ email, password }) {
  return compact({
    email: emailError(email),
    password: password ? '' : 'Please enter your password.',
  });
}

export function validateRegister({ name, email, password }) {
  const trimmed = name.trim();
  let nameError = '';
  if (!trimmed) nameError = 'Please enter your name.';
  else if (trimmed.length > 100) nameError = 'Name must be at most 100 characters.';

  let passwordError = '';
  if (password.length < 8) passwordError = 'Password must be at least 8 characters.';
  else if (new TextEncoder().encode(password).length > 72) passwordError = 'Password is too long.';

  return compact({ name: nameError, email: emailError(email), password: passwordError });
}
