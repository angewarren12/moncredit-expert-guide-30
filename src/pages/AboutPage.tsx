import ModernHeader from "@/components/ModernHeader";
import About from "@/components/About";
import ImageSection from "@/components/ImageSection";
import TeamSection from "@/components/TeamSection";
import ModernFooter from "@/components/ModernFooter";
import AnimatedSection from "@/components/AnimatedSection";
import SEOHead from "@/components/SEOHead";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const AboutPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-subtle smooth-scroll">
      <SEOHead 
        title="Qui sommes-nous ? - Mon Conseiller Crédit"
        description="Découvrez notre équipe d'experts, notre mission et notre approche unique de l'accompagnement entrepreneurial en Côte d'Ivoire."
      />
      <ModernHeader />
      <main className="pt-20">
        <AnimatedSection animation="fade-in">
          <div className="container mx-auto px-4 py-16">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-brand-green to-brand-green-light bg-clip-text text-transparent animate-fade-in">
                Qui sommes-nous ?
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                Découvrez notre mission, nos valeurs et notre approche unique de l'accompagnement entrepreneurial.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg"
                  onClick={() => navigate('/contact')}
                  className="bg-gradient-to-r from-brand-green to-brand-green-light hover:shadow-glow transition-all duration-300 hover-lift"
                >
                  Nous contacter
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button 
                  variant="outline"
                  size="lg"
                  onClick={() => navigate('/services')}
                  className="border-brand-green text-brand-green hover:bg-brand-green hover:text-white transition-all duration-300"
                >
                  Découvrir nos services
                </Button>
              </div>
            </div>
          </div>
        </AnimatedSection>
        <AnimatedSection animation="slide-up" delay={200}>
          <About />
        </AnimatedSection>
        <AnimatedSection animation="scale-in" delay={300}>
          <ImageSection />
        </AnimatedSection>
        <AnimatedSection animation="fade-in" delay={400}>
          <TeamSection />
        </AnimatedSection>
      </main>
      <ModernFooter />
    </div>
  );
};

export default AboutPage;