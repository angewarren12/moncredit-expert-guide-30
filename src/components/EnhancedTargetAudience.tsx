import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  Target, 
  TrendingUp, 
  Building2, 
  Users, 
  Lightbulb, 
  DollarSign,
  ArrowRight,
  CheckCircle,
  Star
} from 'lucide-react';
import LazyImage from './LazyImage';
import InteractiveCard from './InteractiveCard';

const EnhancedTargetAudience = () => {
  const [activeCategory, setActiveCategory] = useState(0);

  const targetCategories = [
    {
      id: 0,
      title: "Entrepreneurs Débutants",
      icon: <Lightbulb className="h-8 w-8" />,
      description: "Nouveaux entrepreneurs cherchant à structurer leur projet",
      image: "/target/entrepreneurs-debutants.jpg",
      characteristics: [
        "Idée d'entreprise validée",
        "Besoin de financement initial",
        "Manque d'expérience bancaire",
        "Recherche d'accompagnement"
      ],
      needs: [
        "Structuration du business plan",
        "Préparation des dossiers bancaires",
        "Conseils en financement",
        "Formation aux bases entrepreneuriales"
      ],
      results: [
        "Dossier bancaire professionnel",
        "Financement obtenu",
        "Confiance en soi développée",
        "Réseau professionnel établi"
      ]
    },
    {
      id: 1,
      title: "PME en Croissance",
      icon: <TrendingUp className="h-8 w-8" />,
      description: "Entreprises établies cherchant à accélérer leur développement",
      image: "/target/pme-croissance.jpg",
      characteristics: [
        "Entreprise de 2-5 ans",
        "Chiffre d'affaires croissant",
        "Besoin d'investissement",
        "Expansion prévue"
      ],
      needs: [
        "Financement de croissance",
        "Optimisation des flux",
        "Stratégie d'investissement",
        "Diversification des sources"
      ],
      results: [
        "Financement de 50K€ à 500K€",
        "Croissance accélérée",
        "Rentabilité optimisée",
        "Positionnement renforcé"
      ]
    },
    {
      id: 2,
      title: "Dirigeants Expérimentés",
      icon: <Building2 className="h-8 w-8" />,
      description: "Chefs d'entreprise expérimentés cherchant l'excellence",
      image: "/target/dirigeants-experimentes.jpg",
      characteristics: [
        "Plus de 5 ans d'expérience",
        "Entreprise mature",
        "Recherche d'optimisation",
        "Vision stratégique"
      ],
      needs: [
        "Optimisation financière",
        "Investissements stratégiques",
        "Coaching de haut niveau",
        "Innovation continue"
      ],
      results: [
        "Performance maximisée",
        "Investissements rentables",
        "Leadership renforcé",
        "Expansion réussie"
      ]
    }
  ];

  const stats = [
    { value: "150+", label: "Entrepreneurs accompagnés", icon: <Users className="h-6 w-6" /> },
    { value: "95%", label: "Taux de réussite", icon: <CheckCircle className="h-6 w-6" /> },
    { value: "2M€+", label: "Financements obtenus", icon: <DollarSign className="h-6 w-6" /> },
    { value: "4.9/5", label: "Satisfaction client", icon: <Star className="h-6 w-6" /> }
  ];

  const currentCategory = targetCategories[activeCategory];

  return (
    <section id="public-cible" className="py-16 lg:py-24 bg-gradient-to-br from-background via-brand-green/5 to-brand-green-light/10">
      <div className="container mx-auto px-4">
        {/* Header avec image de cible */}
        <div className="text-center mb-16">
          <div className="relative inline-block mb-8">
            <LazyImage
              src="/target/dartboard-target.jpg"
              alt="À qui s'adressent nos services"
              className="w-32 h-32 object-cover rounded-full mx-auto shadow-2xl"
            />
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-brand-green to-brand-green-light rounded-full flex items-center justify-center">
              <Target className="h-5 w-5 text-white" />
            </div>
          </div>
          
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            <span className="gradient-text">À QUI S'ADRESSENT</span><br />
            NOS SERVICES ?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Nous ciblons précisément vos besoins pour maximiser votre réussite entrepreneuriale
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <div className="text-2xl font-bold text-brand-green mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Navigation des catégories */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {targetCategories.map((category, index) => (
            <Button
              key={index}
              variant={activeCategory === index ? "default" : "outline"}
              onClick={() => setActiveCategory(index)}
              className={`px-6 py-3 rounded-full transition-all duration-300 ${
                activeCategory === index
                  ? 'bg-gradient-to-r from-brand-green to-brand-green-light text-white shadow-lg'
                  : 'border-brand-green text-brand-green hover:bg-brand-green hover:text-white'
              }`}
            >
              <div className="flex items-center space-x-2">
                {category.icon}
                <span className="font-medium">{category.title}</span>
              </div>
            </Button>
          ))}
        </div>

        {/* Contenu de la catégorie active */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Image et description */}
          <div className="space-y-6">
            <LazyImage
              src={currentCategory.image}
              alt={currentCategory.title}
              className="w-full h-80 object-cover rounded-2xl shadow-2xl"
            />
            <div className="text-center lg:text-left">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                {currentCategory.title}
              </h3>
              <p className="text-lg text-muted-foreground">
                {currentCategory.description}
              </p>
            </div>
          </div>

          {/* Caractéristiques et besoins */}
          <div className="space-y-8">
            {/* Caractéristiques */}
            <div>
              <h4 className="text-xl font-bold text-foreground mb-4 flex items-center">
                <Target className="h-6 w-6 text-brand-green mr-2" />
                Profil Type
              </h4>
              <ul className="space-y-3">
                {currentCategory.characteristics.map((characteristic, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-brand-green mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{characteristic}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Besoins */}
            <div>
              <h4 className="text-xl font-bold text-foreground mb-4 flex items-center">
                <Lightbulb className="h-6 w-6 text-brand-green mr-2" />
                Besoins Identifiés
              </h4>
              <ul className="space-y-3">
                {currentCategory.needs.map((need, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <ArrowRight className="h-5 w-5 text-brand-green mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{need}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Résultats */}
            <div>
              <h4 className="text-xl font-bold text-foreground mb-4 flex items-center">
                <TrendingUp className="h-6 w-6 text-brand-green mr-2" />
                Résultats Obtenus
              </h4>
              <ul className="space-y-3">
                {currentCategory.results.map((result, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <Star className="h-5 w-5 text-brand-green mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{result}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Témoignages */}
        <div className="bg-gradient-to-r from-brand-green/10 to-brand-green-light/10 rounded-2xl p-8 mb-16">
          <h3 className="text-2xl font-bold text-center mb-8 text-foreground">
            Témoignages de nos clients
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Kouassi Jean",
                company: "TechStart CI",
                category: "Entrepreneur Débutant",
                testimonial: "Grâce à Mon Conseiller Crédit, j'ai obtenu mon premier financement de 50M FCFA en 3 mois seulement. Un accompagnement exceptionnel !",
                rating: 5
              },
              {
                name: "Fatou Diallo",
                company: "Diallo & Associés",
                category: "PME en Croissance",
                testimonial: "L'équipe nous a aidés à structurer notre expansion. Résultat : +200% de croissance en 2 ans.",
                rating: 5
              },
              {
                name: "Moussa Traoré",
                company: "Groupe Traoré",
                category: "Dirigeant Expérimenté",
                testimonial: "Un coaching de haut niveau qui a transformé notre approche financière. ROI exceptionnel sur nos investissements.",
                rating: 5
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 italic">"{testimonial.testimonial}"</p>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-brand-green">{testimonial.company}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-brand-green to-brand-green-light rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Vous vous reconnaissez dans l'un de ces profils ?
            </h3>
            <p className="text-lg mb-6 opacity-95">
              Découvrez comment nous pouvons vous accompagner vers le succès
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-brand-green hover:bg-gray-100 px-8 py-3 rounded-full"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Demander un diagnostic gratuit
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-brand-green px-8 py-3 rounded-full"
                onClick={() => window.open('/diagnostic-gratuit.pdf', '_blank')}
              >
                Télécharger notre guide
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnhancedTargetAudience;
