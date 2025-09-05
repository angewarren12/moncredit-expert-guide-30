import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Send,
  Facebook,
  Instagram,
  Linkedin
} from "lucide-react";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    telephone: '',
    objet: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate form submission
    toast({
      title: "Message envoyé !",
      description: "Nous vous recontacterons dans les plus brefs délais.",
    });

    // Reset form
    setFormData({
      nom: '',
      email: '',
      telephone: '',
      objet: '',
      message: ''
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" className="py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-brand-green">
            Contactez-Nous
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Prêt à transformer votre projet ? Contactez-nous pour un premier échange gratuit 
            et découvrez comment nous pouvons vous accompagner.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="shadow-lg border-0">
            <CardHeader>
              <CardTitle className="text-2xl text-brand-green">
                Envoyez-nous un message
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="nom">Nom complet *</Label>
                    <Input
                      id="nom"
                      name="nom"
                      value={formData.nom}
                      onChange={handleChange}
                      required
                      className="mt-1"
                      placeholder="Votre nom"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="mt-1"
                      placeholder="votre@email.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="telephone">Téléphone</Label>
                    <Input
                      id="telephone"
                      name="telephone"
                      value={formData.telephone}
                      onChange={handleChange}
                      className="mt-1"
                      placeholder="+225 XX XX XX XX XX"
                    />
                  </div>
                  <div>
                    <Label htmlFor="objet">Objet *</Label>
                    <Input
                      id="objet"
                      name="objet"
                      value={formData.objet}
                      onChange={handleChange}
                      required
                      className="mt-1"
                      placeholder="Demande d'accompagnement"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="mt-1 min-h-[120px]"
                    placeholder="Décrivez-nous votre projet et vos besoins..."
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-brand-green to-brand-green-light hover:shadow-lg transition-all duration-300"
                  size="lg"
                >
                  <Send className="mr-2 h-5 w-5" />
                  Envoyer le message
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <div className="space-y-6">
            {/* Contact Details */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-2xl text-brand-green">
                  Nos coordonnées
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-brand-green">Téléphone</p>
                    <p className="text-muted-foreground">+225 05 02 46 80 80</p>
                    <p className="text-muted-foreground">27 36 85 75 87</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-brand-green">Email</p>
                    <a 
                      href="mailto:info@conseillercredit.com" 
                      className="text-muted-foreground hover:text-brand-green transition-colors"
                    >
                      info@conseillercredit.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-brand-green">Localisation</p>
                    <p className="text-muted-foreground">Abidjan, Côte d'Ivoire</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Social Media */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-2xl text-brand-green">
                  Suivez-nous
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex space-x-4">
                  <a
                    href="#"
                    className="w-12 h-12 rounded-full bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center hover:shadow-lg transition-all duration-300"
                    aria-label="Facebook"
                  >
                    <Facebook className="h-6 w-6 text-white" />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 rounded-full bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center hover:shadow-lg transition-all duration-300"
                    aria-label="Instagram"
                  >
                    <Instagram className="h-6 w-6 text-white" />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 rounded-full bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center hover:shadow-lg transition-all duration-300"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="h-6 w-6 text-white" />
                  </a>
                </div>
                <p className="text-sm text-muted-foreground mt-4">
                  Retrouvez-nous sur les réseaux sociaux : <strong>@monconsellercredit</strong>
                </p>
              </CardContent>
            </Card>

            {/* Call to Action */}
            <div className="bg-gradient-to-r from-brand-green to-brand-green-light rounded-2xl p-6 text-white">
              <h3 className="text-xl font-bold mb-2">
                Consultation gratuite
              </h3>
              <p className="text-sm opacity-95 mb-4">
                Bénéficiez d'un premier échange gratuit de 30 minutes pour analyser votre projet.
              </p>
              <Button 
                variant="secondary"
                className="bg-white text-brand-green hover:bg-gray-100"
              >
                Réserver un créneau
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;