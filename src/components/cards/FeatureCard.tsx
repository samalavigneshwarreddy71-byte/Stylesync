import { LucideIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  path: string;
  gradient?: boolean;
}

export function FeatureCard({ icon: Icon, title, description, path, gradient }: FeatureCardProps) {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(path)}
      className={`feature-card text-left w-full ${gradient ? 'gradient-primary text-primary-foreground' : ''}`}
    >
      <div
        className={`card-icon mb-3 ${gradient ? 'bg-primary-foreground/20' : ''}`}
      >
        <Icon className={`w-6 h-6 ${gradient ? 'text-primary-foreground' : 'text-primary'}`} />
      </div>
      <h3 className={`font-display text-lg font-semibold mb-1 ${gradient ? '' : 'text-foreground'}`}>
        {title}
      </h3>
      <p className={`text-sm ${gradient ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
        {description}
      </p>
    </button>
  );
}
