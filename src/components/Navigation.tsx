import { Button } from "@/components/ui/button";
import { useNavigate, useLocation } from "react-router-dom";
import LanguageSelector from "./LanguageSelector";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import tenaLogo from "@/assets/tena-logo.png";
import { cn } from "@/lib/utils";

const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useLanguage();
  const { isAuthenticated, logout } = useAuth();

  const isActive = (path: string) => location.pathname === path;

  const NavLink = ({ path, label }: { path: string; label: string }) => (
    <button
      onClick={() => navigate(path)}
      className={cn(
        "px-4 py-2 text-sm font-medium transition-colors duration-200",
        isActive(path)
          ? "text-primary"
          : "text-muted-foreground hover:text-foreground"
      )}
    >
      {label}
    </button>
  );

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[hsl(220,20%,14%)]">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-2 hover:opacity-90 transition-opacity"
          >
            <div className="w-9 h-9 rounded-lg overflow-hidden bg-background/10 p-1">
              <img 
                src={tenaLogo} 
                alt="Med AI Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            <span className="text-lg font-bold text-white tracking-tight">
              MedAI
            </span>
          </button>

          {/* Center Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            <NavLink path="/" label={t('nav.home')} />
            
            {isAuthenticated && (
              <>
                <NavLink path="/symptom-checker" label={t('nav.symptomChecker')} />
                <NavLink path="/remedies" label={t('nav.resources')} />
                <NavLink path="/emergency" label={t('nav.emergency')} />
              </>
            )}
            
            <NavLink path="/about" label={t('nav.about')} />
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-3">
            <LanguageSelector />
            
            {isAuthenticated ? (
              <Button 
                onClick={() => {
                  logout();
                  navigate('/');
                }}
                variant="outline"
                size="sm"
                className="border-destructive/50 text-destructive hover:bg-destructive hover:text-destructive-foreground"
              >
                {t('nav.logout')}
              </Button>
            ) : (
              <Button 
                onClick={() => navigate('/login')}
                size="sm"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-5"
              >
                {t('nav.getStarted')}
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
