import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Rocket, 
  Briefcase, 
  Users, 
  Building,
  ArrowRight,
  CheckCircle 
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import AnimatedSection from "./AnimatedSection";

const TargetAudience = () => {
  const navigate = useNavigate();

  const audiences = [
    {
      icon: Rocket,
      title: "Entrepreneurs Débutants ou Expérimentés",
      description: "Vous avez une idée ou un projet en cours de développement",
      features: [
        "Structuration de votre projet",
        "Accompagnement dans les démarches",
        "Optimisation de votre business model"
      ]
    },
    {
      icon: Briefcase,
      title: "Porteurs de Projet à la Recherche de Financement",
      description: "Vous cherchez à obtenir un financement bancaire ou investisseur",
      features: [
        "Préparation de dossiers solides",
        "Coaching pitch investisseurs",
        "Stratégies de financement adaptées"
      ]
    },
    {
      icon: Users,
      title: "Salariés Souhaitant Investir ou Entreprendre",
      description: "Vous souhaitez diversifier vos revenus ou créer votre entreprise",
      features: [
        "Formation à l'investissement",
        "Transition vers l'entrepreneuriat",
        "Stratégies de revenus passifs"
      ]
    },
    {
      icon: Building,
      title: "PME à la Recherche de Structuration Financière",
      description: "Votre entreprise a besoin d'optimiser sa structure financière",
      features: [
        "Audit financier complet",
        "Restructuration des finances",
        "Stratégies de croissance"
      ]
    }
  ];

  return (
    <section id="public-cible" className="py-16 px-4 bg-secondary/30">
      <div className="container mx-auto">
        <AnimatedSection animation="fade-in">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-brand-green">
              À Qui S'adressent Nos Services ?
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Nous accompagnons tous les profils d'entrepreneurs et d'investisseurs 
              dans leur développement financier et stratégique.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {audiences.map((audience, index) => (
            <AnimatedSection key={index} animation="slide-up" delay={index * 100}>
              <Card className="hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover-lift hover-glow h-full">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center flex-shrink-0 animate-pulse-glow">
                      <audience.icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-2 text-brand-green">
                        {audience.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4">
                        {audience.description}
                      </p>
                      <ul className="space-y-2">
                        {audience.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center text-sm text-muted-foreground">
                            <CheckCircle className="h-4 w-4 text-brand-green mr-2 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>
          ))}
        </div>

        {/* Statistics */}
        <AnimatedSection animation="scale-in" delay={300}>
          <div className="bg-white rounded-2xl p-8 shadow-elegant hover:shadow-glow transition-all duration-300 mb-8">
            <h3 className="text-2xl font-bold text-center mb-8 text-brand-green">
              Pourquoi Choisir Mon Conseiller Crédit ?
            </h3>
            <div className="grid md:grid-cols-4 gap-6 text-center">
              <div className="hover-lift">
                <div className="text-3xl font-bold text-brand-green mb-2 animate-bounce-in">95%</div>
                <p className="text-muted-foreground text-sm">Taux de satisfaction client</p>
              </div>
              <div className="hover-lift">
                <div className="text-3xl font-bold text-brand-green mb-2 animate-bounce-in">200+</div>
                <p className="text-muted-foreground text-sm">Projets accompagnés</p>
              </div>
              <div className="hover-lift">
                <div className="text-3xl font-bold text-brand-green mb-2 animate-bounce-in">85%</div>
                <p className="text-muted-foreground text-sm">Financements obtenus</p>
              </div>
              <div className="hover-lift">
                <div className="text-3xl font-bold text-brand-green mb-2 animate-bounce-in">5 ans</div>
                <p className="text-muted-foreground text-sm">D'expérience</p>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Call to Action */}
        <AnimatedSection animation="fade-in" delay={400}>
          <div className="text-center">
            <div className="bg-gradient-to-r from-brand-green to-brand-green-light rounded-2xl p-8 text-white shadow-glow">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Vous vous reconnaissez ?
              </h3>
              <p className="text-lg mb-6 opacity-95 max-w-2xl mx-auto">
                Quel que soit votre profil, nous avons une solution adaptée à vos besoins. 
                Contactez-nous pour un premier échange gratuit.
              </p>
              <Button 
                size="lg"
                onClick={() => navigate('/contact')}
                className="bg-white text-brand-green hover:bg-gray-100 text-lg px-8 py-6 hover-lift"
              >
                Échangeons sur votre projet
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default TargetAudience;