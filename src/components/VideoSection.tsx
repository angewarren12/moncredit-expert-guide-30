import { Button } from "@/components/ui/button";
import { Play, Award, Users, TrendingUp } from "lucide-react";
import { useState } from "react";

const VideoSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayClick = () => {
    setIsPlaying(true);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-background to-secondary/20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Video Side */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
              {!isPlaying ? (
                <div className="relative">
                  <img
                    src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                    alt="Présentation vidéo"
                    className="w-full h-80 object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <Button
                      size="lg"
                      onClick={handlePlayClick}
                      className="w-20 h-20 rounded-full bg-white hover:bg-white/90 text-brand-green hover:scale-110 transition-all duration-300 shadow-xl"
                    >
                      <Play className="h-8 w-8 ml-1" />
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="w-full h-80 bg-black flex items-center justify-center">
                  <iframe
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                    title="Présentation MON CONSEILLER CRÉDIT"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              )}
            </div>
            
            {/* Floating Stats */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-xl border">
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-brand-green">500+</div>
                  <div className="text-sm text-muted-foreground">Clients</div>
                </div>
                <div className="w-px h-12 bg-border"></div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-brand-green">95%</div>
                  <div className="text-sm text-muted-foreground">Succès</div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div>
            <div className="mb-6">
              <span className="inline-block px-4 py-2 bg-brand-green/10 text-brand-green rounded-full text-sm font-medium mb-4">
                Notre Expertise
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
                Découvrez comment nous transformons vos 
                <span className="text-brand-green"> projets en succès</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Avec plus de 10 ans d'expérience dans l'accompagnement entrepreneurial, 
                notre équipe vous guide vers l'excellence financière et stratégique.
              </p>
            </div>

            {/* Features */}
            <div className="space-y-6 mb-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-full bg-brand-green/10 flex items-center justify-center flex-shrink-0">
                  <Award className="h-6 w-6 text-brand-green" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Expertise Reconnue</h3>
                  <p className="text-muted-foreground">
                    Une équipe certifiée avec une approche personnalisée pour chaque client.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-full bg-brand-green/10 flex items-center justify-center flex-shrink-0">
                  <Users className="h-6 w-6 text-brand-green" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Accompagnement Complet</h3>
                  <p className="text-muted-foreground">
                    De l'analyse initiale à la réalisation, nous sommes à vos côtés à chaque étape.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-full bg-brand-green/10 flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="h-6 w-6 text-brand-green" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Résultats Mesurables</h3>
                  <p className="text-muted-foreground">
                    Des objectifs clairs et des résultats concrets pour votre entreprise.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-brand-green to-brand-green-light hover:shadow-lg transition-all duration-300"
              >
                Planifier un rendez-vous
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-brand-green text-brand-green hover:bg-brand-green hover:text-white"
              >
                Télécharger notre brochure
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;