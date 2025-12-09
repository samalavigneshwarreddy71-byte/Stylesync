import React, { createContext, useContext, useState, useEffect } from 'react';

export type ClothingCategory = 'tops' | 'bottoms' | 'dresses' | 'shoes' | 'accessories' | 'outerwear';
export type Occasion = 'casual' | 'formal' | 'date' | 'party' | 'travel' | 'gym';
export type Weather = 'hot' | 'cold' | 'rainy' | 'mild';

export interface ClothingItem {
  id: string;
  name: string;
  category: ClothingCategory;
  imageUrl: string;
  color: string;
  brand?: string;
  occasions: Occasion[];
  weather: Weather[];
  dateAdded: Date;
}

export interface SavedOutfit {
  id: string;
  name: string;
  items: ClothingItem[];
  occasion?: Occasion;
  dateCreated: Date;
  datePlanned?: Date;
}

export interface PlannedOutfit {
  date: string; // YYYY-MM-DD format
  outfit: SavedOutfit;
}

interface WardrobeContextType {
  clothes: ClothingItem[];
  savedOutfits: SavedOutfit[];
  plannedOutfits: PlannedOutfit[];
  addClothingItem: (item: Omit<ClothingItem, 'id' | 'dateAdded'>) => void;
  removeClothingItem: (id: string) => void;
  updateClothingItem: (id: string, updates: Partial<ClothingItem>) => void;
  saveOutfit: (outfit: Omit<SavedOutfit, 'id' | 'dateCreated'>) => void;
  removeOutfit: (id: string) => void;
  planOutfit: (date: string, outfit: SavedOutfit) => void;
  removePlannedOutfit: (date: string) => void;
  getClothingByCategory: (category: ClothingCategory) => ClothingItem[];
}

const WardrobeContext = createContext<WardrobeContextType | undefined>(undefined);

// Sample data for demo
const sampleClothes: ClothingItem[] = [
  {
    id: '1',
    name: 'White Linen Blouse',
    category: 'tops',
    imageUrl: 'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=400&h=500&fit=crop',
    color: 'white',
    brand: 'Zara',
    occasions: ['casual', 'formal'],
    weather: ['hot', 'mild'],
    dateAdded: new Date(),
  },
  {
    id: '2',
    name: 'Black Silk Top',
    category: 'tops',
    imageUrl: 'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=400&h=500&fit=crop',
    color: 'black',
    brand: 'Massimo Dutti',
    occasions: ['formal', 'party', 'date'],
    weather: ['mild', 'cold'],
    dateAdded: new Date(),
  },
  {
    id: '3',
    name: 'High-Waist Jeans',
    category: 'bottoms',
    imageUrl: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=500&fit=crop',
    color: 'blue',
    brand: 'Levis',
    occasions: ['casual', 'travel'],
    weather: ['mild', 'cold'],
    dateAdded: new Date(),
  },
  {
    id: '4',
    name: 'Beige Trousers',
    category: 'bottoms',
    imageUrl: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=500&fit=crop',
    color: 'beige',
    brand: 'COS',
    occasions: ['casual', 'formal'],
    weather: ['hot', 'mild'],
    dateAdded: new Date(),
  },
  {
    id: '5',
    name: 'White Sneakers',
    category: 'shoes',
    imageUrl: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=500&fit=crop',
    color: 'white',
    brand: 'Nike',
    occasions: ['casual', 'travel', 'gym'],
    weather: ['hot', 'mild'],
    dateAdded: new Date(),
  },
  {
    id: '6',
    name: 'Gold Necklace',
    category: 'accessories',
    imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=500&fit=crop',
    color: 'gold',
    brand: 'Mejuri',
    occasions: ['casual', 'formal', 'date', 'party'],
    weather: ['hot', 'mild', 'cold'],
    dateAdded: new Date(),
  },
];

export function WardrobeProvider({ children }: { children: React.ReactNode }) {
  const [clothes, setClothes] = useState<ClothingItem[]>(() => {
    const saved = localStorage.getItem('smartstyle-wardrobe');
    return saved ? JSON.parse(saved) : sampleClothes;
  });

  const [savedOutfits, setSavedOutfits] = useState<SavedOutfit[]>(() => {
    const saved = localStorage.getItem('smartstyle-outfits');
    return saved ? JSON.parse(saved) : [];
  });

  const [plannedOutfits, setPlannedOutfits] = useState<PlannedOutfit[]>(() => {
    const saved = localStorage.getItem('smartstyle-planned');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('smartstyle-wardrobe', JSON.stringify(clothes));
  }, [clothes]);

  useEffect(() => {
    localStorage.setItem('smartstyle-outfits', JSON.stringify(savedOutfits));
  }, [savedOutfits]);

  useEffect(() => {
    localStorage.setItem('smartstyle-planned', JSON.stringify(plannedOutfits));
  }, [plannedOutfits]);

  const addClothingItem = (item: Omit<ClothingItem, 'id' | 'dateAdded'>) => {
    const newItem: ClothingItem = {
      ...item,
      id: crypto.randomUUID(),
      dateAdded: new Date(),
    };
    setClothes((prev) => [...prev, newItem]);
  };

  const removeClothingItem = (id: string) => {
    setClothes((prev) => prev.filter((item) => item.id !== id));
  };

  const updateClothingItem = (id: string, updates: Partial<ClothingItem>) => {
    setClothes((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
  };

  const saveOutfit = (outfit: Omit<SavedOutfit, 'id' | 'dateCreated'>) => {
    const newOutfit: SavedOutfit = {
      ...outfit,
      id: crypto.randomUUID(),
      dateCreated: new Date(),
    };
    setSavedOutfits((prev) => [...prev, newOutfit]);
  };

  const removeOutfit = (id: string) => {
    setSavedOutfits((prev) => prev.filter((outfit) => outfit.id !== id));
  };

  const planOutfit = (date: string, outfit: SavedOutfit) => {
    setPlannedOutfits((prev) => {
      const existing = prev.findIndex((p) => p.date === date);
      if (existing >= 0) {
        const updated = [...prev];
        updated[existing] = { date, outfit };
        return updated;
      }
      return [...prev, { date, outfit }];
    });
  };

  const removePlannedOutfit = (date: string) => {
    setPlannedOutfits((prev) => prev.filter((p) => p.date !== date));
  };

  const getClothingByCategory = (category: ClothingCategory) => {
    return clothes.filter((item) => item.category === category);
  };

  return (
    <WardrobeContext.Provider
      value={{
        clothes,
        savedOutfits,
        plannedOutfits,
        addClothingItem,
        removeClothingItem,
        updateClothingItem,
        saveOutfit,
        removeOutfit,
        planOutfit,
        removePlannedOutfit,
        getClothingByCategory,
      }}
    >
      {children}
    </WardrobeContext.Provider>
  );
}

export function useWardrobe() {
  const context = useContext(WardrobeContext);
  if (!context) {
    throw new Error('useWardrobe must be used within a WardrobeProvider');
  }
  return context;
}
