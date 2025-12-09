import { Heart, MoreVertical } from 'lucide-react';
import { ClothingItem } from '@/contexts/WardrobeContext';
import { cn } from '@/lib/utils';

interface ClothingCardProps {
  item: ClothingItem;
  selected?: boolean;
  onSelect?: () => void;
  showActions?: boolean;
  onDelete?: () => void;
}

export function ClothingCard({ item, selected, onSelect, showActions }: ClothingCardProps) {
  return (
    <div
      onClick={onSelect}
      className={cn(
        'clothing-card cursor-pointer group',
        selected && 'ring-2 ring-primary ring-offset-2'
      )}
    >
      <img
        src={item.imageUrl}
        alt={item.name}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform">
        <p className="text-sm font-medium text-primary-foreground truncate">{item.name}</p>
        <p className="text-xs text-primary-foreground/70">{item.brand}</p>
      </div>
      {showActions && (
        <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="w-8 h-8 rounded-full bg-card/80 backdrop-blur flex items-center justify-center">
            <Heart className="w-4 h-4 text-foreground" />
          </button>
          <button className="w-8 h-8 rounded-full bg-card/80 backdrop-blur flex items-center justify-center">
            <MoreVertical className="w-4 h-4 text-foreground" />
          </button>
        </div>
      )}
      {selected && (
        <div className="absolute top-2 left-2 w-6 h-6 rounded-full gradient-primary flex items-center justify-center">
          <svg className="w-4 h-4 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )}
    </div>
  );
}
