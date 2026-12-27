export interface ValidationErrors {
  [key: string]: string | undefined;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email.trim());
}

export function validateLoginForm(email: string, password: string): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (!password) {
    errors.password = 'Please enter your password.';
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  return errors;
}

export function validateRegisterForm(
  fullName: string,
  email: string,
  password: string,
  confirmPassword: string
): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  } else if (fullName.trim().length < 2) {
    errors.fullName = 'Name must be at least 2 characters.';
  }

  if (!email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (!password) {
    errors.password = 'Create a password for your account.';
  } else if (password.length < 6) {
    errors.password = 'Use at least 6 characters.';
  }

  if (!confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.';
  } else if (password !== confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  return errors;
}

export function validateMedicineForm(name: string, dosage: string, scheduledTime: string): ValidationErrors {
  const errors: ValidationErrors = {};
  if (!name.trim()) errors.name = 'Medicine name is required.';
  if (!dosage.trim()) errors.dosage = 'Dosage is required (e.g., 500 mg).';
  if (!scheduledTime.trim()) errors.scheduledTime = 'Enter a reminder time.';
  return errors;
}
