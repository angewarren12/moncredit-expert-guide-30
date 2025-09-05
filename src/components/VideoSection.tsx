import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Play, Pause, Volume2, VolumeX, Maximize, ArrowRight, Star, Users, TrendingUp, Award } from 'lucide-react';

const VideoSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const toggleFullscreen = () => {
    if (videoRef.current) {
      if (!isFullscreen) {
        videoRef.current.requestFullscreen();
        setIsFullscreen(true);
      } else {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  const stats = [
    { icon: <Users className="h-8 w-8" />, value: "150+", label: "Entrepreneurs accompagnés" },
    { icon: <Star className="h-8 w-8" />, value: "95%", label: "Taux de réussite" },
    { icon: <TrendingUp className="h-8 w-8" />, value: "2M€+", label: "Financements obtenus" },
    { icon: <Award className="h-8 w-8" />, value: "4.9/5", label: "Satisfaction client" }
  ];

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-background via-brand-green/5 to-brand-green-light/10">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Découvrez <span className="gradient-text">Notre Approche</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Regardez comment nous transformons vos projets entrepreneuriaux en succès concrets
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Video Container */}
          <div className="relative group">
            {/* Cadre vert décoratif */}
            <div className="absolute -inset-4 bg-gradient-to-r from-brand-green to-brand-green-light rounded-3xl opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
            <div className="absolute -inset-2 bg-gradient-to-r from-brand-green to-brand-green-light rounded-2xl opacity-40 group-hover:opacity-50 transition-opacity duration-300"></div>
            
            {/* Container vidéo */}
            <div className="relative bg-black rounded-2xl overflow-hidden shadow-2xl">
              <video
                ref={videoRef}
                className="w-full h-80 lg:h-96 object-cover"
                muted={isMuted}
                loop
                playsInline
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onError={(e) => console.error('Erreur vidéo:', e)}
                poster="/video-poster.jpg"
              >
                <source src="/MONCONSEILLLERCREDIT.mp4" type="video/mp4" />
                Votre navigateur ne supporte pas la vidéo.
              </video>
              
              {/* Overlay avec bouton play */}
              {!isPlaying && (
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <Button
                    onClick={togglePlay}
                    className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm border-2 border-white hover:bg-white/30 transition-all duration-300 hover:scale-110"
                  >
                    <Play className="h-8 w-8 text-white ml-1" />
                  </Button>
                </div>
              )}

              {/* Contrôles vidéo */}
              <div className="absolute bottom-4 right-4 flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={togglePlay}
                  className="backdrop-blur-md bg-black/50 border-white/20 text-white hover:bg-white/20 w-10 h-10 rounded-full"
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={toggleMute}
                  className="backdrop-blur-md bg-black/50 border-white/20 text-white hover:bg-white/20 w-10 h-10 rounded-full"
                >
                  {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={toggleFullscreen}
                  className="backdrop-blur-md bg-black/50 border-white/20 text-white hover:bg-white/20 w-10 h-10 rounded-full"
                >
                  <Maximize className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Contenu à côté de la vidéo */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl lg:text-3xl font-bold mb-6 text-foreground">
                Notre Méthode <span className="gradient-text">Éprouvée</span>
              </h3>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Depuis plus de 5 ans, nous accompagnons les entrepreneurs dans leur développement. 
                Notre approche structurée et personnalisée garantit des résultats concrets.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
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

            {/* CTA */}
            <div className="pt-6">
              <Button
                size="lg"
                className="bg-gradient-to-r from-brand-green to-brand-green-light hover:shadow-xl transition-all duration-300 px-8 py-3 rounded-full group"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Découvrir notre accompagnement
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>

        {/* Section témoignages simplifiée */}
        <div className="mt-16">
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