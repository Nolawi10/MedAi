import { Button } from "@/components/ui/button";
import { useNavigate, useLocation } from "react-router-dom";
import LanguageSelector from "./LanguageSelector";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import medAiLogo from "@/assets/med-ai-logo.png";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useLanguage();
  const { isAuthenticated, logout } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  const NavLink = ({ path, label, requiresAuth = false }: { path: string; label: string; requiresAuth?: boolean }) => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  const handleClick = () => {
    if (requiresAuth && !isAuthenticated) {
      navigate('/login');
    } else {
      navigate(path);
    }
    setMobileMenuOpen(false);
  };

  return (
    <button
      onClick={handleClick}
      className={cn(
        "relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-full",
        currentPath === path
          ? "text-primary bg-primary/10"
          : "text-foreground/70 hover:text-foreground hover:bg-foreground/5"
      )}
    >
      {label}
      {currentPath === path && (
        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
      )}
    </button>
  );
};

  return (
    <>
      <nav className={cn(
        "fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500",
        "w-[95%] max-w-6xl rounded-2xl",
        isScrolled 
          ? "bg-background/80 backdrop-blur-xl shadow-elevated border border-border/50" 
          : "bg-background/60 backdrop-blur-lg border border-border/30"
      )}>
        <div className="px-4 md:px-6">
          <div className="flex items-center justify-between h-14 md:h-16">
            {/* Logo */}
            <button 
              onClick={() => navigate('/')}
              className="flex items-center gap-2.5 hover:opacity-90 transition-all duration-300 group"
            >
              <div className="w-10 h-10 md:w-11 md:h-11 rounded-xl overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20 p-0.5 group-hover:shadow-glow transition-shadow duration-300">
                <img 
                  src={medAiLogo} 
                  alt="Med AI Logo" 
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
              <span className="text-lg md:text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent tracking-tight">
                MedAI
              </span>
            </button>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-1 bg-muted/50 rounded-full px-2 py-1">
              <NavLink path="/" label={t('nav.home')} />
              <NavLink path="/about" label={t('nav.about')} />
              
              {isAuthenticated && (
                <>
                  <NavLink path="/symptom-checker" label={t('nav.symptomChecker')} />
                  <NavLink path="/remedies" label={t('nav.resources')} />
                  <NavLink path="/education" label={t('nav.education')} />
                  <NavLink path="/hospitals" label={t('nav.hospitals')} />
                  <NavLink path="/emergency" label={t('nav.emergency')} />
                </>
              )}
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-2 md:gap-3">
              <div className="hidden sm:block">
                <LanguageSelector />
              </div>
              
              {isAuthenticated ? (
                <Button 
                  onClick={() => {
                    logout();
                    navigate('/');
                  }}
                  variant="outline"
                  size="sm"
                  className="hidden md:inline-flex border-destructive/50 text-destructive hover:bg-destructive hover:text-destructive-foreground rounded-full"
                >
                  {t('nav.logout')}
                </Button>
              ) : (
                <Button 
                  onClick={() => navigate('/login')}
                  size="sm"
                  className="hidden md:inline-flex bg-gradient-to-r from-primary to-accent hover:opacity-90 text-primary-foreground font-medium px-5 rounded-full shadow-glow"
                >
                  {t('nav.getStarted')}
                </Button>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={cn(
          "md:hidden overflow-hidden transition-all duration-300 ease-out",
          mobileMenuOpen ? "max-h-96 border-t border-border/30" : "max-h-0"
        )}>
          <div className="px-4 py-4 space-y-2">
            <MobileNavLink path="/" label={t('nav.home')} isActive={isActive('/')} onClick={() => { navigate('/'); setMobileMenuOpen(false); }} />
            <MobileNavLink path="/about" label={t('nav.about')} isActive={isActive('/about')} onClick={() => { navigate('/about'); setMobileMenuOpen(false); }} />
            
            {isAuthenticated && (
              <>
                <MobileNavLink path="/symptom-checker" label={t('nav.symptomChecker')} isActive={isActive('/symptom-checker')} onClick={() => { navigate('/symptom-checker'); setMobileMenuOpen(false); }} />
                <MobileNavLink path="/remedies" label={t('nav.resources')} isActive={isActive('/remedies')} onClick={() => { navigate('/remedies'); setMobileMenuOpen(false); }} />
                <MobileNavLink path="/education" label={t('nav.education')} isActive={isActive('/education')} onClick={() => { navigate('/education'); setMobileMenuOpen(false); }} />
                <MobileNavLink path="/hospitals" label={t('nav.hospitals')} isActive={isActive('/hospitals')} onClick={() => { navigate('/hospitals'); setMobileMenuOpen(false); }} />
                <MobileNavLink path="/emergency" label={t('nav.emergency')} isActive={isActive('/emergency')} onClick={() => { navigate('/emergency'); setMobileMenuOpen(false); }} />
              </>
            )}

            <div className="pt-3 border-t border-border/30 flex items-center justify-between">
              <LanguageSelector />
              {isAuthenticated ? (
                <Button 
                  onClick={() => {
                    logout();
                    navigate('/');
                    setMobileMenuOpen(false);
                  }}
                  variant="outline"
                  size="sm"
                  className="border-destructive/50 text-destructive hover:bg-destructive hover:text-destructive-foreground rounded-full"
                >
                  {t('nav.logout')}
                </Button>
              ) : (
                <Button 
                  onClick={() => {
                    navigate('/login');
                    setMobileMenuOpen(false);
                  }}
                  size="sm"
                  className="bg-gradient-to-r from-primary to-accent hover:opacity-90 text-primary-foreground font-medium px-5 rounded-full"
                >
                  {t('nav.getStarted')}
                </Button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Spacer for fixed nav */}
      <div className="h-24" />
    </>
  );
};

const MobileNavLink = ({ 
  label, 
  isActive, 
  onClick 
}: { 
  path: string; 
  label: string; 
  isActive: boolean; 
  onClick: () => void; 
}) => (
  <button
    onClick={onClick}
    className={cn(
      "w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
      isActive
        ? "bg-primary/10 text-primary"
        : "text-foreground/70 hover:bg-muted hover:text-foreground"
    )}
  >
    {label}
  </button>
);

export default Navigation;
