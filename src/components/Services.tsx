import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Building2, 
  TrendingUp, 
  Target, 
  CheckCircle, 
  FileText, 
  PieChart,
  Users,
  ArrowRight
} from "lucide-react";

const Services = () => {
  const scrollToContact = () => {
    const section = document.getElementById('contact');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const services = [
    {
      icon: Building2,
      title: "Financement Structuré",
      description: "Obtenez un financement bancaire adapté à votre projet.",
      services: [
        "Analyse de votre modèle économique",
        "Structuration de votre dossier financier",
        "Business plan, plan de trésorerie, prévisionnel",
        "Coaching pour maîtriser votre pitch face aux banquiers"
      ],
      benefits: [
        "Dossiers crédibles et solides",
        "Gain de temps considérable",
        "Meilleures chances d'obtention de crédit"
      ],
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: TrendingUp,
      title: "Investissement Boursier",
      description: "Rentabilisez votre épargne et générez des revenus passifs.",
      services: [
        "Formation à l'investissement boursier (niveau débutant à avancé)",
        "Mise en place de portefeuilles personnalisés",
        "Accompagnement à l'analyse des marchés et à la prise de décision"
      ],
      benefits: [
        "Autonomie financière",
        "Valorisation du capital",
        "Diversification de vos revenus"
      ],
      color: "from-green-500 to-green-600"
    },
    {
      icon: Target,
      title: "Coaching Stratégique & Business",
      description: "Créez une entreprise solide et compétitive.",
      services: [
        "Audit stratégique complet",
        "Développement de business model rentable",
        "Accompagnement sur la vision, les objectifs et le positionnement marché"
      ],
      benefits: [
        "Vision claire de votre entreprise",
        "Prise de décisions efficaces",
        "Croissance maîtrisée et durable"
      ],
      color: "from-purple-500 to-purple-600"
    }
  ];

  return (
    <section id="services" className="py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-brand-green">
            Nos Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Découvrez nos trois domaines d'expertise pour transformer votre projet 
            en succès durable et rentable.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <Card key={index} className="hover:shadow-xl transition-all duration-300 border-0 shadow-lg relative overflow-hidden">
              {/* Gradient header */}
              <div className={`h-2 bg-gradient-to-r ${service.color}`}></div>
              
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center">
                  <service.icon className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl text-brand-green mb-2">
                  {service.title}
                </CardTitle>
                <p className="text-muted-foreground text-sm">
                  {service.description}
                </p>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Services */}
                <div>
                  <h4 className="font-semibold text-brand-green mb-3 flex items-center">
                    <FileText className="h-4 w-4 mr-2" />
                    Nos Services
                  </h4>
                  <ul className="space-y-2">
                    {service.services.map((item, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex items-start">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-green mt-2 mr-2 flex-shrink-0"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Benefits */}
                <div>
                  <h4 className="font-semibold text-brand-green mb-3 flex items-center">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Bénéfices
                  </h4>
                  <div className="space-y-2">
                    {service.benefits.map((benefit, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs mr-1 mb-1">
                        {benefit}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button 
                  onClick={scrollToContact}
                  className="w-full bg-gradient-to-r from-brand-green to-brand-green-light hover:shadow-lg transition-all duration-300"
                >
                  En savoir plus
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-brand-green to-brand-green-light rounded-2xl p-8 text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Prêt à développer votre projet ?
          </h3>
          <p className="text-lg mb-6 opacity-95 max-w-2xl mx-auto">
            Nos experts vous accompagnent dans la structuration et le financement 
            de vos projets entrepreneuriaux.
          </p>
          <Button 
            size="lg"
            onClick={scrollToContact}
            className="bg-white text-brand-green hover:bg-gray-100 text-lg px-8 py-6"
          >
            Commencer maintenant
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;