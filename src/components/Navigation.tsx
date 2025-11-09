import { Button } from "@/components/ui/button";
import { useNavigate, useLocation } from "react-router-dom";
import LanguageSelector from "./LanguageSelector";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { Home, Stethoscope, BookOpen, Phone, Users, LogIn, LogOut, Menu } from "lucide-react";
import tenaLogo from "@/assets/tena-logo.png";

const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useLanguage();
  const { isAuthenticated, logout } = useAuth();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-4 left-0 right-0 z-50 px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="bg-primary/95 backdrop-blur-md rounded-full px-10 py-4 shadow-2xl border border-white/20">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => navigate('/')}
              className="flex items-center gap-3 hover:opacity-90 transition-all group"
            >
              <img 
                src={tenaLogo} 
                alt="Tena Care Logo" 
                className="w-12 h-12 object-contain group-hover:scale-110 transition-transform"
              />
              <span className="text-2xl font-bold text-white tracking-tight hidden sm:block">
                Tena <span className="text-white/90">Care</span>
              </span>
            </button>

            <div className="hidden md:flex items-center gap-2">
              <Button 
                variant={isActive('/') ? "secondary" : "ghost"}
                onClick={() => navigate('/')}
                className={isActive('/') ? "bg-white text-primary hover:bg-white/90" : "text-white hover:text-white hover:bg-white/10"}
                size="sm"
              >
                <Home className="w-4 h-4 mr-1" />
                {t('nav.home')}
              </Button>
              
              {isAuthenticated && (
                <>
                  <Button 
                    variant={isActive('/symptom-checker') ? "secondary" : "ghost"}
                    onClick={() => navigate('/symptom-checker')}
                    className={isActive('/symptom-checker') ? "bg-white text-primary hover:bg-white/90" : "text-white hover:text-white hover:bg-white/10"}
                    size="sm"
                  >
                    <Stethoscope className="w-4 h-4 mr-1" />
                    {t('nav.symptomChecker')}
                  </Button>
                  <Button 
                    variant={isActive('/remedies') ? "secondary" : "ghost"}
                    onClick={() => navigate('/remedies')}
                    className={isActive('/remedies') ? "bg-white text-primary hover:bg-white/90" : "text-white hover:text-white hover:bg-white/10"}
                    size="sm"
                  >
                    <BookOpen className="w-4 h-4 mr-1" />
                    {t('nav.resources')}
                  </Button>
                  <Button 
                    variant={isActive('/emergency') ? "secondary" : "ghost"}
                    onClick={() => navigate('/emergency')}
                    className={isActive('/emergency') ? "bg-white text-primary hover:bg-white/90" : "text-white hover:text-white hover:bg-white/10"}
                    size="sm"
                  >
                    <Phone className="w-4 h-4 mr-1" />
                    {t('nav.emergency')}
                  </Button>
                </>
              )}
              
              <Button 
                variant={isActive('/about') ? "secondary" : "ghost"}
                onClick={() => navigate('/about')}
                className={isActive('/about') ? "bg-white text-primary hover:bg-white/90" : "text-white hover:text-white hover:bg-white/10"}
                size="sm"
              >
                <Users className="w-4 h-4 mr-1" />
                {t('nav.about')}
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <LanguageSelector />
              {isAuthenticated ? (
                <Button 
                  onClick={() => {
                    logout();
                    navigate('/');
                  }}
                  className="bg-red-500 hover:bg-red-600 text-white rounded-full px-6 py-5 font-semibold shadow-lg hover:shadow-xl transition-all"
                  size="sm"
                >
                  <LogOut className="w-4 h-4 md:mr-2" />
                  <span className="hidden md:inline">{t('nav.logout')}</span>
                </Button>
              ) : (
                <Button 
                  onClick={() => navigate('/login')}
                  className="bg-cyan-500 hover:bg-cyan-600 text-white rounded-full px-6 py-5 font-semibold shadow-lg hover:shadow-xl transition-all"
                  size="sm"
                >
                  <LogIn className="w-4 h-4 md:mr-2" />
                  <span className="hidden md:inline">{t('nav.getStarted')}</span>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
