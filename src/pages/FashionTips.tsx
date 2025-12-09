import { useState, useEffect } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { useWardrobe } from '@/contexts/WardrobeContext';
import { Lightbulb, Palette, Sparkles, TrendingUp, Shirt, RefreshCw } from 'lucide-react';

interface Tip {
  id: string;
  icon: typeof Lightbulb;
  title: string;
  content: string;
  category: string;
}

export default function FashionTips() {
  const { clothes, savedOutfits } = useWardrobe();
  const [tips, setTips] = useState<Tip[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    generateTips();
  }, [clothes]);

  const generateTips = async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Analyze wardrobe and generate personalized tips
    const colors = [...new Set(clothes.map((c) => c.color.toLowerCase()))];
    const categories = [...new Set(clothes.map((c) => c.category))];

    const generatedTips: Tip[] = [
      {
        id: '1',
        icon: Palette,
        title: 'Color Harmony',
        content: `Your wardrobe has ${colors.length} distinct colors. Try pairing ${colors[0] || 'neutrals'} with ${colors[1] || 'complementary tones'} for a balanced look.`,
        category: 'Color',
      },
      {
        id: '2',
        icon: Shirt,
        title: 'Wardrobe Balance',
        content: `You have ${clothes.filter((c) => c.category === 'tops').length} tops and ${clothes.filter((c) => c.category === 'bottoms').length} bottoms. Consider adding more ${clothes.filter((c) => c.category === 'tops').length > clothes.filter((c) => c.category === 'bottoms').length ? 'bottoms' : 'tops'} for more variety.`,
        category: 'Building',
      },
      {
        id: '3',
        icon: TrendingUp,
        title: 'Seasonal Style',
        content: 'This season, try layering lightweight pieces for a sophisticated yet adaptable look that works day to night.',
        category: 'Trends',
      },
      {
        id: '4',
        icon: Sparkles,
        title: 'Accessorize Smart',
        content: `You have ${clothes.filter((c) => c.category === 'accessories').length} accessories. A statement piece can transform even the simplest outfit.`,
        category: 'Accessories',
      },
      {
        id: '5',
        icon: Lightbulb,
        title: 'The Rule of Three',
        content: 'When putting together an outfit, stick to three main colors maximum. This creates a cohesive, put-together look.',
        category: 'Styling',
      },
      {
        id: '6',
        icon: Palette,
        title: 'Neutral Foundation',
        content: 'Build your wardrobe around quality neutrals (black, white, beige, navy). They\'re versatile and never go out of style.',
        category: 'Building',
      },
    ];

    setTips(generatedTips);
    setIsLoading(false);
  };

  return (
    <div className="page-container animate-fade-in">
      <PageHeader
        title="Fashion Tips"
        subtitle="AI-powered style advice"
        showBack
        action={
          <button
            onClick={generateTips}
            className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center"
          >
            <RefreshCw className={`w-5 h-5 text-foreground ${isLoading ? 'animate-spin' : ''}`} />
          </button>
        }
      />

      {/* Wardrobe Summary */}
      <div className="gradient-primary rounded-2xl p-5 mb-6 shadow-elevated">
        <h2 className="font-display text-lg font-semibold text-primary-foreground mb-3">
          Your Style Profile
        </h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-primary-foreground">{clothes.length}</p>
            <p className="text-xs text-primary-foreground/70">Items</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-primary-foreground">{savedOutfits.length}</p>
            <p className="text-xs text-primary-foreground/70">Outfits</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-primary-foreground">
              {[...new Set(clothes.map((c) => c.color))].length}
            </p>
            <p className="text-xs text-primary-foreground/70">Colors</p>
          </div>
        </div>
      </div>

      {/* Tips List */}
      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-card rounded-2xl p-5 shadow-card">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-muted animate-shimmer" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-1/3 bg-muted rounded animate-shimmer" />
                  <div className="h-3 w-full bg-muted rounded animate-shimmer" />
                  <div className="h-3 w-2/3 bg-muted rounded animate-shimmer" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4 stagger-children">
          {tips.map((tip) => {
            const Icon = tip.icon;
            return (
              <div key={tip.id} className="bg-card rounded-2xl p-5 shadow-card">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl gradient-warm flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-display text-lg font-semibold text-foreground">
                        {tip.title}
                      </h3>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground">
                        {tip.category}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {tip.content}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Daily Tip */}
      <div className="mt-6 bg-secondary/50 rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-primary" />
          <h3 className="font-display text-lg font-semibold text-foreground">Daily Tip</h3>
        </div>
        <p className="text-sm text-muted-foreground">
          Don't forget to consider your activities for the day when choosing an outfit. 
          Comfort and confidence go hand in hand!
        </p>
      </div>
    </div>
  );
}
