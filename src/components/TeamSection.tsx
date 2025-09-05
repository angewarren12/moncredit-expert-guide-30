import { useState } from 'react';
import { Mail, Phone, Linkedin, Award, Users, Clock, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LazyImage from './LazyImage';
import InteractiveCard from './InteractiveCard';

interface TeamMember {
  id: number;
  name: string;
  position: string;
  expertise: string[];
  image: string;
  email: string;
  phone: string;
  linkedin?: string;
  experience: string;
  achievements: string[];
  description: string;
}

const TeamSection = () => {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  const teamMembers: TeamMember[] = [
    {
      id: 1,
      name: "Marie KOUAME",
      position: "Directrice Générale & Conseillère Senior",
      expertise: ["Financement Structure", "Stratégie d'Entreprise", "Relations Bancaires"],
      image: "/team/marie-kouame.jpg",
      email: "marie.kouame@conseillercredit.com",
      phone: "+225 05 02 46 80 80",
      linkedin: "marie-kouame-mcc",
      experience: "8+ années",
      achievements: ["150+ projets financés", "95% de taux de réussite", "Expert certifié"],
      description: "Experte en financement entrepreneurial avec plus de 8 ans d'expérience dans l'accompagnement des PME. Spécialisée dans la structuration de dossiers de financement et l'optimisation des relations bancaires."
    },
    {
      id: 2,
      name: "Jean-Baptiste TRAORE",
      position: "Conseiller en Investissement Boursier",
      expertise: ["Marchés Financiers", "Gestion de Portefeuille", "Analyse Technique"],
      image: "/team/jean-baptiste-traore.jpg",
      email: "jb.traore@conseillercredit.com",
      phone: "+225 27 36 85 75 87",
      linkedin: "jean-baptiste-traore",
      experience: "6+ années",
      achievements: ["Portefeuille 2M€+", "Rendement +15% annuel", "Formation certifiée"],
      description: "Spécialiste des marchés financiers avec une expertise reconnue dans la gestion de portefeuilles d'investissement. Accompagne les entrepreneurs dans la diversification de leurs actifs."
    },
    {
      id: 3,
      name: "Fatou DIABATE",
      position: "Coach Stratégique & Formatrice",
      expertise: ["Coaching Entrepreneurial", "Formation", "Développement Personnel"],
      image: "/team/fatou-diabate.jpg",
      email: "fatou.diabate@conseillercredit.com",
      phone: "+225 05 02 46 80 80",
      linkedin: "fatou-diabate-coach",
      experience: "5+ années",
      achievements: ["200+ entrepreneurs coachés", "Formations certifiantes", "Mentor reconnue"],
      description: "Coach certifiée spécialisée dans l'accompagnement stratégique des entrepreneurs. Expert en développement de leadership et en structuration d'équipes performantes."
    }
  ];

  const stats = [
    { icon: <Users className="h-6 w-6" />, value: "15+", label: "Experts certifiés" },
    { icon: <Award className="h-6 w-6" />, value: "500+", label: "Projets réussis" },
    { icon: <Clock className="h-6 w-6" />, value: "10+", label: "Années d'expérience" },
    { icon: <Star className="h-6 w-6" />, value: "98%", label: "Satisfaction client" }
  ];

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-brand-green/5 via-background to-brand-green-light/5">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Notre <span className="gradient-text">Équipe</span> d'Experts
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Des professionnels certifiés et expérimentés dédiés à votre réussite entrepreneuriale
          </p>
          
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center text-white">
                  {stat.icon}
                </div>
                <div className="text-2xl font-bold text-brand-green mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {teamMembers.map((member) => (
            <InteractiveCard
              key={member.id}
              title={member.name}
              description={member.position}
              image={member.image}
              onClick={() => setSelectedMember(member)}
              variant="gradient"
              className="group cursor-pointer"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  {member.expertise.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-brand-green/10 text-brand-green text-xs rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="text-sm text-muted-foreground">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="h-4 w-4" />
                    <span>{member.experience} d'expérience</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4" />
                    <span>{member.achievements[0]}</span>
                  </div>
                </div>
              </div>
            </InteractiveCard>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-brand-green to-brand-green-light rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Prêt à travailler avec nos experts ?
            </h3>
            <p className="text-lg mb-6 opacity-95">
              Découvrez comment notre équipe peut vous accompagner vers le succès
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-brand-green hover:bg-gray-100 px-8 py-3 rounded-full"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Rencontrer l'équipe
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-brand-green px-8 py-3 rounded-full"
                onClick={() => window.open('/team-brochure.pdf', '_blank')}
              >
                Télécharger notre brochure
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Member Detail Modal */}
      {selectedMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-background rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <LazyImage
                    src={selectedMember.image}
                    alt={selectedMember.name}
                    className="w-20 h-20 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="text-2xl font-bold text-foreground">{selectedMember.name}</h3>
                    <p className="text-brand-green font-medium">{selectedMember.position}</p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedMember(null)}
                >
                  ✕
                </Button>
              </div>

              {/* Content */}
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-2">Description</h4>
                  <p className="text-muted-foreground">{selectedMember.description}</p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Expertise</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedMember.expertise.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-brand-green/10 text-brand-green text-sm rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Réalisations</h4>
                  <ul className="space-y-1">
                    {selectedMember.achievements.map((achievement, index) => (
                      <li key={index} className="flex items-center gap-2 text-muted-foreground">
                        <Award className="h-4 w-4 text-brand-green" />
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Contact</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-brand-green" />
                      <a href={`mailto:${selectedMember.email}`} className="text-brand-green hover:underline">
                        {selectedMember.email}
                      </a>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-brand-green" />
                      <a href={`tel:${selectedMember.phone}`} className="text-brand-green hover:underline">
                        {selectedMember.phone}
                      </a>
                    </div>
                    {selectedMember.linkedin && (
                      <div className="flex items-center gap-2">
                        <Linkedin className="h-4 w-4 text-brand-green" />
                        <a 
                          href={`https://linkedin.com/in/${selectedMember.linkedin}`} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-brand-green hover:underline"
                        >
                          LinkedIn
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4 mt-8">
                <Button
                  className="flex-1 bg-gradient-to-r from-brand-green to-brand-green-light"
                  onClick={() => {
                    setSelectedMember(null);
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Contacter {selectedMember.name.split(' ')[0]}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setSelectedMember(null)}
                >
                  Fermer
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default TeamSection;
