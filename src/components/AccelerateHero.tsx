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
      image: "/hero/accelerate-success.jpg",
      cta: "Démarrer maintenant"
    },
    {
      title: "DEVENEZ",
      subtitle: "BANCABLE",
      description: "ET RENTABLE",
      image: "/hero/become-bankable.jpg", 
      cta: "Obtenir un financement"
    },
    {
      title: "DÉVELOPPEZ",
      subtitle: "VOTRE STRATÉGIE",
      description: "D'INVESTISSEMENT",
      image: "/hero/investment-strategy.jpg",
      cta: "Investir intelligemment"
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
    <section id="accueil" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 bg-gradient-to-br from-brand-green via-white to-brand-green-light">

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-6xl mx-auto">

          {/* Main Headline - Style de votre image */}
          <div className="mb-8">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black mb-4 leading-tight">
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-brand-green via-white to-brand-green">
                {currentSlideData.title}
              </span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-brand-green to-white">
                {currentSlideData.subtitle}
              </span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-brand-green via-white to-brand-green">
                {currentSlideData.description}
              </span>
            </h1>
          </div>

          {/* Description */}
          <p className="text-xl sm:text-2xl lg:text-3xl text-gray-700 mb-12 max-w-4xl mx-auto leading-relaxed">
            MON CONSEILLER CRÉDIT vous accompagne pour devenir bancable, rentable et stratégique 
            à chaque étape de votre développement entrepreneurial.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Button 
              size="lg"
              onClick={scrollToContact}
              className="bg-gradient-to-r from-brand-green to-brand-green-light hover:shadow-2xl transition-all duration-300 text-xl px-12 py-6 rounded-full hover:scale-105 transform group"
            >
              {currentSlideData.cta}
              <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={scrollToServices}
              className="border-2 border-white text-white hover:bg-white hover:text-brand-green transition-all duration-300 text-xl px-12 py-6 rounded-full backdrop-blur-sm group"
            >
              Découvrir nos services
              <Zap className="ml-3 h-6 w-6 group-hover:rotate-12 transition-transform" />
            </Button>
          </div>

          {/* Key Benefits - Style moderne */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="backdrop-blur-md bg-white/80 rounded-2xl p-8 border-2 border-brand-green/30 hover:bg-white/90 transition-all duration-300 hover:scale-105 transform group min-h-[280px] flex flex-col shadow-xl">
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center text-white group-hover:rotate-12 transition-transform duration-300">
                <TrendingUp className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-brand-green text-center">Rentabilité</h3>
              <p className="text-gray-700 text-lg leading-relaxed text-center flex-grow">
                Optimisez vos revenus et développez des stratégies financières gagnantes pour maximiser votre profitabilité
              </p>
            </div>
            
            <div className="backdrop-blur-md bg-white/80 rounded-2xl p-8 border-2 border-brand-green/30 hover:bg-white/90 transition-all duration-300 hover:scale-105 transform group min-h-[280px] flex flex-col shadow-xl">
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center text-white group-hover:rotate-12 transition-transform duration-300">
                <Shield className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-brand-green text-center">Bancabilité</h3>
              <p className="text-gray-700 text-lg leading-relaxed text-center flex-grow">
                Structurez vos dossiers pour maximiser vos chances d'obtenir du financement auprès des institutions bancaires
              </p>
            </div>
            
            <div className="backdrop-blur-md bg-white/80 rounded-2xl p-8 border-2 border-brand-green/30 hover:bg-white/90 transition-all duration-300 hover:scale-105 transform group min-h-[280px] flex flex-col shadow-xl">
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center text-white group-hover:rotate-12 transition-transform duration-300">
                <Target className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-brand-green text-center">Stratégie</h3>
              <p className="text-gray-700 text-lg leading-relaxed text-center flex-grow">
                Développez une vision claire et des objectifs de croissance durables pour votre entreprise
              </p>
            </div>
          </div>

          {/* Slide Indicators */}
          <div className="flex justify-center space-x-3 mb-8">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'bg-brand-green scale-125' 
                    : 'bg-white/50 hover:bg-white/75'
                }`}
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
