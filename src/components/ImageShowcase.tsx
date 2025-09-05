import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star, CheckCircle, Trophy } from "lucide-react";
import { useNavigate } from "react-router-dom";

const showcaseItems = [
  {
    id: 1,
    title: "Success Stories",
    subtitle: "Nos Réalisations",
    description: "Découvrez comment nous avons aidé nos clients à atteindre leurs objectifs financiers et entrepreneuriaux.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    icon: Trophy,
    stats: ["95% de réussite", "500+ clients satisfaits", "10M€ de financements obtenus"]
  },
  {
    id: 2,
    title: "Notre Approche",
    subtitle: "Méthodologie Éprouvée",
    description: "Une approche structurée et personnalisée qui garantit des résultats concrets et mesurables.",
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    icon: CheckCircle,
    stats: ["Analyse personnalisée", "Suivi continu", "Résultats garantis"]
  }
];

const testimonials = [
  {
    id: 1,
    name: "Marie Dubois",
    role: "Fondatrice, TechStart",
    content: "Grâce à MON CONSEILLER CRÉDIT, j'ai obtenu le financement nécessaire pour lancer ma startup. Leur expertise est inégalable.",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
    rating: 5
  },
  {
    id: 2,
    name: "Jean-Pierre Martin",
    role: "Directeur, InnovateCorp",
    content: "Un accompagnement professionnel et des résultats au-delà de nos attentes. Je recommande vivement leurs services.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
    rating: 5
  }
];

const ImageShowcase = () => {
  const navigate = useNavigate();

  return (
    <section className="py-20 bg-gradient-to-br from-secondary/20 via-background to-secondary/10">
      <div className="container mx-auto px-4">
        {/* Main Showcase */}
        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          {showcaseItems.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div key={item.id} className={`${index % 2 === 1 ? 'lg:order-last' : ''}`}>
                <Card className="overflow-hidden border-0 shadow-2xl group hover:shadow-3xl transition-all duration-500">
                  <div className="relative h-80 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6 text-white">
                      <div className="flex items-center mb-2">
                        <IconComponent className="h-6 w-6 text-brand-green-light mr-2" />
                        <span className="text-sm font-medium">{item.subtitle}</span>
                      </div>
                      <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                    </div>
                  </div>
                  
                  <div className="p-8">
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {item.description}
                    </p>
                    
                    <div className="space-y-3 mb-6">
                      {item.stats.map((stat, idx) => (
                        <div key={idx} className="flex items-center">
                          <CheckCircle className="h-5 w-5 text-brand-green mr-3 flex-shrink-0" />
                          <span className="text-sm font-medium">{stat}</span>
                        </div>
                      ))}
                    </div>
                    
                    <Button 
                      variant="outline"
                      onClick={() => navigate('/qui-sommes-nous')}
                      className="border-brand-green text-brand-green hover:bg-brand-green hover:text-white transition-all duration-300"
                    >
                      En savoir plus
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              </div>
            );
          })}
        </div>

        {/* Testimonials Section */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 bg-brand-green/10 text-brand-green rounded-full text-sm font-medium mb-4">
            Témoignages
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
            Ce que disent
            <span className="text-brand-green"> nos clients</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="p-8 border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, idx) => (
                  <Star key={idx} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              
              <p className="text-muted-foreground italic leading-relaxed mb-6">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button 
            size="lg"
            onClick={() => navigate('/contact')}
            className="bg-gradient-to-r from-brand-green to-brand-green-light hover:shadow-xl transition-all duration-300 text-lg px-8 py-6"
          >
            Rejoignez nos clients satisfaits
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ImageShowcase;