import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Target, Eye, Heart, ArrowRight, Play, Pause, Volume2, VolumeX, Maximize } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useRef } from "react";
import AnimatedSection from "./AnimatedSection";

const About = () => {
  const navigate = useNavigate();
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

  return (
    <section id="qui-sommes-nous" className="py-16 px-4 bg-secondary/30">
      <div className="container mx-auto">
        <AnimatedSection animation="fade-in">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-brand-green">
              Qui sommes-nous ?
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
              <strong className="text-brand-green">MON CONSEILLER CRÉDIT</strong> est un cabinet de conseil dédié à 
              l'accompagnement des entrepreneurs. Nous sommes spécialisés dans la transformation 
              des projets en réussites durables.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Mission */}
          <AnimatedSection animation="slide-up" delay={100}>
            <Card className="hover:shadow-xl transition-all duration-300 border-0 shadow-md hover-lift hover-glow">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center animate-float">
                  <Target className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-brand-green">Notre Mission</h3>
                <p className="text-muted-foreground">
                  Rendre nos clients <strong>bancables</strong>, <strong>rentables</strong> et <strong>stratégiques</strong>, 
                  en leur apportant les outils et services nécessaires à chaque étape de leur développement.
                </p>
              </CardContent>
            </Card>
          </AnimatedSection>

          {/* Vision */}
          <AnimatedSection animation="slide-up" delay={200}>
            <Card className="hover:shadow-xl transition-all duration-300 border-0 shadow-md hover-lift hover-glow">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center animate-float">
                  <Eye className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-brand-green">Notre Vision</h3>
                <p className="text-muted-foreground">
                  Être le partenaire de référence des entrepreneurs qui souhaitent structurer 
                  leur croissance et accéder aux financements nécessaires à leur développement.
                </p>
              </CardContent>
            </Card>
          </AnimatedSection>

          {/* Valeurs */}
          <AnimatedSection animation="slide-up" delay={300}>
            <Card className="hover:shadow-xl transition-all duration-300 border-0 shadow-md hover-lift hover-glow">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center animate-float">
                  <Heart className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-brand-green">Nos Valeurs</h3>
                <p className="text-muted-foreground">
                  <strong>Professionnalisme</strong>, <strong>crédibilité</strong> et <strong>proximité</strong>. 
                  Nous nous engageons à vous accompagner avec expertise et bienveillance.
                </p>
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>

        {/* Section Vidéo */}
        <AnimatedSection animation="fade-in" delay={300}>
          <div className="mb-16">
            <div className="text-center mb-8">
              <h3 className="text-2xl lg:text-3xl font-bold mb-4 text-brand-green">
                Découvrez Notre Approche
              </h3>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Regardez comment nous transformons vos projets entrepreneuriaux en succès concrets
              </p>
            </div>
            
            <div className="relative group max-w-4xl mx-auto">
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
          </div>
        </AnimatedSection>

        {/* Engagement */}
        <AnimatedSection animation="scale-in" delay={400}>
          <div className="bg-white rounded-2xl p-8 shadow-elegant hover:shadow-glow transition-all duration-300">
            <h3 className="text-2xl font-bold text-center mb-6 text-brand-green">
              Notre Engagement
            </h3>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                  Nous croyons que chaque entrepreneur mérite d'accéder aux meilleures opportunités 
                  de financement et de développement. C'est pourquoi nous mettons notre expertise 
                  au service de votre réussite.
                </p>
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                  Notre approche personnalisée vous garantit un accompagnement sur-mesure, 
                  adapté à vos besoins spécifiques et à votre secteur d'activité.
                </p>
                <Button 
                  onClick={() => navigate('/contact')}
                  className="bg-gradient-to-r from-brand-green to-brand-green-light hover:shadow-lg transition-all duration-300"
                >
                  Découvrir notre approche
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
              <div className="text-center">
                <div className="inline-block p-8 rounded-full bg-gradient-to-r from-brand-green to-brand-green-light animate-pulse-glow">
                  <div className="text-white">
                    <div className="text-3xl font-bold mb-2">100%</div>
                    <div className="text-lg">Dédiés à votre succès</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default About;