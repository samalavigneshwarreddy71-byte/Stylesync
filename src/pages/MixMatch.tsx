import { useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { CategoryTabs } from '@/components/ui/CategoryTabs';
import { ClothingCard } from '@/components/cards/ClothingCard';
import { useWardrobe, ClothingItem, ClothingCategory } from '@/contexts/WardrobeContext';
import { Sparkles, Save, RefreshCw, Wand2 } from 'lucide-react';
import { toast } from 'sonner';

const categories: { value: ClothingCategory; label: string }[] = [
  { value: 'tops', label: 'Tops' },
  { value: 'bottoms', label: 'Bottoms' },
  { value: 'shoes', label: 'Shoes' },
  { value: 'accessories', label: 'Accessories' },
];

export default function MixMatch() {
  const { clothes, getClothingByCategory, saveOutfit } = useWardrobe();
  const [mode, setMode] = useState<'manual' | 'ai'>('manual');
  const [selectedCategory, setSelectedCategory] = useState<ClothingCategory>('tops');
  const [outfit, setOutfit] = useState<Record<ClothingCategory, ClothingItem | null>>({
    tops: null,
    bottoms: null,
    dresses: null,
    shoes: null,
    accessories: null,
    outerwear: null,
  });
  const [isGenerating, setIsGenerating] = useState(false);

  const categoryItems = getClothingByCategory(selectedCategory);
  const selectedItems = Object.values(outfit).filter(Boolean) as ClothingItem[];

  const handleSelectItem = (item: ClothingItem) => {
    setOutfit((prev) => ({
      ...prev,
      [item.category]: prev[item.category]?.id === item.id ? null : item,
    }));
  };

  const handleAiComplete = async () => {
    const startItem = selectedItems[0];
    if (!startItem) {
      toast.error('Select at least one item first');
      return;
    }

    setIsGenerating(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // AI logic: complete the outfit based on the selected item
    const newOutfit = { ...outfit };
    categories.forEach(({ value: cat }) => {
      if (!newOutfit[cat]) {
        const available = getClothingByCategory(cat);
        if (available.length > 0) {
          newOutfit[cat] = available[Math.floor(Math.random() * available.length)];
        }
      }
    });

    setOutfit(newOutfit);
    setIsGenerating(false);
    toast.success('AI completed your outfit!');
  };

  const handleSave = () => {
    if (selectedItems.length < 2) {
      toast.error('Add at least 2 items to save');
      return;
    }

    saveOutfit({
      name: `Mix & Match - ${new Date().toLocaleDateString()}`,
      items: selectedItems,
    });
    toast.success('Outfit saved!');
  };

  const handleReset = () => {
    setOutfit({
      tops: null,
      bottoms: null,
      dresses: null,
      shoes: null,
      accessories: null,
      outerwear: null,
    });
  };

  return (
    <div className="page-container animate-fade-in">
      <PageHeader
        title="Mix & Match"
        subtitle="Create your perfect combination"
        showBack
      />

      {/* Mode Toggle */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setMode('manual')}
          className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all ${
            mode === 'manual'
              ? 'gradient-primary text-primary-foreground'
              : 'bg-secondary text-secondary-foreground'
          }`}
        >
          Manual
        </button>
        <button
          onClick={() => setMode('ai')}
          className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-2 ${
            mode === 'ai'
              ? 'gradient-primary text-primary-foreground'
              : 'bg-secondary text-secondary-foreground'
          }`}
        >
          <Wand2 className="w-4 h-4" />
          AI Mode
        </button>
      </div>

      {/* Current Selection Preview */}
      <div className="bg-card rounded-2xl p-4 shadow-card mb-6">
        <h3 className="text-sm font-medium text-foreground mb-3">Your Outfit</h3>
        <div className="grid grid-cols-4 gap-2">
          {categories.map(({ value: cat, label }) => {
            const item = outfit[cat];
            return (
              <div key={cat} className="flex flex-col items-center">
                <div
                  className={`aspect-square w-full rounded-xl overflow-hidden ${
                    item ? '' : 'bg-muted border-2 border-dashed border-border'
                  }`}
                >
                  {item ? (
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-xs text-muted-foreground">+</span>
                    </div>
                  )}
                </div>
                <span className="text-xs text-muted-foreground mt-1">{label}</span>
              </div>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-4">
          {mode === 'ai' ? (
            <button
              onClick={handleAiComplete}
              disabled={selectedItems.length === 0 || isGenerating}
              className="flex-1 btn-primary disabled:opacity-50"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Complete with AI
                </>
              )}
            </button>
          ) : (
            <button
              onClick={handleSave}
              disabled={selectedItems.length < 2}
              className="flex-1 btn-primary disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              Save Outfit
            </button>
          )}
          <button onClick={handleReset} className="btn-secondary">
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Category Selection */}
      <CategoryTabs<ClothingCategory>
        categories={categories}
        selected={selectedCategory}
        onChange={(val) => setSelectedCategory(val)}
      />

      {/* Items Grid */}
      <div className="grid grid-cols-3 gap-3 mt-4">
        {categoryItems.map((item) => (
          <ClothingCard
            key={item.id}
            item={item}
            selected={outfit[item.category]?.id === item.id}
            onSelect={() => handleSelectItem(item)}
          />
        ))}
      </div>

      {categoryItems.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No items in this category</p>
        </div>
      )}
    </div>
  );
}
