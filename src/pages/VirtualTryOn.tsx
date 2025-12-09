import { useState, useRef } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { ClothingCard } from '@/components/cards/ClothingCard';
import { useWardrobe, ClothingItem } from '@/contexts/WardrobeContext';
import { Camera, Upload, Sparkles, Save, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

export default function VirtualTryOn() {
  const { clothes, saveOutfit } = useWardrobe();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [userPhoto, setUserPhoto] = useState<string | null>(null);
  const [selectedItems, setSelectedItems] = useState<ClothingItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setUserPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleItem = (item: ClothingItem) => {
    setSelectedItems((prev) =>
      prev.find((i) => i.id === item.id)
        ? prev.filter((i) => i.id !== item.id)
        : [...prev, item]
    );
  };

  const handleTryOn = async () => {
    if (!userPhoto || selectedItems.length === 0) {
      toast.error('Please upload a photo and select items');
      return;
    }

    setIsProcessing(true);
    // Simulate AI processing
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsProcessing(false);
    toast.success('Virtual try-on complete!');
  };

  const handleSave = () => {
    if (selectedItems.length === 0) return;
    
    saveOutfit({
      name: `Virtual Try-On - ${new Date().toLocaleDateString()}`,
      items: selectedItems,
    });
    toast.success('Look saved to your outfits!');
  };

  return (
    <div className="page-container animate-fade-in">
      <PageHeader
        title="Virtual Try-On"
        subtitle="See how it looks on you"
        showBack
      />

      {/* Photo Upload Section */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handlePhotoUpload}
        className="hidden"
      />

      <div className="mb-6">
        {userPhoto ? (
          <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-muted shadow-card">
            <img src={userPhoto} alt="Your photo" className="w-full h-full object-cover" />
            
            {/* Overlay selected items (visual representation) */}
            {selectedItems.length > 0 && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="absolute bottom-4 left-4 right-4 flex gap-2 overflow-x-auto pb-2">
                  {selectedItems.map((item) => (
                    <div key={item.id} className="w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden ring-2 ring-primary">
                      <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {isProcessing && (
              <div className="absolute inset-0 bg-charcoal/50 backdrop-blur-sm flex items-center justify-center">
                <div className="bg-card rounded-2xl p-6 text-center">
                  <div className="w-12 h-12 mx-auto mb-3 rounded-full gradient-primary flex items-center justify-center animate-pulse">
                    <Sparkles className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <p className="text-sm font-medium text-foreground">Processing...</p>
                </div>
              </div>
            )}

            <button
              onClick={() => fileInputRef.current?.click()}
              className="absolute top-4 right-4 px-3 py-2 rounded-full glass text-sm font-medium"
            >
              Change Photo
            </button>
          </div>
        ) : (
          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full aspect-[3/4] rounded-2xl bg-secondary flex flex-col items-center justify-center gap-4 transition-colors hover:bg-secondary/80"
          >
            <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center">
              <Camera className="w-10 h-10 text-primary-foreground" />
            </div>
            <div className="text-center">
              <p className="font-medium text-foreground">Upload Your Photo</p>
              <p className="text-sm text-muted-foreground mt-1">Take or upload a full-body photo</p>
            </div>
          </button>
        )}
      </div>

      {/* Actions */}
      {userPhoto && (
        <div className="flex gap-3 mb-6">
          <button
            onClick={handleTryOn}
            disabled={selectedItems.length === 0 || isProcessing}
            className="flex-1 btn-primary disabled:opacity-50"
          >
            <Sparkles className="w-5 h-5" />
            Try On
          </button>
          <button
            onClick={handleSave}
            disabled={selectedItems.length === 0}
            className="btn-secondary disabled:opacity-50"
          >
            <Save className="w-5 h-5" />
          </button>
          <button
            onClick={() => setSelectedItems([])}
            className="btn-secondary"
          >
            <RefreshCw className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Select Items */}
      <section>
        <h2 className="section-title">Select Items to Try</h2>
        <div className="grid grid-cols-3 gap-3">
          {clothes.map((item) => (
            <ClothingCard
              key={item.id}
              item={item}
              selected={selectedItems.some((i) => i.id === item.id)}
              onSelect={() => toggleItem(item)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
