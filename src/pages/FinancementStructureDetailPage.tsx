import ModernHeader from "@/components/ModernHeader";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import ParticleBackground from "@/components/ParticleBackground";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Building2, 
  CheckCircle, 
  FileText, 
  TrendingUp, 
  Users, 
  Clock,
  Target,
  Lightbulb,
  ArrowRight,
  Phone
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const FinancementStructureDetailPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Financement Structuré - Services détaillés | Votre Entreprise";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Obtenez un financement bancaire adapté à votre projet avec notre accompagnement personnalisé. Business plan, prévisionnels, coaching bancaire.');
    }
  }, []);

  const processSteps = [
    {
      icon: FileText,
      title: "Analyse Préliminaire",
      description: "Audit complet de votre situation financière et de votre projet",
      duration: "1-2 semaines"
    },
    {
      icon: Building2,
      title: "Structuration Financière",
      description: "Élaboration du business plan et des prévisionnels",
      duration: "2-3 semaines"
    },
    {
      icon: Users,
      title: "Préparation Bancaire",
      description: "Coaching pour votre présentation face aux banquiers",
      duration: "1 semaine"
    },
    {
      icon: TrendingUp,
      title: "Négociation",
      description: "Accompagnement dans les négociations avec les établissements",
      duration: "En continu"
    }
  ];

  const benefits = [
    "Taux d'acceptation de 85% vs 30% en moyenne",
    "Gain de temps de 3-6 mois",
    "Conditions de financement optimisées",
    "Dossier professionnel et crédible",
    "Accompagnement personnalisé",
    "Suivi post-financement"
  ];

  const services = [
    {
      category: "Analyse Financière",
      items: [
        "Audit du modèle économique",
        "Analyse de la rentabilité",
        "Étude de faisabilité financière",
        "Identification des risques"
      ]
    },
    {
      category: "Documents Financiers",
      items: [
        "Business plan professionnel",
        "Plan de financement détaillé",
        "Prévisionnel sur 3-5 ans",
        "Plan de trésorerie mensuel"
      ]
    },
    {
      category: "Accompagnement Bancaire",
      items: [
        "Préparation du pitch",
        "Simulation d'entretien",
        "Coaching négociation",
        "Suivi des démarches"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle relative">
      <ParticleBackground />
      <ModernHeader />
      <main className="pt-20 relative z-10">
        {/* Hero Section */}
        <AnimatedSection animation="fade-in">
          <div className="container mx-auto px-4 py-16">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-brand-green to-brand-green-light mb-6 animate-pulse-glow">
                <Building2 className="h-10 w-10 text-white" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-brand-green to-brand-green-light bg-clip-text text-transparent">
                Financement Structuré
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8">
                Obtenez un financement bancaire adapté à votre projet avec un accompagnement personnalisé de A à Z
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg"
                  onClick={() => navigate('/contact')}
                  className="bg-gradient-to-r from-brand-green to-brand-green-light hover:shadow-glow transition-all duration-300 hover-lift"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  Demander un devis
                </Button>
                <Button 
                  variant="outline"
                  size="lg"
                  onClick={() => navigate('/services')}
                  className="border-brand-green text-brand-green hover:bg-brand-green hover:text-white transition-all duration-300"
                >
                  Voir tous nos services
                </Button>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Process Steps */}
        <AnimatedSection animation="slide-up" delay={200}>
          <div className="container mx-auto px-4 py-16">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-brand-green">
              Notre Processus en 4 Étapes
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {processSteps.map((step, index) => (
                <Card key={index} className="hover:shadow-xl transition-all duration-300 hover-lift border-0 shadow-card">
                  <CardHeader className="text-center pb-4">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center">
                      <step.icon className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-lg text-brand-green">
                      {step.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-muted-foreground mb-3 text-sm">
                      {step.description}
                    </p>
                    <Badge variant="secondary" className="text-xs">
                      <Clock className="h-3 w-3 mr-1" />
                      {step.duration}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Services Details */}
        <AnimatedSection animation="scale-in" delay={300}>
          <div className="container mx-auto px-4 py-16">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-brand-green">
              Services Inclus
            </h2>
            <div className="grid lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <Card key={index} className="hover:shadow-xl transition-all duration-300 hover-lift border-0 shadow-card">
                  <CardHeader>
                    <CardTitle className="text-xl text-brand-green flex items-center">
                      <Lightbulb className="h-5 w-5 mr-2" />
                      {service.category}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {service.items.map((item, idx) => (
                        <li key={idx} className="flex items-start text-sm">
                          <CheckCircle className="h-4 w-4 text-brand-green mr-2 mt-0.5 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Benefits */}
        <AnimatedSection animation="fade-in" delay={400}>
          <div className="container mx-auto px-4 py-16">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-brand-green">
                Pourquoi Choisir Notre Accompagnement ?
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center p-4 bg-card rounded-lg border hover:shadow-card transition-all duration-300">
                    <Target className="h-5 w-5 text-brand-green mr-3 flex-shrink-0" />
                    <span className="text-sm font-medium">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* CTA Section */}
        <AnimatedSection animation="scale-in" delay={500}>
          <div className="container mx-auto px-4 py-16">
            <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-brand-green to-brand-green-light rounded-2xl p-8 text-white shadow-glow">
              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                Prêt à Concrétiser Votre Projet ?
              </h3>
              <p className="text-lg mb-6 opacity-95 max-w-2xl mx-auto">
                Nos experts vous accompagnent pour maximiser vos chances d'obtenir le financement adapté à votre projet
              </p>
              <Button 
                size="lg"
                onClick={() => navigate('/contact')}
                className="bg-white text-brand-green hover:bg-gray-100 text-lg px-8 py-6 hover-lift"
              >
                Commencer maintenant
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </AnimatedSection>
      </main>
      <Footer />
    </div>
  );
};

export default FinancementStructureDetailPage;