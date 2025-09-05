import ModernHeader from "@/components/ModernHeader";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Phone, MessageCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ContactPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <ModernHeader />
      <main className="pt-20">
        <AnimatedSection animation="fade-in">
          <div className="container mx-auto px-4 py-16">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-brand-green to-brand-green-light mb-6 animate-bounce-in">
                <MessageCircle className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-brand-green to-brand-green-light bg-clip-text text-transparent">
                Contactez-nous
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                Prêt à transformer votre projet ? Contactez notre équipe d'experts pour un premier échange gratuit et découvrez comment nous pouvons vous accompagner vers le succès.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg"
                  onClick={() => {
                    const contactForm = document.getElementById('contact');
                    contactForm?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-gradient-to-r from-brand-green to-brand-green-light hover:shadow-glow transition-all duration-300 hover-lift"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  Consultation gratuite
                </Button>
                <Button 
                  variant="outline"
                  size="lg"
                  onClick={() => navigate(-1)}
                  className="border-brand-green text-brand-green hover:bg-brand-green hover:text-white transition-all duration-300"
                >
                  <ArrowLeft className="mr-2 h-5 w-5" />
                  Retour
                </Button>
              </div>
            </div>
          </div>
        </AnimatedSection>
        <AnimatedSection animation="slide-up" delay={200}>
          <Contact />
        </AnimatedSection>
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;