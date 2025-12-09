import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function FloatingAddButton() {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate('/wardrobe/add')}
      className="fixed bottom-24 right-4 z-40 w-14 h-14 rounded-full gradient-primary shadow-elevated flex items-center justify-center transition-transform duration-300 hover:scale-110 active:scale-95"
      aria-label="Add clothing"
    >
      <Plus className="w-6 h-6 text-primary-foreground" />
    </button>
  );
}
