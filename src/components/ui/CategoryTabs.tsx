import { cn } from '@/lib/utils';

interface CategoryTabsProps<T extends string> {
  categories: { value: T; label: string }[];
  selected: T;
  onChange: (value: T) => void;
}

export function CategoryTabs<T extends string>({
  categories,
  selected,
  onChange,
}: CategoryTabsProps<T>) {
  return (
    <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2 -mx-4 px-4">
      {categories.map((category) => (
        <button
          key={category.value}
          onClick={() => onChange(category.value as T)}
          className={cn(
            'px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200',
            selected === category.value
              ? 'gradient-primary text-primary-foreground shadow-soft'
              : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
          )}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
}
