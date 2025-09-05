// Structured Data pour le SEO
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Mon Conseiller Crédit",
  "description": "Cabinet de conseil spécialisé dans l'accompagnement des entrepreneurs pour devenir bancable, rentable et stratégique",
  "url": "https://monconseillercredit.com",
  "logo": "https://monconseillercredit.com/logo.png",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+225-05-02-46-80-80",
    "contactType": "customer service",
    "availableLanguage": "French"
  },
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "CI",
    "addressLocality": "Abidjan"
  },
  "sameAs": [
    "https://www.facebook.com/monconseillercredit",
    "https://www.instagram.com/monconseillercredit",
    "https://www.linkedin.com/company/monconseillercredit"
  ],
  "service": [
    {
      "@type": "Service",
      "name": "Financement Structure",
      "description": "Accompagnement pour structurer vos dossiers de financement"
    },
    {
      "@type": "Service", 
      "name": "Investissement Boursier",
      "description": "Conseils et stratégies d'investissement en bourse"
    },
    {
      "@type": "Service",
      "name": "Coaching Stratégique", 
      "description": "Accompagnement stratégique pour entrepreneurs"
    }
  ]
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Mon Conseiller Crédit",
  "url": "https://monconseillercredit.com",
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://monconseillercredit.com/search?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
};

export const breadcrumbSchema = (items: Array<{name: string, url: string}>) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": items.map((item, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": item.name,
    "item": item.url
  }))
});

export const faqSchema = (faqs: Array<{question: string, answer: string}>) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map(faq => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
});
