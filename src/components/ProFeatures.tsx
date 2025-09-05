import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  Shield, 
  Zap, 
  Lock, 
  BarChart3, 
  Users, 
  Clock, 
  CheckCircle,
  ArrowRight,
  Star,
  Award,
  TrendingUp,
  Smartphone,
  Globe,
  Headphones
} from 'lucide-react';
import InteractiveCard from './InteractiveCard';

const ProFeatures = () => {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      id: 0,
      title: "Sécurité & Confidentialité",
      icon: <Shield className="h-8 w-8" />,
      description: "Protection maximale de vos données avec chiffrement de niveau bancaire",
      details: [
        "Chiffrement SSL 256-bit",
        "Conformité RGPD",
        "Sauvegarde sécurisée",
        "Accès contrôlé"
      ],
      color: "from-blue-500 to-blue-600"
    },
    {
      id: 1,
      title: "Performance Ultra-Rapide",
      icon: <Zap className="h-8 w-8" />,
      description: "Interface optimisée pour une expérience utilisateur exceptionnelle",
      details: [
        "Chargement < 2 secondes",
        "Interface responsive",
        "Cache intelligent",
        "Optimisation mobile"
      ],
      color: "from-yellow-500 to-orange-500"
    },
    {
      id: 2,
      title: "Accès Multi-Plateforme",
      icon: <Globe className="h-8 w-8" />,
      description: "Accédez à vos services depuis n'importe quel appareil, n'importe où",
      details: [
        "Application mobile",
        "Interface web",
        "Synchronisation cloud",
        "Mode hors-ligne"
      ],
      color: "from-green-500 to-emerald-500"
    },
    {
      id: 3,
      title: "Support 24/7",
      icon: <Headphones className="h-8 w-8" />,
      description: "Assistance technique et conseils disponibles en permanence",
      details: [
        "Chat en direct",
        "Support téléphonique",
        "Base de connaissances",
        "Formation personnalisée"
      ],
      color: "from-purple-500 to-pink-500"
    }
  ];

  const proStats = [
    { icon: <Users className="h-6 w-6" />, value: "500+", label: "Clients actifs" },
    { icon: <Clock className="h-6 w-6" />, value: "99.9%", label: "Disponibilité" },
    { icon: <TrendingUp className="h-6 w-6" />, value: "150%", label: "ROI moyen" },
    { icon: <Award className="h-6 w-6" />, value: "5★", label: "Satisfaction" }
  ];

  const currentFeature = features[activeFeature];

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-background via-brand-green/5 to-brand-green-light/10">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Fonctionnalités <span className="gradient-text">Professionnelles</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Des outils avancés conçus pour maximiser votre efficacité et votre réussite entrepreneuriale
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {proStats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <div className="text-2xl font-bold text-brand-green mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Features Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {features.map((feature, index) => (
            <Button
              key={index}
              variant={activeFeature === index ? "default" : "outline"}
              onClick={() => setActiveFeature(index)}
              className={`px-6 py-3 rounded-full transition-all duration-300 ${
                activeFeature === index
                  ? 'bg-gradient-to-r from-brand-green to-brand-green-light text-white shadow-lg'
                  : 'border-brand-green text-brand-green hover:bg-brand-green hover:text-white'
              }`}
            >
              <div className="flex items-center space-x-2">
                {feature.icon}
                <span className="font-medium">{feature.title}</span>
              </div>
            </Button>
          ))}
        </div>

        {/* Feature Details */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Feature Info */}
          <div className="space-y-6">
            <div className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${currentFeature.color} flex items-center justify-center text-white mb-6`}>
              {currentFeature.icon}
            </div>
            
            <h3 className="text-3xl font-bold text-foreground mb-4">
              {currentFeature.title}
            </h3>
            
            <p className="text-lg text-muted-foreground mb-6">
              {currentFeature.description}
            </p>

            <ul className="space-y-3">
              {currentFeature.details.map((detail, index) => (
                <li key={index} className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-brand-green flex-shrink-0" />
                  <span className="text-muted-foreground">{detail}</span>
                </li>
              ))}
            </ul>

            <Button
              size="lg"
              className="bg-gradient-to-r from-brand-green to-brand-green-light hover:shadow-xl transition-all duration-300 px-8 py-3 rounded-full"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Découvrir cette fonctionnalité
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          {/* Feature Visual */}
          <div className="relative">
            <div className={`bg-gradient-to-br ${currentFeature.color} rounded-2xl p-8 text-white`}>
              <div className="text-center">
                <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-white/20 flex items-center justify-center">
                  {currentFeature.icon}
                </div>
                <h4 className="text-2xl font-bold mb-4">{currentFeature.title}</h4>
                <p className="text-white/90 mb-6">{currentFeature.description}</p>
                
                <div className="grid grid-cols-2 gap-4">
                  {currentFeature.details.map((detail, index) => (
                    <div key={index} className="bg-white/10 rounded-lg p-3 text-center">
                      <CheckCircle className="h-6 w-6 text-white mx-auto mb-2" />
                      <p className="text-sm">{detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Pro Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <InteractiveCard
            title="Tableau de Bord Avancé"
            description="Visualisez vos performances en temps réel avec des métriques personnalisées"
            icon={<BarChart3 className="h-8 w-8" />}
            variant="gradient"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Progression mensuelle</span>
                <span className="text-sm font-semibold text-brand-green">+25%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-gradient-to-r from-brand-green to-brand-green-light h-2 rounded-full w-3/4"></div>
              </div>
            </div>
          </InteractiveCard>

          <InteractiveCard
            title="Notifications Intelligentes"
            description="Recevez des alertes personnalisées pour optimiser vos décisions"
            icon={<Smartphone className="h-8 w-8" />}
            variant="outline"
          >
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-muted-foreground">Nouvelle opportunité détectée</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span className="text-sm text-muted-foreground">Rapport mensuel disponible</span>
              </div>
            </div>
          </InteractiveCard>

          <InteractiveCard
            title="Intégration API"
            description="Connectez vos outils existants pour une gestion unifiée"
            icon={<Globe className="h-8 w-8" />}
            variant="gradient"
          >
            <div className="flex flex-wrap gap-2">
              {['Excel', 'QuickBooks', 'Salesforce', 'HubSpot'].map((tool, index) => (
                <span key={index} className="px-3 py-1 bg-brand-green/10 text-brand-green text-xs rounded-full">
                  {tool}
                </span>
              ))}
            </div>
          </InteractiveCard>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-brand-green to-brand-green-light rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Prêt à passer au niveau supérieur ?
            </h3>
            <p className="text-lg mb-6 opacity-95">
              Découvrez toutes nos fonctionnalités professionnelles et transformez votre entreprise
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-brand-green hover:bg-gray-100 px-8 py-3 rounded-full"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Demander une démonstration
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-brand-green px-8 py-3 rounded-full"
                onClick={() => window.open('/pro-features-brochure.pdf', '_blank')}
              >
                Télécharger le guide complet
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProFeatures;
