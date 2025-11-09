import { Button } from "@/components/ui/button";
import { useNavigate, useLocation } from "react-router-dom";
import LanguageSelector from "./LanguageSelector";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { Home, Stethoscope, Leaf, BookOpen, Apple, Phone, Users, LogIn, LogOut } from "lucide-react";

const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useLanguage();
  const { isAuthenticated, logout } = useAuth();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-4 left-0 right-0 z-50 px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="bg-primary/95 backdrop-blur-md rounded-full px-10 py-6 shadow-2xl border border-white/20">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => navigate('/')}
              className="text-2xl font-bold flex items-center gap-3 hover:opacity-90 transition-all text-white group"
            >
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <Leaf className="w-6 h-6 text-primary" />
              </div>
              <span className="tracking-tight">HealthHub</span>
            </button>

            <div className="hidden md:flex items-center gap-2">
              <Button 
                variant={isActive('/') ? "secondary" : "ghost"}
                onClick={() => navigate('/')}
                className={isActive('/') ? "bg-white text-primary hover:bg-white/90" : "text-white hover:text-white hover:bg-white/10"}
                size="default"
              >
                {t('nav.home')}
              </Button>
              
              {isAuthenticated && (
                <>
                  <Button 
                    variant={isActive('/symptom-checker') ? "secondary" : "ghost"}
                    onClick={() => navigate('/symptom-checker')}
                    className={isActive('/symptom-checker') ? "bg-white text-primary hover:bg-white/90" : "text-white hover:text-white hover:bg-white/10"}
                    size="default"
                  >
                    {t('nav.symptomChecker')}
                  </Button>
                  <Button 
                    variant={isActive('/remedies') ? "secondary" : "ghost"}
                    onClick={() => navigate('/remedies')}
                    className={isActive('/remedies') ? "bg-white text-primary hover:bg-white/90" : "text-white hover:text-white hover:bg-white/10"}
                    size="default"
                  >
                    {t('nav.remedies')}
                  </Button>
                  <Button 
                    variant={isActive('/nutrition') ? "secondary" : "ghost"}
                    onClick={() => navigate('/nutrition')}
                    className={isActive('/nutrition') ? "bg-white text-primary hover:bg-white/90" : "text-white hover:text-white hover:bg-white/10"}
                    size="default"
                  >
                    {t('nav.nutrition')}
                  </Button>
                  <Button 
                    variant={isActive('/education') ? "secondary" : "ghost"}
                    onClick={() => navigate('/education')}
                    className={isActive('/education') ? "bg-white text-primary hover:bg-white/90" : "text-white hover:text-white hover:bg-white/10"}
                    size="default"
                  >
                    {t('nav.education')}
                  </Button>
                  <Button 
                    variant={isActive('/emergency') ? "secondary" : "ghost"}
                    onClick={() => navigate('/emergency')}
                    className={isActive('/emergency') ? "bg-white text-primary hover:bg-white/90" : "text-white hover:text-white hover:bg-white/10"}
                    size="default"
                  >
                    {t('nav.emergency')}
                  </Button>
                </>
              )}
              
              <Button 
                variant={isActive('/about') ? "secondary" : "ghost"}
                onClick={() => navigate('/about')}
                className={isActive('/about') ? "bg-white text-primary hover:bg-white/90" : "text-white hover:text-white hover:bg-white/10"}
                size="default"
              >
                {t('nav.about')}
              </Button>
            </div>

            <div className="flex items-center gap-3">
              <LanguageSelector />
              {isAuthenticated ? (
                <Button 
                  onClick={() => {
                    logout();
                    navigate('/');
                  }}
                  className="bg-red-500 hover:bg-red-600 text-white rounded-full px-8 py-6 font-semibold text-base shadow-lg hover:shadow-xl transition-all"
                  size="lg"
                >
                  <LogOut className="w-5 h-5 md:hidden" />
                  <span className="hidden md:inline">{t('nav.logout')}</span>
                </Button>
              ) : (
                <Button 
                  onClick={() => navigate('/login')}
                  className="bg-cyan-500 hover:bg-cyan-600 text-white rounded-full px-8 py-6 font-semibold text-base shadow-lg hover:shadow-xl transition-all"
                  size="lg"
                >
                  <LogIn className="w-5 h-5 md:hidden" />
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
