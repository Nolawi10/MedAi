import { Button } from "@/components/ui/button";
import { useNavigate, useLocation } from "react-router-dom";
import LanguageSelector from "./LanguageSelector";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { 
  Home, 
  Stethoscope, 
  BookOpen, 
  Phone, 
  Users, 
  LogIn, 
  LogOut, 
  Sparkles,
  Zap,
  Shield,
  Activity
} from "lucide-react";
import tenaLogo from "@/assets/tena-logo.png";
import { cn } from "@/lib/utils";

const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useLanguage();
  const { isAuthenticated, logout } = useAuth();

  const isActive = (path: string) => location.pathname === path;

  const NavLink = ({ 
    path, 
    icon: Icon, 
    label 
  }: { 
    path: string; 
    icon: React.ElementType; 
    label: string;
  }) => {
    const active = isActive(path);
    return (
      <button
        onClick={() => navigate(path)}
        className={cn(
          "relative group flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300",
          active 
            ? "text-primary-foreground" 
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        {/* Active background with glow */}
        {active && (
          <div className="absolute inset-0 bg-gradient-glow rounded-xl opacity-90 shadow-glow animate-pulse-glow" />
        )}
        
        {/* Hover effect */}
        <div className={cn(
          "absolute inset-0 rounded-xl transition-all duration-300",
          !active && "bg-primary/0 group-hover:bg-primary/10 group-hover:shadow-soft"
        )} />
        
        {/* Content */}
        <div className="relative flex items-center gap-2">
          <Icon className={cn(
            "w-4 h-4 transition-transform duration-300",
            active && "drop-shadow-lg",
            !active && "group-hover:scale-110"
          )} />
          <span className="hidden lg:inline">{label}</span>
        </div>
        
        {/* Animated underline for active */}
        {active && (
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-gradient-glow rounded-full shadow-neon" />
        )}
      </button>
    );
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      {/* Glassmorphism background */}
      <div className="absolute inset-0 bg-card/70 backdrop-blur-2xl" />
      
      {/* Animated gradient border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-glow opacity-50 animate-gradient-shift bg-[length:200%_100%]" />
      
      {/* Subtle top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="relative container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-3 hover:opacity-90 transition-all group"
          >
            {/* Logo container with glow effect */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-glow rounded-xl blur-lg opacity-0 group-hover:opacity-60 transition-opacity duration-500" />
              <div className="relative w-11 h-11 rounded-xl overflow-hidden bg-gradient-nav border border-primary/20 p-1.5 group-hover:scale-105 group-hover:border-primary/40 transition-all duration-300 shadow-soft">
                <img 
                  src={tenaLogo} 
                  alt="Med AI Logo" 
                  className="w-full h-full object-contain drop-shadow-sm"
                />
              </div>
            </div>
            
            {/* Brand text */}
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-bold bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">Med</span>
              <span className="text-xl font-bold bg-gradient-glow bg-clip-text text-transparent bg-[length:200%_100%] animate-gradient-shift">AI</span>
              <div className="relative">
                <Sparkles className="w-4 h-4 text-accent animate-float" />
                <div className="absolute inset-0 blur-sm">
                  <Sparkles className="w-4 h-4 text-accent opacity-50" />
                </div>
              </div>
            </div>
          </button>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-1 bg-background/50 rounded-2xl p-1.5 border border-border/50 shadow-soft backdrop-blur-sm">
            <NavLink path="/" icon={Home} label={t('nav.home')} />
            
            {isAuthenticated && (
              <>
                <NavLink path="/symptom-checker" icon={Stethoscope} label={t('nav.symptomChecker')} />
                <NavLink path="/remedies" icon={BookOpen} label={t('nav.resources')} />
                <NavLink path="/emergency" icon={Phone} label={t('nav.emergency')} />
              </>
            )}
            
            <NavLink path="/about" icon={Users} label={t('nav.about')} />
          </div>

          {/* Right Side - Status & Actions */}
          <div className="flex items-center gap-3">
            {/* Status indicators (when authenticated) */}
            {isAuthenticated && (
              <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-primary/5 rounded-full border border-primary/20">
                <div className="flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-primary" />
                  <span className="text-xs text-muted-foreground">Protected</span>
                </div>
                <div className="w-px h-4 bg-border" />
                <div className="flex items-center gap-1">
                  <Activity className="w-3.5 h-3.5 text-accent animate-pulse" />
                  <span className="text-xs text-accent font-medium">Online</span>
                </div>
              </div>
            )}

            <LanguageSelector />
            
            {isAuthenticated ? (
              <Button 
                onClick={() => {
                  logout();
                  navigate('/');
                }}
                variant="ghost"
                className="relative group text-destructive hover:text-destructive hover:bg-destructive/10 rounded-xl overflow-hidden"
                size="sm"
              >
                <div className="absolute inset-0 bg-destructive/0 group-hover:bg-destructive/10 transition-colors duration-300" />
                <LogOut className="w-4 h-4 md:mr-1.5 relative" />
                <span className="hidden md:inline relative">{t('nav.logout')}</span>
              </Button>
            ) : (
              <Button 
                onClick={() => navigate('/login')}
                className="relative group rounded-xl overflow-hidden bg-gradient-glow hover:shadow-glow transition-all duration-300 border-0"
                size="sm"
              >
                {/* Shimmer effect */}
                <div className="absolute inset-0 bg-shimmer bg-[length:200%_100%] animate-shimmer opacity-30" />
                
                <Zap className="w-4 h-4 md:mr-1.5 relative" />
                <span className="hidden md:inline relative font-semibold">{t('nav.getStarted')}</span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
