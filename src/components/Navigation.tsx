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
    <nav className="fixed top-6 left-0 right-0 z-50 px-4">
      <div className="container mx-auto">
        <div className="bg-primary/70 backdrop-blur-xl rounded-full px-8 py-5 shadow-elevated border border-white/10">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => navigate('/')}
              className="text-xl font-bold flex items-center gap-2 hover:opacity-80 transition-opacity text-primary-foreground"
            >
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <Leaf className="w-5 h-5 text-primary" />
              </div>
              MedAI<span className="text-secondary">እርሻ</span>
            </button>

            <div className="hidden md:flex items-center gap-1">
              <Button 
                variant={isActive('/') ? "secondary" : "ghost"}
                onClick={() => navigate('/')}
                className={isActive('/') ? "" : "text-primary-foreground hover:text-primary-foreground hover:bg-primary-foreground/10"}
                size="sm"
              >
                {t('nav.home')}
              </Button>
              
              {isAuthenticated && (
                <>
                  <Button 
                    variant={isActive('/symptom-checker') ? "secondary" : "ghost"}
                    onClick={() => navigate('/symptom-checker')}
                    className={isActive('/symptom-checker') ? "" : "text-primary-foreground hover:text-primary-foreground hover:bg-primary-foreground/10"}
                    size="sm"
                  >
                    {t('nav.symptomChecker')}
                  </Button>
                  <Button 
                    variant={isActive('/remedies') ? "secondary" : "ghost"}
                    onClick={() => navigate('/remedies')}
                    className={isActive('/remedies') ? "" : "text-primary-foreground hover:text-primary-foreground hover:bg-primary-foreground/10"}
                    size="sm"
                  >
                    {t('nav.remedies')}
                  </Button>
                  <Button 
                    variant={isActive('/nutrition') ? "secondary" : "ghost"}
                    onClick={() => navigate('/nutrition')}
                    className={isActive('/nutrition') ? "" : "text-primary-foreground hover:text-primary-foreground hover:bg-primary-foreground/10"}
                    size="sm"
                  >
                    {t('nav.nutrition')}
                  </Button>
                  <Button 
                    variant={isActive('/education') ? "secondary" : "ghost"}
                    onClick={() => navigate('/education')}
                    className={isActive('/education') ? "" : "text-primary-foreground hover:text-primary-foreground hover:bg-primary-foreground/10"}
                    size="sm"
                  >
                    {t('nav.education')}
                  </Button>
                  <Button 
                    variant={isActive('/emergency') ? "secondary" : "ghost"}
                    onClick={() => navigate('/emergency')}
                    className={isActive('/emergency') ? "" : "text-primary-foreground hover:text-primary-foreground hover:bg-primary-foreground/10"}
                    size="sm"
                  >
                    {t('nav.emergency')}
                  </Button>
                </>
              )}
              
              <Button 
                variant={isActive('/about') ? "secondary" : "ghost"}
                onClick={() => navigate('/about')}
                className={isActive('/about') ? "" : "text-primary-foreground hover:text-primary-foreground hover:bg-primary-foreground/10"}
                size="sm"
              >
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
                  className="bg-red-500 hover:bg-red-600 text-white rounded-full px-6"
                  size="sm"
                >
                  <LogOut className="w-4 h-4 md:hidden" />
                  <span className="hidden md:inline">{t('nav.logout')}</span>
                </Button>
              ) : (
                <Button 
                  onClick={() => navigate('/login')}
                  className="bg-cyan-500 hover:bg-cyan-600 text-white rounded-full px-6"
                  size="sm"
                >
                  <LogIn className="w-4 h-4 md:hidden" />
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
