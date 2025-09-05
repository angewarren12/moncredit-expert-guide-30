import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Mail, ChevronDown } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

const ModernHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  
  // Détecter si on est sur la page d'accueil
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateToPage = (path: string) => {
    navigate(path);
    setIsMenuOpen(false);
    setIsServicesOpen(false);
  };

  const services = [
    { name: 'Financement Structure', path: '/services/financement-structure' },
    { name: 'Investissement Boursier', path: '/services/investissement-boursier' },
    { name: 'Coaching Stratégique', path: '/services/coaching-strategique' },
  ];

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-background/95 backdrop-blur-md border-b shadow-lg' 
        : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center">
            <button 
              onClick={() => navigateToPage('/')}
              className="hover:opacity-80 transition-opacity relative group"
            >
              {/* Fond blanc dégradé pour le logo - seulement sur la page d'accueil */}
              {isHomePage && !isScrolled && (
                <>
                  <div className="absolute -inset-2 bg-gradient-to-br from-white/60 via-white/50 to-white/40 rounded-2xl blur-sm group-hover:blur-none transition-all duration-300"></div>
                  <div className="absolute -inset-1 bg-gradient-to-br from-white/70 via-white/60 to-white/50 rounded-xl group-hover:from-white/80 group-hover:via-white/70 group-hover:to-white/60 transition-all duration-300"></div>
                </>
              )}
              
              {/* Logo avec padding pour le fond */}
              <div className={`relative ${isHomePage && !isScrolled ? 'p-2 rounded-xl' : ''}`}>
                <img 
                  src="/LOG.png" 
                  alt="Mon Conseiller Crédit" 
                  className={`object-contain relative z-10 transition-all duration-300 ${
                    isHomePage && !isScrolled 
                      ? 'w-32 h-32 lg:w-36 lg:h-36' 
                      : 'w-24 h-24 lg:w-28 lg:h-28'
                  }`}
                />
              </div>
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <button 
              onClick={() => navigateToPage('/')}
              className={`transition-colors font-medium hover:text-brand-green ${
                location.pathname === '/' 
                  ? 'text-brand-green' 
                  : isScrolled ? 'text-foreground' : (isHomePage ? 'text-white' : 'text-foreground')
              }`}
            >
              Accueil
            </button>
            <button 
              onClick={() => navigateToPage('/qui-sommes-nous')}
              className={`transition-colors font-medium hover:text-brand-green ${
                location.pathname === '/qui-sommes-nous' 
                  ? 'text-brand-green' 
                  : isScrolled ? 'text-foreground' : (isHomePage ? 'text-white' : 'text-foreground')
              }`}
            >
              Qui sommes-nous ?
            </button>
            
            {/* Services Dropdown */}
            <div className="relative group">
              <button 
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className={`flex items-center space-x-1 transition-colors font-medium hover:text-brand-green ${
                  location.pathname.startsWith('/services') 
                    ? 'text-brand-green' 
                    : isScrolled ? 'text-foreground' : (isHomePage ? 'text-white' : 'text-foreground')
                }`}
              >
                <span>Nos services</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isServicesOpen && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-background border border-border rounded-lg shadow-xl z-50">
                  <div className="py-2">
                    {services.map((service) => (
                      <button
                        key={service.path}
                        onClick={() => navigateToPage(service.path)}
                        className="w-full text-left px-4 py-3 hover:bg-muted transition-colors"
                      >
                        {service.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            <button 
              onClick={() => navigateToPage('/public-cible')}
              className={`transition-colors font-medium hover:text-brand-green ${
                location.pathname === '/public-cible' 
                  ? 'text-brand-green' 
                  : isScrolled ? 'text-foreground' : (isHomePage ? 'text-white' : 'text-foreground')
              }`}
            >
              Public cible
            </button>
            <button 
              onClick={() => navigateToPage('/contact')}
              className={`transition-colors font-medium hover:text-brand-green ${
                location.pathname === '/contact' 
                  ? 'text-brand-green' 
                  : isScrolled ? 'text-foreground' : (isHomePage ? 'text-white' : 'text-foreground')
              }`}
            >
              Contact
            </button>
            <Button 
              onClick={() => navigateToPage('/contact')}
              className="bg-gradient-to-r from-brand-green to-brand-green-light hover:shadow-xl transition-all duration-300 px-6 py-2 rounded-full"
            >
              Contactez-nous
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className={`lg:hidden p-2 relative z-50 transition-colors ${
              isScrolled ? 'text-foreground' : (isHomePage ? 'text-white' : 'text-foreground')
            }`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Menu"
          >
            <div className="w-6 h-6 flex flex-col justify-center space-y-1">
              <span className={`block h-0.5 w-6 bg-current transition-all duration-300 ${
                isMenuOpen ? 'rotate-45 translate-y-1.5' : ''
              }`} />
              <span className={`block h-0.5 w-6 bg-current transition-all duration-300 ${
                isMenuOpen ? 'opacity-0' : ''
              }`} />
              <span className={`block h-0.5 w-6 bg-current transition-all duration-300 ${
                isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''
              }`} />
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`lg:hidden fixed inset-0 z-40 transition-all duration-300 ${
          isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}>
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)} />
          <div className={`absolute top-0 right-0 h-full w-80 max-w-[85vw] bg-background border-l shadow-2xl transform transition-transform duration-300 ${
            isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}>
            <div className="p-6 pt-20">
              <nav className="space-y-6">
                <button 
                  onClick={() => navigateToPage('/')}
                  className={`block w-full text-left text-lg font-medium py-3 px-4 rounded-lg transition-colors ${
                    location.pathname === '/' 
                      ? 'text-brand-green bg-brand-green/10' 
                      : 'text-foreground hover:text-brand-green hover:bg-muted'
                  }`}
                >
                  Accueil
                </button>
                
                <button 
                  onClick={() => navigateToPage('/qui-sommes-nous')}
                  className={`block w-full text-left text-lg font-medium py-3 px-4 rounded-lg transition-colors ${
                    location.pathname === '/qui-sommes-nous' 
                      ? 'text-brand-green bg-brand-green/10' 
                      : 'text-foreground hover:text-brand-green hover:bg-muted'
                  }`}
                >
                  Qui sommes-nous ?
                </button>
                
                <div className="space-y-2">
                  <div className="text-lg font-medium py-3 px-4 text-muted-foreground">
                    Nos services
                  </div>
                  {services.map((service) => (
                    <button
                      key={service.path}
                      onClick={() => navigateToPage(service.path)}
                      className={`block w-full text-left py-2 px-6 rounded-lg transition-colors ${
                        location.pathname === service.path 
                          ? 'text-brand-green bg-brand-green/10' 
                          : 'text-foreground hover:text-brand-green hover:bg-muted'
                      }`}
                    >
                      {service.name}
                    </button>
                  ))}
                </div>
                
                <button 
                  onClick={() => navigateToPage('/public-cible')}
                  className={`block w-full text-left text-lg font-medium py-3 px-4 rounded-lg transition-colors ${
                    location.pathname === '/public-cible' 
                      ? 'text-brand-green bg-brand-green/10' 
                      : 'text-foreground hover:text-brand-green hover:bg-muted'
                  }`}
                >
                  Public cible
                </button>
                
                <button 
                  onClick={() => navigateToPage('/contact')}
                  className={`block w-full text-left text-lg font-medium py-3 px-4 rounded-lg transition-colors ${
                    location.pathname === '/contact' 
                      ? 'text-brand-green bg-brand-green/10' 
                      : 'text-foreground hover:text-brand-green hover:bg-muted'
                  }`}
                >
                  Contact
                </button>
                
                <Button 
                  onClick={() => navigateToPage('/contact')}
                  className="w-full bg-gradient-to-r from-brand-green to-brand-green-light hover:shadow-xl transition-all duration-300 mt-6 py-3 rounded-full"
                >
                  Contactez-nous
                </Button>
              </nav>

              {/* Contact Info */}
              <div className="mt-8 pt-6 border-t border-border">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                    <Phone className="h-4 w-4 text-brand-green" />
                    <span>+225 05 02 46 80 80</span>
                  </div>
                  <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                    <Mail className="h-4 w-4 text-brand-green" />
                    <span>info@conseillercredit.com</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default ModernHeader;
