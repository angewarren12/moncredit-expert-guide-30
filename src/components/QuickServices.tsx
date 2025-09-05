import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, FileText, TrendingUp, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

const services = [
  {
    id: 1,
    icon: FileText,
    title: "Financement Structuré",
    description: "Analyse du modèle économique et structuration du dossier financier pour maximiser vos chances d'obtenir du crédit.",
    color: "from-blue-500 to-blue-600",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    detailPath: "/services/financement-structure"
  },
  {
    id: 2,
    icon: TrendingUp,
    title: "Investissement Boursier",
    description: "Mise en place de portefeuilles personnalisés avec accompagnement dans l'analyse et les décisions d'investissement.",
    color: "from-brand-green to-brand-green-light",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    detailPath: "/services/investissement-boursier"
  },
  {
    id: 3,
    icon: Users,
    title: "Coaching Stratégique",
    description: "Audit stratégique et développement de business model rentable avec accompagnement vision et objectifs.",
    color: "from-purple-500 to-purple-600",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    detailPath: "/services/coaching-strategique"
  }
];

const QuickServices = () => {
  const navigate = useNavigate();

  return (
    <section className="py-20 bg-gradient-to-br from-background via-secondary/10 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-brand-green/10 text-brand-green rounded-full text-sm font-medium mb-4">
            Nos Services
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground">
            Des Solutions
            <span className="text-brand-green"> Sur Mesure</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Nous vous accompagnons avec des services personnalisés pour répondre à vos besoins spécifiques d'entrepreneur.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card 
                key={service.id}
                className="group relative overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >
                {/* Background Image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center opacity-20 group-hover:opacity-30 transition-opacity duration-500"
                  style={{ backgroundImage: `url(${service.image})` }}
                />
                
                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-10 group-hover:opacity-20 transition-opacity duration-500`} />
                
                {/* Content */}
                <div className="relative z-10 p-8">
                  <div className={`w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br ${service.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold mb-4 text-center text-foreground group-hover:text-brand-green transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-muted-foreground text-center leading-relaxed mb-6">
                    {service.description}
                  </p>
                  
                  <div className="text-center">
                    <Button 
                      variant="ghost"
                      onClick={() => navigate(service.detailPath)}
                      className="group-hover:bg-brand-green group-hover:text-white transition-all duration-300"
                    >
                      En savoir plus
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="text-center">
          <Button 
            size="lg"
            onClick={() => navigate('/services')}
            className="bg-gradient-to-r from-brand-green to-brand-green-light hover:shadow-xl transition-all duration-300 text-lg px-8 py-6"
          >
            Voir tous nos services
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default QuickServices;