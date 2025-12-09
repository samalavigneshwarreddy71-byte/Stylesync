import { useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { useWardrobe, Occasion as OccasionType } from '@/contexts/WardrobeContext';
import { Briefcase, Heart, PartyPopper, Plane, Dumbbell, Coffee, Sparkles, Save, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

const occasions: { value: OccasionType; label: string; icon: typeof Coffee; desc: string }[] = [
  { value: 'casual', label: 'Casual', icon: Coffee, desc: 'Relaxed everyday style' },
  { value: 'formal', label: 'Office', icon: Briefcase, desc: 'Professional & polished' },
  { value: 'date', label: 'Date Night', icon: Heart, desc: 'Romantic & chic' },
  { value: 'party', label: 'Party', icon: PartyPopper, desc: 'Stand out & shine' },
  { value: 'travel', label: 'Travel', icon: Plane, desc: 'Comfort meets style' },
  { value: 'gym', label: 'Workout', icon: Dumbbell, desc: 'Active & functional' },
];

export default function Occasion() {
  const { clothes, saveOutfit } = useWardrobe();
  const [selectedOccasion, setSelectedOccasion] = useState<OccasionType | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [recommendation, setRecommendation] = useState<{
    items: typeof clothes;
    styling: string;
    alternatives: typeof clothes;
  } | null>(null);

  const generateRecommendation = async () => {
    if (!selectedOccasion) {
      toast.error('Please select an occasion');
      return;
    }

    setIsGenerating(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const suitableItems = clothes.filter((item) =>
      item.occasions.includes(selectedOccasion)
    );

    const outfitItems = [
      suitableItems.find((i) => i.category === 'tops'),
      suitableItems.find((i) => i.category === 'bottoms'),
      suitableItems.find((i) => i.category === 'shoes'),
      suitableItems.find((i) => i.category === 'accessories'),
    ].filter(Boolean) as typeof clothes;

    if (outfitItems.length < 2) {
      outfitItems.push(...clothes.slice(0, 4 - outfitItems.length));
    }

    // Get alternatives
    const alternatives = suitableItems
      .filter((i) => !outfitItems.includes(i))
      .slice(0, 3);

    const stylingTips: Record<OccasionType, string> = {
      casual: 'Keep it effortless. A well-fitted top with comfortable bottoms creates the perfect relaxed vibe.',
      formal: 'Opt for structured pieces in neutral tones. A blazer instantly elevates any outfit.',
      date: 'Balance between comfort and style. Add a statement piece to make an impression.',
      party: 'This is your time to experiment! Bold colors, interesting textures, or statement accessories work great.',
      travel: 'Choose versatile pieces that can mix and match. Comfort is key for long journeys.',
      gym: 'Prioritize performance fabrics. Make sure your outfit allows for full range of motion.',
    };

    setRecommendation({
      items: outfitItems,
      styling: stylingTips[selectedOccasion],
      alternatives,
    });

    setIsGenerating(false);
  };

  const handleSave = () => {
    if (!recommendation || !selectedOccasion) return;
    
    saveOutfit({
      name: `${occasions.find((o) => o.value === selectedOccasion)?.label} Look`,
      items: recommendation.items,
      occasion: selectedOccasion,
    });
    toast.success('Outfit saved!');
  };

  return (
    <div className="page-container animate-fade-in">
      <PageHeader
        title="Occasion Outfits"
        subtitle="The right look for every event"
        showBack
      />

      {/* Occasion Grid */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {occasions.map((occ) => {
          const Icon = occ.icon;
          return (
            <button
              key={occ.value}
              onClick={() => setSelectedOccasion(occ.value)}
              className={`p-4 rounded-2xl text-left transition-all ${
                selectedOccasion === occ.value
                  ? 'gradient-primary text-primary-foreground shadow-soft'
                  : 'bg-card shadow-card hover:shadow-elevated'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${
                  selectedOccasion === occ.value
                    ? 'bg-primary-foreground/20'
                    : 'gradient-warm'
                }`}
              >
                <Icon
                  className={`w-5 h-5 ${
                    selectedOccasion === occ.value ? '' : 'text-primary'
                  }`}
                />
              </div>
              <h3 className="font-medium text-sm mb-1">{occ.label}</h3>
              <p
                className={`text-xs ${
                  selectedOccasion === occ.value
                    ? 'opacity-80'
                    : 'text-muted-foreground'
                }`}
              >
                {occ.desc}
              </p>
            </button>
          );
        })}
      </div>

      {/* Generate Button */}
      <button
        onClick={generateRecommendation}
        disabled={!selectedOccasion || isGenerating}
        className="btn-primary w-full mb-6 disabled:opacity-50"
      >
        {isGenerating ? (
          <>
            <RefreshCw className="w-5 h-5 animate-spin" />
            Generating...
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            Get Outfit Suggestion
          </>
        )}
      </button>

      {/* Recommendation */}
      {recommendation && selectedOccasion && (
        <div className="space-y-4 animate-scale-in">
          <div className="bg-card rounded-2xl p-5 shadow-card">
            <h3 className="font-display text-lg font-semibold text-foreground mb-4">
              Perfect for {occasions.find((o) => o.value === selectedOccasion)?.label}
            </h3>

            <div className="grid grid-cols-2 gap-3 mb-4">
              {recommendation.items.map((item) => (
                <div key={item.id} className="aspect-square rounded-xl overflow-hidden bg-muted">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>

            <div className="bg-secondary/50 rounded-xl p-4 mb-4">
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Styling tip: </span>
                {recommendation.styling}
              </p>
            </div>

            <div className="flex gap-3">
              <button onClick={handleSave} className="flex-1 btn-primary">
                <Save className="w-4 h-4" />
                Save Outfit
              </button>
              <button onClick={generateRecommendation} className="btn-secondary">
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Alternatives */}
          {recommendation.alternatives.length > 0 && (
            <div className="bg-card rounded-2xl p-5 shadow-card">
              <h3 className="text-sm font-medium text-foreground mb-3">Alternatives</h3>
              <div className="flex gap-3 overflow-x-auto pb-2">
                {recommendation.alternatives.map((item) => (
                  <div
                    key={item.id}
                    className="w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden bg-muted"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
