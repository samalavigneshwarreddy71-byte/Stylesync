import { useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { useWardrobe, Occasion, Weather } from '@/contexts/WardrobeContext';
import { Sparkles, RefreshCw, Shirt, Save, Eye } from 'lucide-react';
import { toast } from 'sonner';

const occasions: { value: Occasion; label: string; emoji: string }[] = [
  { value: 'casual', label: 'Casual', emoji: '👕' },
  { value: 'formal', label: 'Formal', emoji: '👔' },
  { value: 'date', label: 'Date', emoji: '💕' },
  { value: 'party', label: 'Party', emoji: '🎉' },
  { value: 'travel', label: 'Travel', emoji: '✈️' },
  { value: 'gym', label: 'Gym', emoji: '💪' },
];

const weatherOptions: { value: Weather; label: string; emoji: string }[] = [
  { value: 'hot', label: 'Hot', emoji: '☀️' },
  { value: 'mild', label: 'Mild', emoji: '🌤' },
  { value: 'cold', label: 'Cold', emoji: '❄️' },
  { value: 'rainy', label: 'Rainy', emoji: '🌧' },
];

export default function Recommendations() {
  const { clothes, saveOutfit } = useWardrobe();
  const [selectedOccasion, setSelectedOccasion] = useState<Occasion | null>(null);
  const [selectedWeather, setSelectedWeather] = useState<Weather | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [recommendation, setRecommendation] = useState<{
    items: typeof clothes;
    reason: string;
  } | null>(null);

  const generateRecommendation = async () => {
    if (!selectedOccasion || !selectedWeather) {
      toast.error('Please select occasion and weather');
      return;
    }

    setIsGenerating(true);
    
    // Simulate AI recommendation
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Filter items based on criteria
    const matchingItems = clothes.filter(
      (item) =>
        item.occasions.includes(selectedOccasion) &&
        item.weather.includes(selectedWeather)
    );

    // Get one item per category for a complete outfit
    const categories = ['tops', 'bottoms', 'shoes', 'accessories'];
    const outfitItems = categories
      .map((cat) => matchingItems.find((item) => item.category === cat))
      .filter(Boolean) as typeof clothes;

    // If not enough items, add some defaults
    if (outfitItems.length < 2) {
      const additionalItems = clothes.slice(0, 4 - outfitItems.length);
      outfitItems.push(...additionalItems);
    }

    setRecommendation({
      items: outfitItems.slice(0, 4),
      reason: `Perfect for a ${selectedOccasion} day in ${selectedWeather} weather. This combination balances comfort and style while keeping you weather-appropriate.`,
    });

    setIsGenerating(false);
  };

  const handleSave = () => {
    if (!recommendation) return;
    
    saveOutfit({
      name: `AI Pick - ${selectedOccasion} ${selectedWeather}`,
      items: recommendation.items,
      occasion: selectedOccasion || undefined,
    });
    toast.success('Outfit saved!');
  };

  return (
    <div className="page-container animate-fade-in">
      <PageHeader
        title="AI Recommendations"
        subtitle="Personalized outfit suggestions"
        showBack
      />

      {/* Occasion Selection */}
      <section className="mb-6">
        <h3 className="text-sm font-medium text-foreground mb-3">What's the occasion?</h3>
        <div className="grid grid-cols-3 gap-2">
          {occasions.map((occ) => (
            <button
              key={occ.value}
              onClick={() => setSelectedOccasion(occ.value)}
              className={`py-3 px-4 rounded-xl text-sm font-medium transition-all ${
                selectedOccasion === occ.value
                  ? 'gradient-primary text-primary-foreground shadow-soft'
                  : 'bg-secondary text-secondary-foreground'
              }`}
            >
              <span className="text-lg mr-1">{occ.emoji}</span>
              {occ.label}
            </button>
          ))}
        </div>
      </section>

      {/* Weather Selection */}
      <section className="mb-6">
        <h3 className="text-sm font-medium text-foreground mb-3">How's the weather?</h3>
        <div className="grid grid-cols-4 gap-2">
          {weatherOptions.map((w) => (
            <button
              key={w.value}
              onClick={() => setSelectedWeather(w.value)}
              className={`py-3 px-3 rounded-xl text-sm font-medium transition-all ${
                selectedWeather === w.value
                  ? 'gradient-primary text-primary-foreground shadow-soft'
                  : 'bg-secondary text-secondary-foreground'
              }`}
            >
              <span className="text-lg block mb-1">{w.emoji}</span>
              {w.label}
            </button>
          ))}
        </div>
      </section>

      {/* Generate Button */}
      <button
        onClick={generateRecommendation}
        disabled={isGenerating}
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
            Get Recommendation
          </>
        )}
      </button>

      {/* Recommendation Result */}
      {recommendation && (
        <div className="animate-scale-in">
          <div className="bg-card rounded-2xl p-5 shadow-card">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-primary-foreground" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground">
                Your Perfect Outfit
              </h3>
            </div>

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

            <p className="text-sm text-muted-foreground mb-4">{recommendation.reason}</p>

            <div className="flex gap-3">
              <button onClick={handleSave} className="flex-1 btn-primary">
                <Save className="w-4 h-4" />
                Save Outfit
              </button>
              <button
                onClick={generateRecommendation}
                className="btn-secondary"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {!recommendation && !isGenerating && (
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl gradient-warm flex items-center justify-center">
            <Shirt className="w-8 h-8 text-primary" />
          </div>
          <p className="text-muted-foreground">
            Select your preferences above to get personalized recommendations
          </p>
        </div>
      )}
    </div>
  );
}
