import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Target, Eye, Heart, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AnimatedSection from "./AnimatedSection";

const About = () => {
  const navigate = useNavigate();

  return (
    <section id="qui-sommes-nous" className="py-16 px-4 bg-secondary/30">
      <div className="container mx-auto">
        <AnimatedSection animation="fade-in">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-brand-green">
              Qui sommes-nous ?
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
              <strong className="text-brand-green">MON CONSEILLER CRÉDIT</strong> est un cabinet de conseil dédié à 
              l'accompagnement des entrepreneurs. Nous sommes spécialisés dans la transformation 
              des projets en réussites durables.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Mission */}
          <AnimatedSection animation="slide-up" delay={100}>
            <Card className="hover:shadow-xl transition-all duration-300 border-0 shadow-md hover-lift hover-glow">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center animate-float">
                  <Target className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-brand-green">Notre Mission</h3>
                <p className="text-muted-foreground">
                  Rendre nos clients <strong>bancables</strong>, <strong>rentables</strong> et <strong>stratégiques</strong>, 
                  en leur apportant les outils et services nécessaires à chaque étape de leur développement.
                </p>
              </CardContent>
            </Card>
          </AnimatedSection>

          {/* Vision */}
          <AnimatedSection animation="slide-up" delay={200}>
            <Card className="hover:shadow-xl transition-all duration-300 border-0 shadow-md hover-lift hover-glow">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center animate-float">
                  <Eye className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-brand-green">Notre Vision</h3>
                <p className="text-muted-foreground">
                  Être le partenaire de référence des entrepreneurs qui souhaitent structurer 
                  leur croissance et accéder aux financements nécessaires à leur développement.
                </p>
              </CardContent>
            </Card>
          </AnimatedSection>

          {/* Valeurs */}
          <AnimatedSection animation="slide-up" delay={300}>
            <Card className="hover:shadow-xl transition-all duration-300 border-0 shadow-md hover-lift hover-glow">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center animate-float">
                  <Heart className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-brand-green">Nos Valeurs</h3>
                <p className="text-muted-foreground">
                  <strong>Professionnalisme</strong>, <strong>crédibilité</strong> et <strong>proximité</strong>. 
                  Nous nous engageons à vous accompagner avec expertise et bienveillance.
                </p>
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>

        {/* Engagement */}
        <AnimatedSection animation="scale-in" delay={400}>
          <div className="bg-white rounded-2xl p-8 shadow-elegant hover:shadow-glow transition-all duration-300">
            <h3 className="text-2xl font-bold text-center mb-6 text-brand-green">
              Notre Engagement
            </h3>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                  Nous croyons que chaque entrepreneur mérite d'accéder aux meilleures opportunités 
                  de financement et de développement. C'est pourquoi nous mettons notre expertise 
                  au service de votre réussite.
                </p>
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                  Notre approche personnalisée vous garantit un accompagnement sur-mesure, 
                  adapté à vos besoins spécifiques et à votre secteur d'activité.
                </p>
                <Button 
                  onClick={() => navigate('/contact')}
                  className="bg-gradient-to-r from-brand-green to-brand-green-light hover:shadow-lg transition-all duration-300"
                >
                  Découvrir notre approche
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
              <div className="text-center">
                <div className="inline-block p-8 rounded-full bg-gradient-to-r from-brand-green to-brand-green-light animate-pulse-glow">
                  <div className="text-white">
                    <div className="text-3xl font-bold mb-2">100%</div>
                    <div className="text-lg">Dédiés à votre succès</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default About;