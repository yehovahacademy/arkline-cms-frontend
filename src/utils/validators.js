export const isRequired = (value) =>
  value !== undefined && value !== null && String(value).trim() !== '';

export const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value));

export const minLength = (value, len) => String(value ?? '').length >= len;

export const slugify = (text) =>
  String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');

export function validateLogin({ email, password }) {
  const errors = {};
  if (!isRequired(email)) errors.email = 'Email is required';
  else if (!isEmail(email)) errors.email = 'Enter a valid email';
  if (!isRequired(password)) errors.password = 'Password is required';
  return errors;
}

export function validatePublication({ title, content, category }) {
  const errors = {};
  if (!isRequired(title)) errors.title = 'Title is required';
  if (!isRequired(content) || content === '<br>') errors.content = 'Content is required';
  if (!isRequired(category)) errors.category = 'Category is required';
  return errors;
}
