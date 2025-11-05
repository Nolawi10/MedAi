import { Button } from "@/components/ui/button";
import { useNavigate, useLocation } from "react-router-dom";
import LanguageSelector from "./LanguageSelector";
import { useLanguage } from "@/contexts/LanguageContext";
import { Home, Stethoscope, Leaf, BookOpen, Apple, Phone, Users } from "lucide-react";

const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useLanguage();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/50">
      <div className="container mx-auto px-4 py-3 md:py-4">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => navigate('/')}
            className="text-2xl font-bold flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            MedAI<span className="text-primary">እርሻ</span>
          </button>

          <div className="hidden md:flex items-center gap-2">
            <Button 
              variant={isActive('/') ? "default" : "ghost"}
              onClick={() => navigate('/')}
            >
              <Home className="w-4 h-4" />
              {t('nav.home')}
            </Button>
            <Button 
              variant={isActive('/symptom-checker') ? "default" : "ghost"}
              onClick={() => navigate('/symptom-checker')}
            >
              <Stethoscope className="w-4 h-4" />
              {t('nav.symptomChecker')}
            </Button>
            <Button 
              variant={isActive('/remedies') ? "default" : "ghost"}
              onClick={() => navigate('/remedies')}
            >
              <Leaf className="w-4 h-4" />
              {t('nav.remedies')}
            </Button>
            <Button 
              variant={isActive('/nutrition') ? "default" : "ghost"}
              onClick={() => navigate('/nutrition')}
            >
              <Apple className="w-4 h-4" />
              {t('nav.nutrition')}
            </Button>
            <Button 
              variant={isActive('/education') ? "default" : "ghost"}
              onClick={() => navigate('/education')}
            >
              <BookOpen className="w-4 h-4" />
              {t('nav.education')}
            </Button>
            <Button 
              variant={isActive('/emergency') ? "default" : "ghost"}
              onClick={() => navigate('/emergency')}
            >
              <Phone className="w-4 h-4" />
              {t('nav.emergency')}
            </Button>
            <Button 
              variant={isActive('/about') ? "default" : "ghost"}
              onClick={() => navigate('/about')}
            >
              <Users className="w-4 h-4" />
              {t('nav.about')}
            </Button>
          </div>

          <LanguageSelector />
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
