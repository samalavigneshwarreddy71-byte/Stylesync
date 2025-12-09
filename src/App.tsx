import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { WardrobeProvider } from "@/contexts/WardrobeContext";
import { BottomNav } from "@/components/layout/BottomNav";
import { FloatingAddButton } from "@/components/layout/FloatingAddButton";

// Pages
import Index from "./pages/Index";
import Wardrobe from "./pages/Wardrobe";
import AddClothing from "./pages/AddClothing";
import VirtualTryOn from "./pages/VirtualTryOn";
import Recommendations from "./pages/Recommendations";
import Planner from "./pages/Planner";
import MixMatch from "./pages/MixMatch";
import Weather from "./pages/Weather";
import Occasion from "./pages/Occasion";
import FashionTips from "./pages/FashionTips";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <WardrobeProvider>
        <Toaster />
        <Sonner position="top-center" />
        <BrowserRouter>
          <div className="min-h-screen bg-background">
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/wardrobe" element={<Wardrobe />} />
              <Route path="/wardrobe/add" element={<AddClothing />} />
              <Route path="/virtual-try-on" element={<VirtualTryOn />} />
              <Route path="/recommendations" element={<Recommendations />} />
              <Route path="/planner" element={<Planner />} />
              <Route path="/mix-match" element={<MixMatch />} />
              <Route path="/weather" element={<Weather />} />
              <Route path="/occasion" element={<Occasion />} />
              <Route path="/tips" element={<FashionTips />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            <FloatingAddButton />
            <BottomNav />
          </div>
        </BrowserRouter>
      </WardrobeProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
