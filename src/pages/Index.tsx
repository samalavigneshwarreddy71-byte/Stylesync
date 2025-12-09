import {
  Shirt,
  Sparkles,
  Calendar,
  Shuffle,
  Cloud,
  PartyPopper,
  Lightbulb,
  TrendingUp,
} from 'lucide-react';
import { FeatureCard } from '@/components/cards/FeatureCard';
import { useWardrobe } from '@/contexts/WardrobeContext';

const features = [
  {
    icon: Shirt,
    title: 'Virtual Try-On',
    description: 'See how clothes look on you',
    path: '/virtual-try-on',
    gradient: true,
  },
  {
    icon: Sparkles,
    title: 'AI Recommendations',
    description: 'Get personalized outfit ideas',
    path: '/recommendations',
  },
  {
    icon: Calendar,
    title: 'Outfit Planner',
    description: 'Plan your weekly outfits',
    path: '/planner',
  },
  {
    icon: Shuffle,
    title: 'Mix & Match',
    description: 'Create unique combinations',
    path: '/mix-match',
  },
  {
    icon: Cloud,
    title: 'Weather Style',
    description: 'Dress for the weather',
    path: '/weather',
  },
  {
    icon: PartyPopper,
    title: 'Occasion Outfits',
    description: 'Perfect look for any event',
    path: '/occasion',
  },
  {
    icon: Lightbulb,
    title: 'Fashion Tips',
    description: 'AI-powered style advice',
    path: '/tips',
  },
];

export default function Index() {
  const { clothes, savedOutfits } = useWardrobe();

  return (
    <div className="page-container animate-fade-in">
      {/* Header */}
      <header className="mb-8">
        <p className="text-sm text-muted-foreground mb-1">Good morning</p>
        <h1 className="font-display text-3xl font-bold text-foreground">
          Smart<span className="text-gradient">Style</span>
        </h1>
      </header>

      {/* Stats */}
      <div className="flex gap-4 mb-8">
        <div className="flex-1 bg-card rounded-2xl p-4 shadow-card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
              <Shirt className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <p className="text-2xl font-display font-bold text-foreground">{clothes.length}</p>
              <p className="text-xs text-muted-foreground">Wardrobe Items</p>
            </div>
          </div>
        </div>
        <div className="flex-1 bg-card rounded-2xl p-4 shadow-card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-warm flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-display font-bold text-foreground">{savedOutfits.length}</p>
              <p className="text-xs text-muted-foreground">Saved Outfits</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Action */}
      <div className="gradient-primary rounded-2xl p-5 mb-8 shadow-elevated">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-primary-foreground mb-1">
              Today's Suggestion
            </h2>
            <p className="text-sm text-primary-foreground/80">
              Mild weather • Perfect for layering
            </p>
          </div>
          <button className="px-4 py-2 rounded-full bg-primary-foreground/20 text-primary-foreground text-sm font-medium hover:bg-primary-foreground/30 transition-colors">
            View
          </button>
        </div>
      </div>

      {/* Features Grid */}
      <section>
        <h2 className="section-title">Explore Features</h2>
        <div className="grid grid-cols-2 gap-4 stagger-children">
          {features.map((feature) => (
            <FeatureCard key={feature.path} {...feature} />
          ))}
        </div>
      </section>
    </div>
  );
}
