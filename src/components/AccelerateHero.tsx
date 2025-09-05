import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, TrendingUp, Shield, Target, Zap } from 'lucide-react';
import LazyImage from './LazyImage';

const AccelerateHero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "ACCÉLÉREZ",
      subtitle: "VOTRE RÉUSSITE",
      description: "ENTREPRENEURIALE",
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      cta: "Démarrer maintenant",
      backgroundImage: "linear-gradient(135deg, #10b981 0%, #ffffff 50%, #34d399 100%)"
    },
    {
      title: "DEVENEZ",
      subtitle: "BANCABLE",
      description: "ET RENTABLE",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80", 
      cta: "Obtenir un financement",
      backgroundImage: "linear-gradient(135deg, #34d399 0%, #ffffff 50%, #10b981 100%)"
    },
    {
      title: "DÉVELOPPEZ",
      subtitle: "VOTRE STRATÉGIE",
      description: "D'INVESTISSEMENT",
      image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      cta: "Investir intelligemment",
      backgroundImage: "linear-gradient(135deg, #10b981 0%, #ffffff 50%, #34d399 100%)"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);


  const scrollToContact = () => {
    const section = document.getElementById('contact');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToServices = () => {
    const section = document.getElementById('services');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentSlideData = slides[currentSlide];

  return (
    <section id="accueil" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
      {/* Image de fond pour chaque slide */}
      <div className="absolute inset-0 w-full h-full">
        <LazyImage
          src={currentSlideData.image}
          alt={currentSlideData.title}
          className="w-full h-full object-cover transition-all duration-1000 ease-in-out"
        />
        {/* Overlay magique pour la lisibilité */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-black/20 to-black/40 transition-all duration-1000" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-green/90 via-transparent to-brand-green/90 transition-all duration-1000" />
      </div>

      {/* Effets visuels magiques */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-brand-green/20 rounded-full blur-2xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white/5 rounded-full blur-xl animate-pulse delay-500"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-6xl mx-auto">

          {/* Main Headline - Design magique et professionnel */}
          <div className="mb-8">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black mb-4 leading-tight transition-all duration-1000 ease-in-out">
              <span className="block text-white drop-shadow-2xl" style={{ textShadow: '0 0 30px rgba(16, 185, 129, 0.8), 0 0 60px rgba(16, 185, 129, 0.4), 0 4px 8px rgba(0, 0, 0, 0.8)' }}>
                {currentSlideData.title}
              </span>
              <span className="block text-brand-green drop-shadow-2xl" style={{ textShadow: '0 0 30px rgba(255, 255, 255, 0.8), 0 0 60px rgba(255, 255, 255, 0.4), 0 4px 8px rgba(0, 0, 0, 0.8)' }}>
                {currentSlideData.subtitle}
              </span>
              <span className="block text-white drop-shadow-2xl" style={{ textShadow: '0 0 30px rgba(16, 185, 129, 0.8), 0 0 60px rgba(16, 185, 129, 0.4), 0 4px 8px rgba(0, 0, 0, 0.8)' }}>
                {currentSlideData.description}
              </span>
            </h1>
          </div>

          {/* Description */}
          <p className="text-xl sm:text-2xl lg:text-3xl text-white mb-12 max-w-4xl mx-auto leading-relaxed transition-all duration-1000 ease-in-out font-medium" style={{ textShadow: '0 2px 4px rgba(0, 0, 0, 0.8), 0 0 20px rgba(255, 255, 255, 0.3)' }}>
            MON CONSEILLER CRÉDIT vous accompagne pour devenir bancable, rentable et stratégique 
            à chaque étape de votre développement entrepreneurial.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16 transition-all duration-1000 ease-in-out">
            <Button 
              size="lg"
              onClick={scrollToContact}
              className="bg-gradient-to-r from-brand-green to-brand-green-light hover:shadow-2xl transition-all duration-300 text-xl px-12 py-6 rounded-full hover:scale-105 transform group border-2 border-white/20 shadow-2xl font-bold"
              style={{ boxShadow: '0 10px 30px rgba(16, 185, 129, 0.4), 0 0 20px rgba(16, 185, 129, 0.2)' }}
            >
              {currentSlideData.cta}
              <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={scrollToServices}
              className="border-2 border-white text-white hover:bg-white hover:text-brand-green transition-all duration-300 text-xl px-12 py-6 rounded-full backdrop-blur-md group font-bold shadow-2xl"
              style={{ boxShadow: '0 10px 30px rgba(255, 255, 255, 0.2), 0 0 20px rgba(255, 255, 255, 0.1)' }}
            >
              Découvrir nos services
              <Zap className="ml-3 h-6 w-6 group-hover:rotate-12 transition-transform" />
            </Button>
          </div>

          {/* Key Benefits - Style moderne */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="backdrop-blur-md bg-white/90 rounded-2xl p-8 border-2 border-brand-green/50 hover:bg-white transition-all duration-300 hover:scale-105 transform group min-h-[280px] flex flex-col shadow-2xl" style={{ boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1), 0 0 20px rgba(16, 185, 129, 0.1)' }}>
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center text-white group-hover:rotate-12 transition-transform duration-300 shadow-lg">
                <TrendingUp className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-brand-green text-center" style={{ textShadow: '0 2px 4px rgba(0, 0, 0, 0.1)' }}>Rentabilité</h3>
              <p className="text-gray-800 text-lg leading-relaxed text-center flex-grow font-medium">
                Optimisez vos revenus et développez des stratégies financières gagnantes pour maximiser votre profitabilité
              </p>
            </div>
            
            <div className="backdrop-blur-md bg-white/90 rounded-2xl p-8 border-2 border-brand-green/50 hover:bg-white transition-all duration-300 hover:scale-105 transform group min-h-[280px] flex flex-col shadow-2xl" style={{ boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1), 0 0 20px rgba(16, 185, 129, 0.1)' }}>
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center text-white group-hover:rotate-12 transition-transform duration-300 shadow-lg">
                <Shield className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-brand-green text-center" style={{ textShadow: '0 2px 4px rgba(0, 0, 0, 0.1)' }}>Bancabilité</h3>
              <p className="text-gray-800 text-lg leading-relaxed text-center flex-grow font-medium">
                Structurez vos dossiers pour maximiser vos chances d'obtenir du financement auprès des institutions bancaires
              </p>
            </div>
            
            <div className="backdrop-blur-md bg-white/90 rounded-2xl p-8 border-2 border-brand-green/50 hover:bg-white transition-all duration-300 hover:scale-105 transform group min-h-[280px] flex flex-col shadow-2xl" style={{ boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1), 0 0 20px rgba(16, 185, 129, 0.1)' }}>
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center text-white group-hover:rotate-12 transition-transform duration-300 shadow-lg">
                <Target className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-brand-green text-center" style={{ textShadow: '0 2px 4px rgba(0, 0, 0, 0.1)' }}>Stratégie</h3>
              <p className="text-gray-800 text-lg leading-relaxed text-center flex-grow font-medium">
                Développez une vision claire et des objectifs de croissance durables pour votre entreprise
              </p>
            </div>
          </div>

          {/* Slide Indicators */}
          <div className="flex justify-center space-x-4 mb-8">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-4 h-4 rounded-full transition-all duration-300 border-2 ${
                  index === currentSlide 
                    ? 'bg-brand-green border-white scale-125 shadow-lg' 
                    : 'bg-white/30 border-white/50 hover:bg-white/50 hover:border-white'
                }`}
                style={{ 
                  boxShadow: index === currentSlide ? '0 0 20px rgba(16, 185, 129, 0.6)' : 'none'
                }}
              />
            ))}
          </div>
        </div>
      </div>


      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AccelerateHero;
