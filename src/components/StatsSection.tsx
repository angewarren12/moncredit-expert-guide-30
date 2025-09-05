import { Users, TrendingUp, Award, Clock } from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';

const StatsSection = () => {
  const stats = [
    {
      icon: <Users className="h-8 w-8" />,
      value: 150,
      suffix: '+',
      label: 'Clients accompagnés',
      description: 'Entrepreneurs satisfaits'
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      value: 95,
      suffix: '%',
      label: 'Taux de réussite',
      description: 'Financements obtenus'
    },
    {
      icon: <Award className="h-8 w-8" />,
      value: 5,
      suffix: '+',
      label: 'Années d\'expérience',
      description: 'Dans le conseil financier'
    },
    {
      icon: <Clock className="h-8 w-8" />,
      value: 48,
      suffix: 'h',
      label: 'Délai moyen',
      description: 'Pour obtenir un financement'
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-brand-green/5 via-background to-brand-green-light/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Nos <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-brand-green-light">
              Résultats
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Des chiffres qui parlent d'eux-mêmes et témoignent de notre expertise
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="text-center group hover:scale-105 transition-transform duration-300"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center text-white group-hover:shadow-lg group-hover:shadow-brand-green/25 transition-all duration-300">
                {stat.icon}
              </div>
              <div className="text-3xl lg:text-4xl font-bold mb-2">
                <AnimatedCounter 
                  end={stat.value} 
                  suffix={stat.suffix}
                  className="text-brand-green"
                />
              </div>
              <h3 className="text-lg font-semibold mb-1 text-foreground">
                {stat.label}
              </h3>
              <p className="text-sm text-muted-foreground">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
