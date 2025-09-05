import { Facebook, Instagram, Linkedin, Mail, Phone } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-brand-accent text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center">
                <span className="text-white font-bold text-lg">M</span>
              </div>
              <div className="font-bold text-xl text-brand-green">
                MON CONSEILLER CRÉDIT
              </div>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Cabinet de conseil dédié à l'accompagnement des entrepreneurs. 
              Nous vous rendons bancable, rentable et stratégique.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-brand-green hover:bg-brand-green-light flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5 text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-brand-green hover:bg-brand-green-light flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5 text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-brand-green hover:bg-brand-green-light flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5 text-white" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold text-brand-green mb-4">Navigation</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <button 
                  onClick={() => scrollToSection('accueil')}
                  className="hover:text-brand-green transition-colors"
                >
                  Accueil
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('qui-sommes-nous')}
                  className="hover:text-brand-green transition-colors"
                >
                  Qui sommes-nous ?
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="hover:text-brand-green transition-colors"
                >
                  Nos services
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="hover:text-brand-green transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-brand-green mb-4">Contact</h4>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-brand-green" />
                <span className="text-sm">+225 05 02 46 80 80</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-brand-green" />
                <span className="text-sm">27 36 85 75 87</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-brand-green" />
                <a 
                  href="mailto:info@conseillercredit.com"
                  className="text-sm hover:text-brand-green transition-colors"
                >
                  info@conseillercredit.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {currentYear} Mon Conseiller Crédit. Tous droits réservés.
            </p>
            <div className="flex space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-brand-green transition-colors">
                Mentions légales
              </a>
              <a href="#" className="hover:text-brand-green transition-colors">
                Politique de confidentialité
              </a>
              <a href="#" className="hover:text-brand-green transition-colors">
                CGU
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;