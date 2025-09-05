import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Mail } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const navigateToPage = (path: string) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center">
              <span className="text-white font-bold text-lg">M</span>
            </div>
            <button 
              onClick={() => navigateToPage('/')}
              className="font-bold text-xl text-brand-green hover:opacity-80 transition-opacity"
            >
              MON CONSEILLER CRÉDIT
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => navigateToPage('/')}
              className={`text-foreground hover:text-brand-green transition-colors ${
                location.pathname === '/' ? 'text-brand-green font-medium' : ''
              }`}
            >
              Accueil
            </button>
            <button 
              onClick={() => navigateToPage('/qui-sommes-nous')}
              className={`text-foreground hover:text-brand-green transition-colors ${
                location.pathname === '/qui-sommes-nous' ? 'text-brand-green font-medium' : ''
              }`}
            >
              Qui sommes-nous ?
            </button>
            <button 
              onClick={() => navigateToPage('/services')}
              className={`text-foreground hover:text-brand-green transition-colors ${
                location.pathname === '/services' ? 'text-brand-green font-medium' : ''
              }`}
            >
              Nos services
            </button>
            <button 
              onClick={() => navigateToPage('/public-cible')}
              className={`text-foreground hover:text-brand-green transition-colors ${
                location.pathname === '/public-cible' ? 'text-brand-green font-medium' : ''
              }`}
            >
              Public cible
            </button>
            <button 
              onClick={() => navigateToPage('/contact')}
              className={`text-foreground hover:text-brand-green transition-colors ${
                location.pathname === '/contact' ? 'text-brand-green font-medium' : ''
              }`}
            >
              Contact
            </button>
            <Button 
              onClick={() => navigateToPage('/contact')}
              className="bg-gradient-to-r from-brand-green to-brand-green-light hover:shadow-lg transition-all duration-300"
            >
              Contactez-nous
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 bg-background border-b shadow-lg">
            <nav className="flex flex-col p-4 space-y-4">
              <button 
                onClick={() => navigateToPage('/')}
                className={`text-left text-foreground hover:text-brand-green transition-colors ${
                  location.pathname === '/' ? 'text-brand-green font-medium' : ''
                }`}
              >
                Accueil
              </button>
              <button 
                onClick={() => navigateToPage('/qui-sommes-nous')}
                className={`text-left text-foreground hover:text-brand-green transition-colors ${
                  location.pathname === '/qui-sommes-nous' ? 'text-brand-green font-medium' : ''
                }`}
              >
                Qui sommes-nous ?
              </button>
              <button 
                onClick={() => navigateToPage('/services')}
                className={`text-left text-foreground hover:text-brand-green transition-colors ${
                  location.pathname === '/services' ? 'text-brand-green font-medium' : ''
                }`}
              >
                Nos services
              </button>
              <button 
                onClick={() => navigateToPage('/public-cible')}
                className={`text-left text-foreground hover:text-brand-green transition-colors ${
                  location.pathname === '/public-cible' ? 'text-brand-green font-medium' : ''
                }`}
              >
                Public cible
              </button>
              <button 
                onClick={() => navigateToPage('/contact')}
                className={`text-left text-foreground hover:text-brand-green transition-colors ${
                  location.pathname === '/contact' ? 'text-brand-green font-medium' : ''
                }`}
              >
                Contact
              </button>
              <Button 
                onClick={() => navigateToPage('/contact')}
                className="bg-gradient-to-r from-brand-green to-brand-green-light w-full"
              >
                Contactez-nous
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;