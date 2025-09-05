import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin, Clock, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

const ModernFooter = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { name: 'Accueil', href: '#accueil' },
    { name: 'Qui sommes-nous ?', href: '#qui-sommes-nous' },
    { name: 'Nos services', href: '#services' },
    { name: 'Public cible', href: '#public-cible' },
    { name: 'Contact', href: '#contact' }
  ];

  const services = [
    { name: 'Financement Structure', href: '/services/financement-structure' },
    { name: 'Investissement Boursier', href: '/services/investissement-boursier' },
    { name: 'Coaching Stratégique', href: '/services/coaching-strategique' }
  ];

  const legalLinks = [
    { name: 'Mentions légales', href: '/mentions-legales' },
    { name: 'Politique de confidentialité', href: '/confidentialite' },
    { name: 'CGU', href: '/cgu' }
  ];

  return (
    <footer className="relative bg-gradient-to-br from-brand-accent via-brand-accent to-brand-green/20 text-white">
      {/* Scroll to Top Button */}
      {showScrollTop && (
        <Button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-brand-green hover:bg-brand-green-light shadow-lg hover:shadow-xl transition-all duration-300"
          size="sm"
        >
          <ArrowUp className="h-5 w-5" />
        </Button>
      )}

      <div className="container mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">M</span>
              </div>
              <div className="font-bold text-2xl text-brand-green">
                MON CONSEILLER CRÉDIT
              </div>
            </div>
            <p className="text-gray-300 mb-6 max-w-md leading-relaxed">
              Cabinet de conseil dédié à l'accompagnement des entrepreneurs. 
              Nous vous rendons bancable, rentable et stratégique pour réussir votre développement.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center space-x-3 text-gray-300">
                <Phone className="h-5 w-5 text-brand-green flex-shrink-0" />
                <div>
                  <div>+225 05 02 46 80 80</div>
                  <div>27 36 85 75 87</div>
                </div>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <Mail className="h-5 w-5 text-brand-green flex-shrink-0" />
                <span>info@conseillercredit.com</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <MapPin className="h-5 w-5 text-brand-green flex-shrink-0" />
                <span>Abidjan, Côte d'Ivoire</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <Clock className="h-5 w-5 text-brand-green flex-shrink-0" />
                <span>Lun - Ven: 8h00 - 18h00</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-12 h-12 rounded-full bg-brand-green/20 hover:bg-brand-green flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook className="h-6 w-6 text-white" />
              </a>
              <a
                href="#"
                className="w-12 h-12 rounded-full bg-brand-green/20 hover:bg-brand-green flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram className="h-6 w-6 text-white" />
              </a>
              <a
                href="#"
                className="w-12 h-12 rounded-full bg-brand-green/20 hover:bg-brand-green flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-6 w-6 text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-xl text-brand-green mb-6">Navigation</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button 
                    onClick={() => scrollToSection(link.href.replace('#', ''))}
                    className="text-gray-300 hover:text-brand-green transition-colors duration-300 text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-xl text-brand-green mb-6">Nos Services</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a
                    href={service.href}
                    className="text-gray-300 hover:text-brand-green transition-colors duration-300"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="bg-gradient-to-r from-brand-green/10 to-brand-green-light/10 rounded-2xl p-8 mb-12">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4 text-white">
              Restez informé de nos actualités
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Recevez nos conseils exclusifs et nos dernières offres directement dans votre boîte mail.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-1 px-4 py-3 rounded-full border border-brand-green/30 bg-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-green focus:border-transparent"
              />
              <Button className="bg-gradient-to-r from-brand-green to-brand-green-light hover:shadow-xl transition-all duration-300 px-8 py-3 rounded-full">
                S'abonner
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            <p className="text-gray-400 text-sm">
              © {currentYear} Mon Conseiller Crédit. Tous droits réservés.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-end space-x-6 text-sm text-gray-400">
              {legalLinks.map((link, index) => (
                <a 
                  key={index}
                  href={link.href} 
                  className="hover:text-brand-green transition-colors duration-300"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default ModernFooter;
