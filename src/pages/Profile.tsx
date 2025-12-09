import { PageHeader } from '@/components/layout/PageHeader';
import { useWardrobe } from '@/contexts/WardrobeContext';
import { OutfitCard } from '@/components/cards/OutfitCard';
import { User, Settings, Heart, Bookmark, ChevronRight, LogOut } from 'lucide-react';
import { toast } from 'sonner';

export default function Profile() {
  const { clothes, savedOutfits, removeOutfit } = useWardrobe();

  const menuItems = [
    { icon: Heart, label: 'Favorites', count: 0 },
    { icon: Bookmark, label: 'Saved Looks', count: savedOutfits.length },
    { icon: Settings, label: 'Preferences', count: null },
  ];

  return (
    <div className="page-container animate-fade-in">
      <PageHeader title="Profile" subtitle="Your style journey" />

      {/* Profile Card */}
      <div className="bg-card rounded-2xl p-6 shadow-card mb-6">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center">
            <User className="w-10 h-10 text-primary-foreground" />
          </div>
          <div className="flex-1">
            <h2 className="font-display text-xl font-semibold text-foreground">Style Explorer</h2>
            <p className="text-sm text-muted-foreground">Member since 2024</p>
            <div className="flex gap-4 mt-2">
              <div>
                <span className="text-lg font-bold text-foreground">{clothes.length}</span>
                <span className="text-xs text-muted-foreground ml-1">items</span>
              </div>
              <div>
                <span className="text-lg font-bold text-foreground">{savedOutfits.length}</span>
                <span className="text-xs text-muted-foreground ml-1">outfits</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Menu */}
      <div className="bg-card rounded-2xl overflow-hidden shadow-card mb-6">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              className={`w-full flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors ${
                index !== menuItems.length - 1 ? 'border-b border-border' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl gradient-warm flex items-center justify-center">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <span className="font-medium text-foreground">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                {item.count !== null && (
                  <span className="text-sm text-muted-foreground">{item.count}</span>
                )}
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Saved Outfits */}
      {savedOutfits.length > 0 && (
        <section>
          <h2 className="section-title">Saved Outfits</h2>
          <div className="space-y-4">
            {savedOutfits.map((outfit) => (
              <OutfitCard
                key={outfit.id}
                outfit={outfit}
                onDelete={() => {
                  removeOutfit(outfit.id);
                  toast.success('Outfit removed');
                }}
              />
            ))}
          </div>
        </section>
      )}

      {/* Sign Out */}
      <button className="w-full mt-6 py-4 rounded-2xl bg-destructive/10 text-destructive font-medium flex items-center justify-center gap-2 hover:bg-destructive/20 transition-colors">
        <LogOut className="w-5 h-5" />
        Sign Out
      </button>
    </div>
  );
}
