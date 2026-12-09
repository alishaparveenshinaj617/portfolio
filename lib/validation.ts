export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string; // Honeypot field for spam protection
  formRenderedAt?: number; // Timing check for spam protection
}

export interface ContactValidationErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function sanitizeText(value: string): string {
  return value
    .replace(/[<>]/g, '')
    .replace(/[\u0000-\u001F\u007F]/g, (ch) => (ch === '\n' || ch === '\r' || ch === '\t' ? ch : ''))
    .trim();
}

export function validateContactInput(input: ContactFormInput): {
  valid: boolean;
  errors: ContactValidationErrors;
  sanitized: {
    name: string;
    email: string;
    subject: string;
    message: string;
  };
} {
  const name = sanitizeText(input.name || '');
  const email = sanitizeText(input.email || '');
  const subject = sanitizeText(input.subject || '');
  const message = sanitizeText(input.message || '');

  const errors: ContactValidationErrors = {};

  if (!name || name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  } else if (name.length > 100) {
    errors.name = 'Name must be 100 characters or fewer.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(email) || email.length > 254) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!subject || subject.length < 3) {
    errors.subject = 'Please enter a subject (at least 3 characters).';
  } else if (subject.length > 150) {
    errors.subject = 'Subject must be 150 characters or fewer.';
  }

  if (!message || message.length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).';
  } else if (message.length > 3000) {
    errors.message = 'Message must be 3,000 characters or fewer.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized: { name, email, subject, message },
  };
}
