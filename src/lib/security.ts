// Fonctions de sécurité et validation

// Validation des emails
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Validation des numéros de téléphone (format Côte d'Ivoire)
export const isValidPhoneNumber = (phone: string): boolean => {
  const phoneRegex = /^(\+225|225)?[0-9]{8,10}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

// Sanitisation des entrées utilisateur
export const sanitizeInput = (input: string): string => {
  return input
    .trim()
    .replace(/[<>]/g, '') // Supprime les balises HTML
    .replace(/javascript:/gi, '') // Supprime les scripts
    .replace(/on\w+=/gi, ''); // Supprime les événements
};

// Validation des formulaires
export const validateContactForm = (data: {
  name: string;
  email: string;
  phone: string;
  message: string;
}) => {
  const errors: Record<string, string> = {};

  if (!data.name || data.name.trim().length < 2) {
    errors.name = 'Le nom doit contenir au moins 2 caractères';
  }

  if (!data.email || !isValidEmail(data.email)) {
    errors.email = 'Veuillez entrer une adresse email valide';
  }

  if (!data.phone || !isValidPhoneNumber(data.phone)) {
    errors.phone = 'Veuillez entrer un numéro de téléphone valide';
  }

  if (!data.message || data.message.trim().length < 10) {
    errors.message = 'Le message doit contenir au moins 10 caractères';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

// Protection contre les attaques XSS
export const escapeHtml = (text: string): string => {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
};

// Rate limiting simple (localStorage)
export const checkRateLimit = (key: string, maxAttempts: number = 5, windowMs: number = 60000): boolean => {
  const now = Date.now();
  const attempts = JSON.parse(localStorage.getItem(key) || '[]');
  
  // Nettoyer les tentatives anciennes
  const recentAttempts = attempts.filter((timestamp: number) => now - timestamp < windowMs);
  
  if (recentAttempts.length >= maxAttempts) {
    return false; // Rate limit dépassé
  }
  
  // Ajouter la nouvelle tentative
  recentAttempts.push(now);
  localStorage.setItem(key, JSON.stringify(recentAttempts));
  
  return true;
};

// Validation des URLs
export const isValidUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

// Génération de tokens CSRF simples
export const generateCSRFToken = (): string => {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
};
