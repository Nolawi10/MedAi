import { Button } from "@/components/ui/button";
import { useNavigate, useLocation } from "react-router-dom";
import LanguageSelector from "./LanguageSelector";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { Home, Stethoscope, BookOpen, Phone, Users, LogIn, LogOut, Sparkles } from "lucide-react";
import tenaLogo from "@/assets/tena-logo.png";

const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useLanguage();
  const { isAuthenticated, logout } = useAuth();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-xl border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-2 hover:opacity-90 transition-all group"
          >
            <div className="w-10 h-10 rounded-xl overflow-hidden bg-primary/10 p-1 group-hover:scale-105 transition-transform">
              <img 
                src={tenaLogo} 
                alt="Med AI Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex items-center gap-1">
              <span className="text-xl font-bold text-foreground">Med</span>
              <span className="text-xl font-bold text-primary">AI</span>
              <Sparkles className="w-4 h-4 text-accent" />
            </div>
          </button>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            <Button 
              variant="ghost"
              onClick={() => navigate('/')}
              className={`text-sm ${isActive('/') ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground'}`}
              size="sm"
            >
              <Home className="w-4 h-4 mr-1.5" />
              {t('nav.home')}
            </Button>
            
            {isAuthenticated && (
              <>
                <Button 
                  variant="ghost"
                  onClick={() => navigate('/symptom-checker')}
                  className={`text-sm ${isActive('/symptom-checker') ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                  size="sm"
                >
                  <Stethoscope className="w-4 h-4 mr-1.5" />
                  {t('nav.symptomChecker')}
                </Button>
                <Button 
                  variant="ghost"
                  onClick={() => navigate('/remedies')}
                  className={`text-sm ${isActive('/remedies') ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                  size="sm"
                >
                  <BookOpen className="w-4 h-4 mr-1.5" />
                  {t('nav.resources')}
                </Button>
                <Button 
                  variant="ghost"
                  onClick={() => navigate('/emergency')}
                  className={`text-sm ${isActive('/emergency') ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                  size="sm"
                >
                  <Phone className="w-4 h-4 mr-1.5" />
                  {t('nav.emergency')}
                </Button>
              </>
            )}
            
            <Button 
              variant="ghost"
              onClick={() => navigate('/about')}
              className={`text-sm ${isActive('/about') ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground'}`}
              size="sm"
            >
              <Users className="w-4 h-4 mr-1.5" />
              {t('nav.about')}
            </Button>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-2">
            <LanguageSelector />
            {isAuthenticated ? (
              <Button 
                onClick={() => {
                  logout();
                  navigate('/');
                }}
                variant="ghost"
                className="text-destructive hover:text-destructive hover:bg-destructive/10"
                size="sm"
              >
                <LogOut className="w-4 h-4 md:mr-1.5" />
                <span className="hidden md:inline">{t('nav.logout')}</span>
              </Button>
            ) : (
              <Button 
                onClick={() => navigate('/login')}
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
                size="sm"
              >
                <LogIn className="w-4 h-4 md:mr-1.5" />
                <span className="hidden md:inline">{t('nav.getStarted')}</span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;