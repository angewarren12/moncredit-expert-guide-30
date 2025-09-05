// Configuration Google Analytics 4
export const GA_TRACKING_ID = process.env.REACT_APP_GA_TRACKING_ID || '';

// Initialisation de Google Analytics
export const initGA = () => {
  if (typeof window !== 'undefined' && GA_TRACKING_ID) {
    // Chargement du script Google Analytics
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`;
    document.head.appendChild(script);

    // Configuration de gtag
    window.dataLayer = window.dataLayer || [];
    function gtag(...args: any[]) {
      window.dataLayer.push(args);
    }
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', GA_TRACKING_ID, {
      page_title: document.title,
      page_location: window.location.href,
    });
  }
};

// Fonction pour tracker les événements
export const trackEvent = (action: string, category: string, label?: string, value?: number) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
};

// Fonction pour tracker les pages
export const trackPageView = (url: string, title?: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', GA_TRACKING_ID, {
      page_path: url,
      page_title: title || document.title,
    });
  }
};

// Événements personnalisés pour le business
export const trackContactForm = (formType: 'contact' | 'newsletter' | 'consultation') => {
  trackEvent('form_submit', 'engagement', formType);
};

export const trackServiceClick = (serviceName: string) => {
  trackEvent('service_click', 'engagement', serviceName);
};

export const trackPhoneCall = (phoneNumber: string) => {
  trackEvent('phone_call', 'contact', phoneNumber);
};

export const trackEmailClick = (email: string) => {
  trackEvent('email_click', 'contact', email);
};

// Déclaration des types pour TypeScript
declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
  }
}
