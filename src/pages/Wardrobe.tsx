import { useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { CategoryTabs } from '@/components/ui/CategoryTabs';
import { ClothingCard } from '@/components/cards/ClothingCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { useWardrobe, ClothingCategory } from '@/contexts/WardrobeContext';
import { Shirt, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const categories: { value: ClothingCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'tops', label: 'Tops' },
  { value: 'bottoms', label: 'Bottoms' },
  { value: 'dresses', label: 'Dresses' },
  { value: 'shoes', label: 'Shoes' },
  { value: 'accessories', label: 'Accessories' },
  { value: 'outerwear', label: 'Outerwear' },
];

export default function Wardrobe() {
  const { clothes } = useWardrobe();
  const [selectedCategory, setSelectedCategory] = useState<ClothingCategory | 'all'>('all');
  const navigate = useNavigate();

  const filteredClothes =
    selectedCategory === 'all'
      ? clothes
      : clothes.filter((item) => item.category === selectedCategory);

  return (
    <div className="page-container animate-fade-in">
      <PageHeader
        title="My Wardrobe"
        subtitle={`${clothes.length} items`}
        action={
          <button
            onClick={() => navigate('/wardrobe/add')}
            className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-soft"
          >
            <Plus className="w-5 h-5 text-primary-foreground" />
          </button>
        }
      />

      <CategoryTabs<ClothingCategory | 'all'>
        categories={categories}
        selected={selectedCategory}
        onChange={(val) => setSelectedCategory(val)}
      />

      {filteredClothes.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 mt-6">
          {filteredClothes.map((item) => (
            <ClothingCard key={item.id} item={item} showActions />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Shirt}
          title="No items yet"
          description="Start building your digital wardrobe by adding your favorite pieces"
          action={
            <button onClick={() => navigate('/wardrobe/add')} className="btn-primary">
              <Plus className="w-4 h-4" />
              Add First Item
            </button>
          }
        />
      )}
    </div>
  );
}
