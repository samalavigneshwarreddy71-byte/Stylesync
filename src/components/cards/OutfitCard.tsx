import { SavedOutfit } from '@/contexts/WardrobeContext';
import { Trash2, Eye } from 'lucide-react';

interface OutfitCardProps {
  outfit: SavedOutfit;
  onView?: () => void;
  onDelete?: () => void;
  compact?: boolean;
}

export function OutfitCard({ outfit, onView, onDelete, compact }: OutfitCardProps) {
  const displayItems = outfit.items.slice(0, 4);

  if (compact) {
    return (
      <div className="relative aspect-square rounded-xl overflow-hidden bg-muted">
        <div className="grid grid-cols-2 h-full">
          {displayItems.slice(0, 2).map((item) => (
            <img
              key={item.id}
              src={item.imageUrl}
              alt={item.name}
              className="w-full h-full object-cover"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-2xl overflow-hidden shadow-card">
      <div className="outfit-preview">
        {displayItems.map((item) => (
          <div key={item.id} className="aspect-square rounded-xl overflow-hidden bg-muted">
            <img
              src={item.imageUrl}
              alt={item.name}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
      <div className="p-4">
        <h3 className="font-display text-lg font-semibold text-foreground mb-1">
          {outfit.name}
        </h3>
        {outfit.occasion && (
          <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground capitalize">
            {outfit.occasion}
          </span>
        )}
        <div className="flex gap-2 mt-3">
          {onView && (
            <button
              onClick={onView}
              className="flex-1 btn-secondary text-xs py-2"
            >
              <Eye className="w-4 h-4" />
              View
            </button>
          )}
          {onDelete && (
            <button
              onClick={onDelete}
              className="w-10 h-10 rounded-xl bg-destructive/10 text-destructive flex items-center justify-center hover:bg-destructive/20 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
