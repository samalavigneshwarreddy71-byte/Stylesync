import { useState, useEffect } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { useWardrobe, Weather as WeatherType } from '@/contexts/WardrobeContext';
import { Cloud, Sun, CloudRain, Snowflake, Thermometer, MapPin, Sparkles, Save, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

const weatherIcons: Record<WeatherType, typeof Sun> = {
  hot: Sun,
  mild: Cloud,
  cold: Snowflake,
  rainy: CloudRain,
};

const weatherInfo: Record<WeatherType, { label: string; temp: string; desc: string }> = {
  hot: { label: 'Hot', temp: '28°C', desc: 'Bright and sunny' },
  mild: { label: 'Mild', temp: '20°C', desc: 'Pleasant conditions' },
  cold: { label: 'Cold', temp: '5°C', desc: 'Bundle up!' },
  rainy: { label: 'Rainy', temp: '15°C', desc: 'Grab an umbrella' },
};

export default function Weather() {
  const { clothes, saveOutfit } = useWardrobe();
  const [currentWeather, setCurrentWeather] = useState<WeatherType>('mild');
  const [location, setLocation] = useState('New York, NY');
  const [isGenerating, setIsGenerating] = useState(false);
  const [recommendation, setRecommendation] = useState<{
    items: typeof clothes;
    tips: string;
  } | null>(null);

  useEffect(() => {
    // Simulate fetching weather
    const weathers: WeatherType[] = ['hot', 'mild', 'cold', 'rainy'];
    const randomWeather = weathers[Math.floor(Math.random() * weathers.length)];
    setCurrentWeather(randomWeather);
  }, []);

  const WeatherIcon = weatherIcons[currentWeather];
  const info = weatherInfo[currentWeather];

  const generateRecommendation = async () => {
    setIsGenerating(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const suitableItems = clothes.filter((item) =>
      item.weather.includes(currentWeather)
    );

    const outfitItems = [
      suitableItems.find((i) => i.category === 'tops'),
      suitableItems.find((i) => i.category === 'bottoms'),
      suitableItems.find((i) => i.category === 'shoes'),
      suitableItems.find((i) => i.category === 'accessories'),
    ].filter(Boolean) as typeof clothes;

    // Add fallbacks if needed
    if (outfitItems.length < 3) {
      const fallbacks = clothes.slice(0, 4 - outfitItems.length);
      outfitItems.push(...fallbacks);
    }

    const tips: Record<WeatherType, string> = {
      hot: 'Opt for breathable fabrics like cotton and linen. Light colors will help keep you cool.',
      mild: 'Layer up! A light jacket or cardigan is perfect for transitional weather.',
      cold: 'Focus on insulation. Wool and fleece will keep you warm without bulk.',
      rainy: 'Water-resistant outer layers are key. Don\'t forget waterproof shoes!',
    };

    setRecommendation({
      items: outfitItems,
      tips: tips[currentWeather],
    });

    setIsGenerating(false);
  };

  const handleSave = () => {
    if (!recommendation) return;
    
    saveOutfit({
      name: `Weather Look - ${info.label}`,
      items: recommendation.items,
    });
    toast.success('Outfit saved!');
  };

  return (
    <div className="page-container animate-fade-in">
      <PageHeader
        title="Weather Style"
        subtitle="Dress for the conditions"
        showBack
      />

      {/* Weather Card */}
      <div className="gradient-primary rounded-2xl p-6 shadow-elevated mb-6 text-primary-foreground">
        <div className="flex items-center gap-2 mb-4">
          <MapPin className="w-4 h-4" />
          <span className="text-sm opacity-80">{location}</span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3">
              <Thermometer className="w-6 h-6" />
              <span className="text-4xl font-display font-bold">{info.temp}</span>
            </div>
            <p className="text-sm opacity-80 mt-1">{info.desc}</p>
          </div>
          <WeatherIcon className="w-16 h-16 opacity-80" />
        </div>
      </div>

      {/* Weather Options */}
      <section className="mb-6">
        <h3 className="text-sm font-medium text-foreground mb-3">Current Weather</h3>
        <div className="grid grid-cols-4 gap-2">
          {(Object.keys(weatherIcons) as WeatherType[]).map((weather) => {
            const Icon = weatherIcons[weather];
            return (
              <button
                key={weather}
                onClick={() => setCurrentWeather(weather)}
                className={`py-4 rounded-xl flex flex-col items-center gap-2 transition-all ${
                  currentWeather === weather
                    ? 'gradient-primary text-primary-foreground shadow-soft'
                    : 'bg-secondary text-secondary-foreground'
                }`}
              >
                <Icon className="w-6 h-6" />
                <span className="text-xs font-medium capitalize">{weather}</span>
              </button>
            );
          })}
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
            Get Weather-Perfect Outfit
          </>
        )}
      </button>

      {/* Recommendation */}
      {recommendation && (
        <div className="bg-card rounded-2xl p-5 shadow-card animate-scale-in">
          <h3 className="font-display text-lg font-semibold text-foreground mb-4">
            Perfect for {info.label} Weather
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
              <span className="font-medium text-foreground">Pro tip: </span>
              {recommendation.tips}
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
      )}
    </div>
  );
}
