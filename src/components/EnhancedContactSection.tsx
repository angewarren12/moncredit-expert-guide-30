import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle, 
  MessageCircle,
  Calendar,
  Download,
  Facebook,
  Instagram,
  Linkedin,
  Globe
} from 'lucide-react';
import LazyImage from './LazyImage';
import { validateContactForm } from '@/lib/security';

const EnhancedContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const validation = validateContactForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        message: ''
      });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: <Phone className="h-6 w-6" />,
      label: "Téléphone/WhatsApp",
      value: "(+225) 05 02 46 80 80",
      href: "tel:+2250502468080",
      color: "text-green-500"
    },
    {
      icon: <Phone className="h-6 w-6" />,
      label: "Téléphone",
      value: "27 36 85 75 87",
      href: "tel:+2252736857587",
      color: "text-green-500"
    },
    {
      icon: <Mail className="h-6 w-6" />,
      label: "Email",
      value: "INFO@CONSEILLERCREDIT.COM",
      href: "mailto:info@conseillercredit.com",
      color: "text-green-500"
    },
    {
      icon: <Globe className="h-6 w-6" />,
      label: "Site Web",
      value: "WWW.MONCONSEILLERCREDIT.COM",
      href: "https://www.monconseillercredit.com",
      color: "text-green-500"
    }
  ];

  const socialLinks = [
    { icon: <Facebook className="h-5 w-5" />, href: "#", label: "Facebook" },
    { icon: <Instagram className="h-5 w-5" />, href: "#", label: "Instagram" },
    { icon: <Linkedin className="h-5 w-5" />, href: "#", label: "LinkedIn" }
  ];

  const services = [
    "Financement Structure",
    "Investissement Boursier", 
    "Coaching Stratégique",
    "Consultation Générale"
  ];

  return (
    <section id="contact" className="py-12 lg:py-16 bg-gradient-to-br from-brand-green to-brand-green-light text-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-white">
            <span className="bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
              CONTACTEZ-NOUS
            </span>
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Notre équipe d'experts est à votre disposition pour vous accompagner dans votre réussite entrepreneuriale
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info - Style de vos captures */}
          <div className="space-y-8">
            {/* Image de la conseillère */}
            <div className="relative">
              <LazyImage
                src="/team/contact-advisor.jpg"
                alt="Conseillère Mon Conseiller Crédit"
                className="w-full h-80 object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-2xl" />
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-xl font-bold mb-2">Notre Conseillère</h3>
                <p className="text-sm opacity-90">Prête à vous accompagner</p>
              </div>
            </div>

            {/* Informations de contact */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-center space-x-4">
                    <div className={`${info.color} flex-shrink-0`}>
                      {info.icon}
                    </div>
                    <div>
                      <p className="text-sm text-white/70 mb-1">{info.label}</p>
                      <a
                        href={info.href}
                        className="text-white hover:text-white/80 transition-colors font-medium"
                      >
                        {info.value}
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {/* Réseaux sociaux */}
              <div className="mt-8 pt-6 border-t border-gray-700">
                <p className="text-sm text-gray-400 mb-4">Suivez-nous</p>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      className="w-10 h-10 bg-green-500 hover:bg-green-400 rounded-full flex items-center justify-center text-white transition-colors"
                      aria-label={social.label}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-2">@MONCONSEILLERCREDIT</p>
              </div>
            </div>
          </div>

          {/* Formulaire de contact */}
          <div className="bg-white rounded-2xl p-8 shadow-2xl">
            {isSubmitted ? (
              <div className="text-center py-12">
                <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Message envoyé !</h3>
                <p className="text-gray-600 mb-6">
                  Merci pour votre message. Notre équipe vous contactera dans les plus brefs délais.
                </p>
                <Button
                  onClick={() => setIsSubmitted(false)}
                  className="bg-gradient-to-r from-brand-green to-brand-green-light"
                >
                  Envoyer un autre message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">
                    Envoyez-nous un message
                  </h3>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nom complet *
                    </label>
                    <Input
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`${errors.name ? 'border-red-500' : ''}`}
                      placeholder="Votre nom complet"
                    />
                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <Input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`${errors.email ? 'border-red-500' : ''}`}
                      placeholder="votre@email.com"
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Téléphone
                    </label>
                    <Input
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`${errors.phone ? 'border-red-500' : ''}`}
                      placeholder="+225 XX XX XX XX XX"
                    />
                    {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Entreprise
                    </label>
                    <Input
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      placeholder="Nom de votre entreprise"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Service d'intérêt
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-green focus:border-transparent"
                  >
                    <option value="">Sélectionnez un service</option>
                    {services.map((service, index) => (
                      <option key={index} value={service}>{service}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`min-h-[120px] ${errors.message ? 'border-red-500' : ''}`}
                    placeholder="Décrivez votre projet ou vos besoins..."
                  />
                  {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 bg-gradient-to-r from-brand-green to-brand-green-light hover:shadow-xl transition-all duration-300"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        Envoyer le message
                      </>
                    )}
                  </Button>
                  
                  <Button
                    type="button"
                    variant="outline"
                    className="border-brand-green text-brand-green hover:bg-brand-green hover:text-white"
                    onClick={() => window.open('tel:+2250502468080')}
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    Appeler maintenant
                  </Button>
                </div>

                <div className="text-center">
                  <p className="text-sm text-gray-600">
                    Ou contactez-nous directement par WhatsApp
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    className="mt-2 border-green-500 text-green-500 hover:bg-green-500 hover:text-white"
                    onClick={() => window.open('https://wa.me/2250502468080', '_blank')}
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    WhatsApp
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Informations supplémentaires */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center">
              <Clock className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Horaires d'ouverture</h3>
            <p className="text-gray-300">
              Lundi - Vendredi<br />
              8h00 - 18h00
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center">
              <MapPin className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Localisation</h3>
            <p className="text-gray-300">
              Abidjan, Côte d'Ivoire<br />
              Consultation sur rendez-vous
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center">
              <Calendar className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Réponse rapide</h3>
            <p className="text-gray-300">
              Réponse sous 24h<br />
              Consultation gratuite
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnhancedContactSection;
