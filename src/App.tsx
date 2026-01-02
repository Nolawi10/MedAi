import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./contexts/LanguageContext";
import { AuthProvider } from "./contexts/AuthContext";
import MobileNav from "./components/MobileNav";
import Index from "./pages/Index";
import SymptomChecker from "./pages/SymptomChecker";
import Remedies from "./pages/Remedies";
import HealthEducation from "./pages/HealthEducation";
import NutritionGuide from "./pages/NutritionGuide";
import EmergencyContacts from "./pages/EmergencyContacts";
import Hospitals from "./pages/Hospitals";
import About from "./pages/About";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/symptom-checker" element={<SymptomChecker />} />
            <Route path="/remedies" element={<Remedies />} />
            <Route path="/education" element={<HealthEducation />} />
            <Route path="/nutrition" element={<NutritionGuide />} />
            <Route path="/emergency" element={<EmergencyContacts />} />
            <Route path="/hospitals" element={<Hospitals />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          <MobileNav />
        </BrowserRouter>
      </TooltipProvider>
      </AuthProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
