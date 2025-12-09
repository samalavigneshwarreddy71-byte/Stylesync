import { useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { OutfitCard } from '@/components/cards/OutfitCard';
import { useWardrobe } from '@/contexts/WardrobeContext';
import { ChevronLeft, ChevronRight, Plus, Sparkles } from 'lucide-react';
import { format, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isToday, isSameDay } from 'date-fns';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

export default function Planner() {
  const { plannedOutfits, savedOutfits, planOutfit, removePlannedOutfit } = useWardrobe();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const weekDays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  // Pad the beginning with empty cells
  const startPadding = monthStart.getDay();
  const paddedDays = [...Array(startPadding).fill(null), ...days];

  const getOutfitForDate = (date: Date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    return plannedOutfits.find((p) => p.date === dateStr);
  };

  const handleSelectDate = (date: Date) => {
    setSelectedDate(date);
  };

  const handlePlanOutfit = (outfit: typeof savedOutfits[0]) => {
    if (!selectedDate) return;
    const dateStr = format(selectedDate, 'yyyy-MM-dd');
    planOutfit(dateStr, outfit);
    toast.success(`Outfit planned for ${format(selectedDate, 'MMM d')}`);
  };

  const handleAutoGenerate = () => {
    toast.success('Auto-generating outfits for the week...');
    // Simulate auto-generation
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      const dateStr = format(date, 'yyyy-MM-dd');
      if (savedOutfits.length > 0) {
        const randomOutfit = savedOutfits[Math.floor(Math.random() * savedOutfits.length)];
        planOutfit(dateStr, randomOutfit);
      }
    }
  };

  const selectedDateOutfit = selectedDate ? getOutfitForDate(selectedDate) : null;

  return (
    <div className="page-container animate-fade-in">
      <PageHeader
        title="Outfit Planner"
        subtitle="Plan your style ahead"
        action={
          <button onClick={handleAutoGenerate} className="btn-secondary text-xs py-2 px-3">
            <Sparkles className="w-4 h-4" />
            Plan Week
          </button>
        }
      />

      {/* Calendar Header */}
      <div className="bg-card rounded-2xl p-5 shadow-card mb-6">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
            className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center"
          >
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </button>
          <h2 className="font-display text-xl font-semibold text-foreground">
            {format(currentMonth, 'MMMM yyyy')}
          </h2>
          <button
            onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
            className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center"
          >
            <ChevronRight className="w-5 h-5 text-foreground" />
          </button>
        </div>

        {/* Week days header */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {weekDays.map((day) => (
            <div key={day} className="text-center text-xs font-medium text-muted-foreground py-2">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-1">
          {paddedDays.map((day, index) => {
            if (!day) {
              return <div key={`pad-${index}`} className="aspect-square" />;
            }

            const outfit = getOutfitForDate(day);
            const isSelected = selectedDate && isSameDay(day, selectedDate);

            return (
              <button
                key={day.toISOString()}
                onClick={() => handleSelectDate(day)}
                className={cn(
                  'aspect-square rounded-xl flex flex-col items-center justify-center relative transition-all',
                  !isSameMonth(day, currentMonth) && 'opacity-30',
                  isToday(day) && 'ring-2 ring-primary',
                  isSelected && 'gradient-primary shadow-soft',
                  !isSelected && 'hover:bg-secondary'
                )}
              >
                <span
                  className={cn(
                    'text-sm font-medium',
                    isSelected ? 'text-primary-foreground' : 'text-foreground'
                  )}
                >
                  {format(day, 'd')}
                </span>
                {outfit && (
                  <div className="w-4 h-4 rounded-full mt-0.5 overflow-hidden">
                    <img
                      src={outfit.outfit.items[0]?.imageUrl}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Date Details */}
      {selectedDate && (
        <section className="animate-fade-in">
          <h3 className="text-sm font-medium text-foreground mb-3">
            {format(selectedDate, 'EEEE, MMMM d')}
          </h3>

          {selectedDateOutfit ? (
            <div>
              <OutfitCard
                outfit={selectedDateOutfit.outfit}
                onDelete={() => {
                  removePlannedOutfit(format(selectedDate, 'yyyy-MM-dd'));
                  toast.success('Outfit removed from planner');
                }}
              />
            </div>
          ) : (
            <div className="bg-card rounded-2xl p-6 shadow-card text-center">
              <p className="text-muted-foreground mb-4">No outfit planned for this day</p>
              {savedOutfits.length > 0 ? (
                <div className="space-y-2">
                  <p className="text-sm font-medium text-foreground mb-3">Choose from saved outfits:</p>
                  <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto">
                    {savedOutfits.map((outfit) => (
                      <button
                        key={outfit.id}
                        onClick={() => handlePlanOutfit(outfit)}
                        className="p-2 rounded-xl bg-secondary hover:bg-secondary/80 transition-colors"
                      >
                        <div className="grid grid-cols-2 gap-1 mb-2">
                          {outfit.items.slice(0, 4).map((item) => (
                            <div key={item.id} className="aspect-square rounded-lg overflow-hidden">
                              <img
                                src={item.imageUrl}
                                alt={item.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          ))}
                        </div>
                        <p className="text-xs font-medium text-foreground truncate">{outfit.name}</p>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Save some outfits first to add them here
                </p>
              )}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
