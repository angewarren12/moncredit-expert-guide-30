import ModernHeader from "@/components/ModernHeader";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import ParticleBackground from "@/components/ParticleBackground";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Target, 
  CheckCircle, 
  Compass, 
  Lightbulb, 
  Users, 
  Clock,
  TrendingUp,
  ArrowRight,
  Phone,
  Zap,
  Eye,
  BarChart3,
  Settings
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const CoachingStrategiqueDetailPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Coaching Stratégique & Business - Accompagnement personnalisé | Votre Entreprise";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Coaching stratégique personnalisé pour créer une entreprise solide et compétitive. Audit, vision, business model et accompagnement à la croissance.');
    }
  }, []);

  const coachingPhases = [
    {
      icon: Eye,
      title: "Audit Stratégique",
      description: "Analyse complète de votre situation actuelle et identification des opportunités",
      duration: "1-2 semaines",
      deliverables: ["Diagnostic complet", "Analyse SWOT", "Cartographie des ressources", "Identification des gaps"]
    },
    {
      icon: Lightbulb,
      title: "Vision & Positionnement",
      description: "Définition de votre vision d'entreprise et positionnement marché optimal",
      duration: "2-3 semaines",
      deliverables: ["Vision claire", "Mission définie", "Positionnement marché", "Proposition de valeur"]
    },
    {
      icon: BarChart3,
      title: "Business Model",
      description: "Construction d'un modèle économique rentable et durable",
      duration: "3-4 semaines",
      deliverables: ["Business model canvas", "Modèle de revenus", "Stratégie de pricing", "Plan de croissance"]
    },
    {
      icon: Settings,
      title: "Mise en Œuvre",
      description: "Accompagnement dans l'exécution de votre stratégie",
      duration: "En continu",
      deliverables: ["Plan d'action", "KPIs de suivi", "Ajustements réguliers", "Support continu"]
    }
  ];

  const benefits = [
    "Vision claire et alignée",
    "Décisions stratégiques éclairées",
    "Croissance maîtrisée et durable",
    "Avantage concurrentiel renforcé",
    "Équipe alignée sur les objectifs",
    "ROI optimisé sur vos investissements"
  ];

  const coachingAreas = [
    {
      category: "Stratégie d'Entreprise",
      icon: Compass,
      items: [
        "Définition de la vision et mission",
        "Analyse concurrentielle approfondie",
        "Stratégie de différenciation",
        "Planification stratégique long terme"
      ]
    },
    {
      category: "Business Model",
      icon: TrendingUp,
      items: [
        "Modélisation économique",
        "Optimisation des revenus",
        "Stratégie de pricing",
        "Analyse de rentabilité"
      ]
    },
    {
      category: "Leadership & Organisation",
      icon: Users,
      items: [
        "Développement du leadership",
        "Structure organisationnelle",
        "Culture d'entreprise",
        "Gestion du changement"
      ]
    }
  ];

  const targetAudience = [
    {
      profile: "Entrepreneurs en Création",
      description: "Structurez votre projet dès le départ",
      benefits: ["Éviter les erreurs coûteuses", "Modèle économique viable", "Stratégie de lancement"]
    },
    {
      profile: "Dirigeants PME/ETI",
      description: "Accélérez votre croissance",
      benefits: ["Optimisation des performances", "Stratégie de développement", "Transformation digitale"]
    },
    {
      profile: "Entreprises en Transition",
      description: "Naviguez les changements avec succès",
      benefits: ["Gestion du changement", "Repositionnement stratégique", "Innovation business model"]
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
                <Target className="h-10 w-10 text-white" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-brand-green to-brand-green-light bg-clip-text text-transparent">
                Coaching Stratégique & Business
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8">
                Créez une entreprise solide et compétitive grâce à un accompagnement stratégique personnalisé
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg"
                  onClick={() => navigate('/contact')}
                  className="bg-gradient-to-r from-brand-green to-brand-green-light hover:shadow-glow transition-all duration-300 hover-lift"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  Réserver une consultation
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

        {/* Coaching Phases */}
        <AnimatedSection animation="slide-up" delay={200}>
          <div className="container mx-auto px-4 py-16">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-brand-green">
              Notre Méthodologie en 4 Phases
            </h2>
            <div className="grid lg:grid-cols-2 gap-8">
              {coachingPhases.map((phase, index) => (
                <Card key={index} className="hover:shadow-xl transition-all duration-300 hover-lift border-0 shadow-card h-full">
                  <CardHeader className="pb-4">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center mr-4">
                        <phase.icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-xl text-brand-green">
                          {phase.title}
                        </CardTitle>
                        <Badge variant="secondary" className="text-xs mt-1">
                          <Clock className="h-3 w-3 mr-1" />
                          {phase.duration}
                        </Badge>
                      </div>
                    </div>
                    <p className="text-muted-foreground text-sm">
                      {phase.description}
                    </p>
                  </CardHeader>
                  <CardContent>
                    <h4 className="font-semibold text-brand-green mb-3 flex items-center">
                      <Zap className="h-4 w-4 mr-2" />
                      Livrables
                    </h4>
                    <ul className="space-y-2">
                      {phase.deliverables.map((deliverable, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-start">
                          <div className="w-1.5 h-1.5 rounded-full bg-brand-green mt-2 mr-2 flex-shrink-0"></div>
                          {deliverable}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Coaching Areas */}
        <AnimatedSection animation="scale-in" delay={300}>
          <div className="container mx-auto px-4 py-16">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-brand-green">
              Domaines d'Expertise
            </h2>
            <div className="grid lg:grid-cols-3 gap-8">
              {coachingAreas.map((area, index) => (
                <Card key={index} className="hover:shadow-xl transition-all duration-300 hover-lift border-0 shadow-card h-full">
                  <CardHeader>
                    <CardTitle className="text-xl text-brand-green flex items-center">
                      <area.icon className="h-5 w-5 mr-2" />
                      {area.category}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {area.items.map((item, idx) => (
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

        {/* Target Audience */}
        <AnimatedSection animation="fade-in" delay={400}>
          <div className="container mx-auto px-4 py-16">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-brand-green">
              À Qui S'adresse Notre Coaching ?
            </h2>
            <div className="grid lg:grid-cols-3 gap-8">
              {targetAudience.map((audience, index) => (
                <Card key={index} className="hover:shadow-xl transition-all duration-300 hover-lift border-0 shadow-card h-full">
                  <CardHeader className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center">
                      <Users className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-xl text-brand-green">
                      {audience.profile}
                    </CardTitle>
                    <p className="text-muted-foreground text-sm">
                      {audience.description}
                    </p>
                  </CardHeader>
                  <CardContent>
                    <h4 className="font-semibold text-brand-green mb-3">Bénéfices clés :</h4>
                    <ul className="space-y-2">
                      {audience.benefits.map((benefit, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-start">
                          <CheckCircle className="h-4 w-4 text-brand-green mr-2 mt-0.5 flex-shrink-0" />
                          {benefit}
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
        <AnimatedSection animation="slide-up" delay={500}>
          <div className="container mx-auto px-4 py-16">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-brand-green">
                Résultats Attendus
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
        <AnimatedSection animation="scale-in" delay={600}>
          <div className="container mx-auto px-4 py-16">
            <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-brand-green to-brand-green-light rounded-2xl p-8 text-white shadow-glow">
              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                Transformez Votre Vision en Succès
              </h3>
              <p className="text-lg mb-6 opacity-95 max-w-2xl mx-auto">
                Bénéficiez d'un accompagnement stratégique sur mesure pour développer une entreprise solide et compétitive
              </p>
              <Button 
                size="lg"
                onClick={() => navigate('/contact')}
                className="bg-white text-brand-green hover:bg-gray-100 text-lg px-8 py-6 hover-lift"
              >
                Commencer mon coaching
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

export default CoachingStrategiqueDetailPage;