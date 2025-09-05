import { useState } from 'react';
import { cn } from '@/lib/utils';
import { ArrowRight, ExternalLink } from 'lucide-react';

interface InteractiveCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  image?: string;
  href?: string;
  onClick?: () => void;
  variant?: 'default' | 'gradient' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  children?: React.ReactNode;
}

const InteractiveCard = ({
  title,
  description,
  icon,
  image,
  href,
  onClick,
  variant = 'default',
  size = 'md',
  className,
  children
}: InteractiveCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  const sizeClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8'
  };

  const variantClasses = {
    default: 'bg-card border border-border hover:border-brand-green/50',
    gradient: 'bg-gradient-to-br from-brand-green/5 to-brand-green-light/5 border border-brand-green/20 hover:border-brand-green/40',
    outline: 'bg-transparent border-2 border-brand-green/30 hover:border-brand-green hover:bg-brand-green/5'
  };

  const CardContent = () => (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl transition-all duration-300 cursor-pointer group',
        sizeClasses[size],
        variantClasses[variant],
        'hover:shadow-xl hover:shadow-brand-green/10 hover:-translate-y-1',
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      {/* Background Image */}
      {image && (
        <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Content */}
      <div className="relative z-10">
        {/* Icon */}
        {icon && (
          <div className="mb-4">
            <div className={cn(
              'w-12 h-12 rounded-xl bg-gradient-to-r from-brand-green to-brand-green-light flex items-center justify-center text-white transition-transform duration-300',
              isHovered && 'scale-110'
            )}>
              {icon}
            </div>
          </div>
        )}

        {/* Title */}
        <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-brand-green transition-colors duration-300">
          {title}
        </h3>

        {/* Description */}
        <p className="text-muted-foreground mb-4 leading-relaxed">
          {description}
        </p>

        {/* Children */}
        {children}

        {/* Action Indicator */}
        <div className="flex items-center justify-between">
          <div className="flex items-center text-brand-green font-medium group-hover:translate-x-1 transition-transform duration-300">
            En savoir plus
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
          </div>
          {href && (
            <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-brand-green transition-colors duration-300" />
          )}
        </div>
      </div>

      {/* Hover Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-green/5 to-brand-green-light/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="block">
        <CardContent />
      </a>
    );
  }

  return <CardContent />;
};

export default InteractiveCard;
