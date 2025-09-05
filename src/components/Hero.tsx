import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp, Shield, Target } from "lucide-react";

const Hero = () => {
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

  return (
    <section id="accueil" className="pt-20 pb-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Faites de la banque,<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-brand-green-light">
              Votre Allié !
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            MON CONSEILLER CRÉDIT vous accompagne pour devenir bancable, rentable et stratégique 
            à chaque étape de votre développement entrepreneurial.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button 
              size="lg"
              onClick={scrollToContact}
              className="bg-gradient-to-r from-brand-green to-brand-green-light hover:shadow-xl transition-all duration-300 text-lg px-8 py-6"
            >
              Demander un accompagnement
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={scrollToServices}
              className="border-brand-green text-brand-green hover:bg-brand-green hover:text-white transition-all duration-300 text-lg px-8 py-6"
            >
              Découvrir nos services
            </Button>
          </div>
        </div>

        {/* Key Benefits */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="text-center p-6 rounded-lg bg-card shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center">
              <TrendingUp className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-brand-green">Rentabilité</h3>
            <p className="text-muted-foreground">
              Optimisez vos revenus et développez des stratégies financières gagnantes
            </p>
          </div>
          
          <div className="text-center p-6 rounded-lg bg-card shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center">
              <Shield className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-brand-green">Bancabilité</h3>
            <p className="text-muted-foreground">
              Structurez vos dossiers pour maximiser vos chances d'obtenir du financement
            </p>
          </div>
          
          <div className="text-center p-6 rounded-lg bg-card shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center">
              <Target className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-brand-green">Stratégie</h3>
            <p className="text-muted-foreground">
              Développez une vision claire et des objectifs de croissance durables
            </p>
          </div>
        </div>

        {/* Quick Overview */}
        <div className="bg-gradient-to-r from-brand-green to-brand-green-light rounded-2xl p-8 text-white text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Qui sommes-nous ?
          </h2>
          <p className="text-lg md:text-xl mb-6 max-w-4xl mx-auto opacity-95">
            MON CONSEILLER CRÉDIT est un cabinet de conseil dédié à l'accompagnement des entrepreneurs. 
            Nous vous apportons les outils et services nécessaires pour réussir votre développement.
          </p>
          <Button 
            variant="secondary"
            size="lg"
            onClick={() => document.getElementById('qui-sommes-nous')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-white text-brand-green hover:bg-gray-100"
          >
            En savoir plus
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;