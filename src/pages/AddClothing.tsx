import { useState, useRef } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { useWardrobe, ClothingCategory, Occasion, Weather } from '@/contexts/WardrobeContext';
import { Camera, Upload, Image as ImageIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const categories: { value: ClothingCategory; label: string }[] = [
  { value: 'tops', label: 'Tops' },
  { value: 'bottoms', label: 'Bottoms' },
  { value: 'dresses', label: 'Dresses' },
  { value: 'shoes', label: 'Shoes' },
  { value: 'accessories', label: 'Accessories' },
  { value: 'outerwear', label: 'Outerwear' },
];

const occasions: { value: Occasion; label: string }[] = [
  { value: 'casual', label: 'Casual' },
  { value: 'formal', label: 'Formal' },
  { value: 'date', label: 'Date' },
  { value: 'party', label: 'Party' },
  { value: 'travel', label: 'Travel' },
  { value: 'gym', label: 'Gym' },
];

const weatherOptions: { value: Weather; label: string }[] = [
  { value: 'hot', label: 'Hot' },
  { value: 'mild', label: 'Mild' },
  { value: 'cold', label: 'Cold' },
  { value: 'rainy', label: 'Rainy' },
];

export default function AddClothing() {
  const { addClothingItem } = useWardrobe();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [imageUrl, setImageUrl] = useState('');
  const [name, setName] = useState('');
  const [category, setCategory] = useState<ClothingCategory>('tops');
  const [color, setColor] = useState('');
  const [brand, setBrand] = useState('');
  const [selectedOccasions, setSelectedOccasions] = useState<Occasion[]>([]);
  const [selectedWeather, setSelectedWeather] = useState<Weather[]>([]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImageUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleOccasion = (occasion: Occasion) => {
    setSelectedOccasions((prev) =>
      prev.includes(occasion)
        ? prev.filter((o) => o !== occasion)
        : [...prev, occasion]
    );
  };

  const toggleWeather = (weather: Weather) => {
    setSelectedWeather((prev) =>
      prev.includes(weather)
        ? prev.filter((w) => w !== weather)
        : [...prev, weather]
    );
  };

  const handleSubmit = () => {
    if (!imageUrl || !name || !color) {
      toast.error('Please fill in all required fields');
      return;
    }

    addClothingItem({
      name,
      category,
      imageUrl,
      color,
      brand: brand || undefined,
      occasions: selectedOccasions,
      weather: selectedWeather,
    });

    toast.success('Item added to wardrobe!');
    navigate('/wardrobe');
  };

  return (
    <div className="page-container animate-fade-in">
      <PageHeader title="Add Item" subtitle="Expand your wardrobe" showBack />

      {/* Image Upload */}
      <div className="mb-6">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="hidden"
        />
        {imageUrl ? (
          <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-muted">
            <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="absolute bottom-4 right-4 px-4 py-2 rounded-full glass text-sm font-medium"
            >
              Change Photo
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="aspect-square rounded-2xl bg-secondary flex flex-col items-center justify-center gap-3 transition-colors hover:bg-secondary/80"
            >
              <div className="w-14 h-14 rounded-full gradient-primary flex items-center justify-center">
                <Camera className="w-7 h-7 text-primary-foreground" />
              </div>
              <span className="text-sm font-medium text-foreground">Take Photo</span>
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="aspect-square rounded-2xl bg-secondary flex flex-col items-center justify-center gap-3 transition-colors hover:bg-secondary/80"
            >
              <div className="w-14 h-14 rounded-full gradient-warm flex items-center justify-center">
                <Upload className="w-7 h-7 text-primary" />
              </div>
              <span className="text-sm font-medium text-foreground">Upload</span>
            </button>
          </div>
        )}
      </div>

      {/* Form */}
      <div className="space-y-5">
        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">Name *</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., White Linen Blouse"
            className="input-field"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">Category *</label>
          <div className="grid grid-cols-3 gap-2">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setCategory(cat.value)}
                className={`py-2 px-3 rounded-xl text-sm font-medium transition-all ${
                  category === cat.value
                    ? 'gradient-primary text-primary-foreground'
                    : 'bg-secondary text-secondary-foreground'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Color *</label>
            <input
              type="text"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              placeholder="e.g., White"
              className="input-field"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Brand</label>
            <input
              type="text"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              placeholder="e.g., Zara"
              className="input-field"
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">Occasions</label>
          <div className="flex flex-wrap gap-2">
            {occasions.map((occ) => (
              <button
                key={occ.value}
                onClick={() => toggleOccasion(occ.value)}
                className={`py-2 px-4 rounded-full text-sm font-medium transition-all ${
                  selectedOccasions.includes(occ.value)
                    ? 'gradient-primary text-primary-foreground'
                    : 'bg-secondary text-secondary-foreground'
                }`}
              >
                {occ.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">Weather</label>
          <div className="flex flex-wrap gap-2">
            {weatherOptions.map((w) => (
              <button
                key={w.value}
                onClick={() => toggleWeather(w.value)}
                className={`py-2 px-4 rounded-full text-sm font-medium transition-all ${
                  selectedWeather.includes(w.value)
                    ? 'gradient-primary text-primary-foreground'
                    : 'bg-secondary text-secondary-foreground'
                }`}
              >
                {w.label}
              </button>
            ))}
          </div>
        </div>

        <button onClick={handleSubmit} className="btn-primary w-full mt-6">
          <ImageIcon className="w-5 h-5" />
          Add to Wardrobe
        </button>
      </div>
    </div>
  );
}
