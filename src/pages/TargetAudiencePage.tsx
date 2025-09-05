import ModernHeader from "@/components/ModernHeader";
import TargetAudience from "@/components/TargetAudience";
import ImageSection from "@/components/ImageSection";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const TargetAudiencePage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <ModernHeader />
      <main className="pt-20">
        <AnimatedSection animation="fade-in">
          <div className="container mx-auto px-4 py-16">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-brand-green to-brand-green-light mb-6 animate-bounce-in">
                <Users2 className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-brand-green to-brand-green-light bg-clip-text text-transparent">
                Public Cible
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                Découvrez si nos services correspondent à votre profil et vos besoins d'entrepreneur. Nous accompagnons tous les profils !
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg"
                  onClick={() => navigate('/contact')}
                  className="bg-gradient-to-r from-brand-green to-brand-green-light hover:shadow-glow transition-all duration-300 hover-lift"
                >
                  Je suis intéressé(e)
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button 
                  variant="outline"
                  size="lg"
                  onClick={() => navigate('/services')}
                  className="border-brand-green text-brand-green hover:bg-brand-green hover:text-white transition-all duration-300"
                >
                  Voir nos services
                </Button>
              </div>
            </div>
          </div>
        </AnimatedSection>
        <AnimatedSection animation="slide-up" delay={200}>
          <TargetAudience />
        </AnimatedSection>
        <AnimatedSection animation="scale-in" delay={300}>
          <ImageSection />
        </AnimatedSection>
      </main>
      <Footer />
    </div>
  );
};

export default TargetAudiencePage;