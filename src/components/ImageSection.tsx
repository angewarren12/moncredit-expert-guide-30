import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Eye, Heart, Zap } from "lucide-react";

const features = [
  {
    id: 1,
    icon: Eye,
    title: "Vision Claire",
    description: "Nous vous aidons à définir une vision claire et des objectifs précis pour votre entreprise.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    icon: Heart,
    title: "Accompagnement Personnalisé",
    description: "Chaque entrepreneur est unique. Nous adaptons nos services à vos besoins spécifiques.",
    image: "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    icon: Zap,
    title: "Résultats Rapides",
    description: "Notre méthodologie éprouvée vous permet d'obtenir des résultats concrets rapidement.",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  }
];

const ImageSection = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-background to-secondary/20">
      <div className="container mx-auto px-4">
        {/* Hero Image */}
        <div className="relative mb-20 rounded-3xl overflow-hidden shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
            alt="Notre équipe au travail"
            className="w-full h-96 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-green/80 to-brand-green-dark/60 flex items-center justify-center">
            <div className="text-center text-white max-w-2xl px-6">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                L'Excellence à Votre Service
              </h2>
              <p className="text-xl opacity-90 leading-relaxed">
                Une équipe d'experts dédiée à la réussite de vos projets entrepreneuriaux.
              </p>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card 
                key={feature.id}
                className={`group relative overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 ${
                  index % 2 === 1 ? 'md:mt-8' : ''
                }`}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="w-12 h-12 rounded-full bg-brand-green flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                  </div>
                </div>
                
                <div className="p-6">
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-brand-green to-brand-green-light rounded-2xl p-12 text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Prêt à Transformer Votre Entreprise ?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto leading-relaxed">
            Contactez-nous dès aujourd'hui pour découvrir comment nous pouvons vous aider à atteindre vos objectifs.
          </p>
          <Button 
            size="lg"
            variant="secondary"
            className="bg-white text-brand-green hover:bg-gray-100 text-lg px-8 py-6"
          >
            Planifier un rendez-vous
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ImageSection;