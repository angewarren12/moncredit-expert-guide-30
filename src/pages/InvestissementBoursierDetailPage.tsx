import ModernHeader from "@/components/ModernHeader";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import ParticleBackground from "@/components/ParticleBackground";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  CheckCircle, 
  BarChart, 
  DollarSign, 
  Users, 
  Clock,
  Target,
  Lightbulb,
  ArrowRight,
  Phone,
  BookOpen,
  PieChart
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const InvestissementBoursierDetailPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Investissement Boursier - Formation & Accompagnement | Votre Entreprise";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Formation complète à l\'investissement boursier avec accompagnement personnalisé. Créez des revenus passifs et développez votre autonomie financière.');
    }
  }, []);

  const formationLevels = [
    {
      icon: BookOpen,
      title: "Formation Débutant",
      description: "Les bases de l'investissement boursier et des marchés financiers",
      duration: "4-6 semaines",
      modules: ["Comprendre les marchés", "Types d'investissement", "Gestion du risque", "Premiers pas"]
    },
    {
      icon: BarChart,
      title: "Formation Intermédiaire",
      description: "Analyse technique et fondamentale des actions",
      duration: "6-8 semaines",
      modules: ["Analyse technique", "Analyse fondamentale", "Stratégies avancées", "Psychologie du trading"]
    },
    {
      icon: TrendingUp,
      title: "Formation Avancée",
      description: "Stratégies complexes et gestion de portefeuille",
      duration: "8-12 semaines",
      modules: ["Produits dérivés", "Gestion active", "Optimisation fiscale", "Stratégies institutionnelles"]
    }
  ];

  const benefits = [
    "Revenus passifs récurrents",
    "Diversification patrimoniale",
    "Protection contre l'inflation",
    "Autonomie financière progressive",
    "Accompagnement personnalisé",
    "Formation continue et mise à jour"
  ];

  const services = [
    {
      category: "Formation Complète",
      items: [
        "Modules vidéo interactifs",
        "Cas pratiques et simulations",
        "Support pédagogique complet",
        "Accès à plateforme d'apprentissage"
      ]
    },
    {
      category: "Accompagnement Personnalisé",
      items: [
        "Analyse de profil investisseur",
        "Construction de portefeuille",
        "Stratégie d'investissement sur mesure",
        "Suivi et ajustements réguliers"
      ]
    },
    {
      category: "Outils et Ressources",
      items: [
        "Outils d'analyse avancés",
        "Alertes marché en temps réel",
        "Rapports de performance",
        "Communauté d'investisseurs"
      ]
    }
  ];

  const portfolioTypes = [
    {
      name: "Portefeuille Prudent",
      risk: "Faible",
      expectedReturn: "4-6% / an",
      description: "Investissements sécurisés avec une volatilité minimale"
    },
    {
      name: "Portefeuille Équilibré",
      risk: "Modéré",
      expectedReturn: "6-10% / an",
      description: "Mix optimal entre sécurité et performance"
    },
    {
      name: "Portefeuille Dynamique",
      risk: "Élevé",
      expectedReturn: "10-15% / an",
      description: "Croissance maximale avec acceptation du risque"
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
                <TrendingUp className="h-10 w-10 text-white" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-brand-green to-brand-green-light bg-clip-text text-transparent">
                Investissement Boursier
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8">
                Rentabilisez votre épargne et générez des revenus passifs grâce à une formation complète et un accompagnement personnalisé
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg"
                  onClick={() => navigate('/contact')}
                  className="bg-gradient-to-r from-brand-green to-brand-green-light hover:shadow-glow transition-all duration-300 hover-lift"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  Commencer ma formation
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

        {/* Formation Levels */}
        <AnimatedSection animation="slide-up" delay={200}>
          <div className="container mx-auto px-4 py-16">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-brand-green">
              Formations Adaptées à Votre Niveau
            </h2>
            <div className="grid lg:grid-cols-3 gap-8">
              {formationLevels.map((level, index) => (
                <Card key={index} className="hover:shadow-xl transition-all duration-300 hover-lift border-0 shadow-card h-full">
                  <CardHeader className="text-center pb-4">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center">
                      <level.icon className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-xl text-brand-green">
                      {level.title}
                    </CardTitle>
                    <p className="text-muted-foreground text-sm">
                      {level.description}
                    </p>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    <Badge variant="secondary" className="text-xs mb-4 w-fit">
                      <Clock className="h-3 w-3 mr-1" />
                      {level.duration}
                    </Badge>
                    <div className="flex-1">
                      <h4 className="font-semibold text-brand-green mb-3">Modules inclus :</h4>
                      <ul className="space-y-2">
                        {level.modules.map((module, idx) => (
                          <li key={idx} className="text-sm text-muted-foreground flex items-start">
                            <div className="w-1.5 h-1.5 rounded-full bg-brand-green mt-2 mr-2 flex-shrink-0"></div>
                            {module}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Portfolio Types */}
        <AnimatedSection animation="scale-in" delay={300}>
          <div className="container mx-auto px-4 py-16">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-brand-green">
              Types de Portefeuilles Disponibles
            </h2>
            <div className="grid lg:grid-cols-3 gap-8">
              {portfolioTypes.map((portfolio, index) => (
                <Card key={index} className="hover:shadow-xl transition-all duration-300 hover-lift border-0 shadow-card">
                  <CardHeader className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center">
                      <PieChart className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-xl text-brand-green">
                      {portfolio.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm font-medium">Risque :</span>
                        <Badge variant="secondary" className="text-xs">
                          {portfolio.risk}
                        </Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm font-medium">Rendement :</span>
                        <span className="text-sm font-bold text-brand-green">
                          {portfolio.expectedReturn}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-4">
                        {portfolio.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Services Details */}
        <AnimatedSection animation="fade-in" delay={400}>
          <div className="container mx-auto px-4 py-16">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-brand-green">
              Notre Accompagnement Complet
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
        <AnimatedSection animation="slide-up" delay={500}>
          <div className="container mx-auto px-4 py-16">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-brand-green">
                Les Avantages de Notre Formation
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center p-4 bg-card rounded-lg border hover:shadow-card transition-all duration-300">
                    <DollarSign className="h-5 w-5 text-brand-green mr-3 flex-shrink-0" />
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
                Commencez Votre Parcours d'Investisseur
              </h3>
              <p className="text-lg mb-6 opacity-95 max-w-2xl mx-auto">
                Rejoignez nos formations et développez votre autonomie financière avec l'accompagnement de nos experts
              </p>
              <Button 
                size="lg"
                onClick={() => navigate('/contact')}
                className="bg-white text-brand-green hover:bg-gray-100 text-lg px-8 py-6 hover-lift"
              >
                Démarrer ma formation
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

export default InvestissementBoursierDetailPage;