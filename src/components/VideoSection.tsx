import { Star } from "lucide-react";

const VideoSection = () => {
  return (
    <section id="video-section" className="py-16 px-4 bg-secondary/30">
      <div className="container mx-auto">
        {/* Section témoignages simplifiée */}
        <div>
          <div className="text-center mb-8">
            <h3 className="text-2xl lg:text-3xl font-bold mb-4 text-brand-green">
              Ce que disent nos clients
            </h3>
            <p className="text-lg text-muted-foreground">
              Plus de 150 entrepreneurs nous font confiance
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Kouassi Jean",
                company: "TechStart CI",
                testimonial: "Grâce à Mon Conseiller Crédit, j'ai obtenu mon premier financement de 50M FCFA en 3 mois seulement. Un accompagnement exceptionnel !"
              },
              {
                name: "Fatou Diallo",
                company: "Diallo & Associés",
                testimonial: "L'équipe nous a aidés à structurer notre expansion. Résultat : +200% de croissance en 2 ans."
              },
              {
                name: "Moussa Traoré",
                company: "Groupe Traoré",
                testimonial: "Un coaching de haut niveau qui a transformé notre approche financière. ROI exceptionnel sur nos investissements."
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg border-2 border-brand-green/20 hover:shadow-xl transition-all duration-300 hover:scale-105">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.testimonial}"</p>
                <div>
                  <p className="font-semibold text-brand-green">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;