import { useNavigate, useLocation } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { Home, Stethoscope, Leaf, BookOpen, Apple, Phone, Users, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const MobileNav = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useLanguage();
  const { isAuthenticated } = useAuth();

  const publicNavItems = [
    { path: '/', icon: Home, label: t('nav.home') },
    { path: '/about', icon: Users, label: t('nav.about') },
  ];

  const protectedNavItems = [
    { path: '/symptom-checker', icon: Stethoscope, label: t('nav.symptomChecker') },
    { path: '/remedies', icon: Leaf, label: t('nav.remedies') },
    { path: '/nutrition', icon: Apple, label: t('nav.nutrition') },
    { path: '/education', icon: BookOpen, label: t('nav.education') },
    { path: '/emergency', icon: Phone, label: t('nav.emergency') },
  ];

  const navItems = isAuthenticated 
    ? [...publicNavItems, ...protectedNavItems]
    : publicNavItems;

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50">
      {/* Glassmorphism background */}
      <div className="absolute inset-0 bg-card/80 backdrop-blur-2xl" />
      
      {/* Animated gradient top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-glow opacity-60 animate-gradient-shift bg-[length:200%_100%]" />
      
      {/* Glow effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-12 bg-primary/10 blur-2xl -translate-y-1/2" />
      
      <div className={cn(
        "relative grid gap-1 px-2 py-2 pb-safe",
        isAuthenticated ? 'grid-cols-7' : 'grid-cols-2',
        "overflow-x-auto"
      )}>
        {navItems.map((item, index) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={cn(
                "relative flex flex-col items-center justify-center gap-1 py-2.5 px-1 rounded-xl transition-all duration-300",
                isActive 
                  ? "text-primary-foreground" 
                  : "text-muted-foreground hover:text-foreground"
              )}
              style={{
                animationDelay: `${index * 50}ms`
              }}
            >
              {/* Active background with glow */}
              {isActive && (
                <>
                  <div className="absolute inset-0 bg-gradient-glow rounded-xl opacity-90 shadow-glow" />
                  <div className="absolute inset-0 bg-gradient-glow rounded-xl blur-lg opacity-40 animate-pulse-glow" />
                </>
              )}
              
              {/* Hover effect for inactive */}
              {!isActive && (
                <div className="absolute inset-0 rounded-xl bg-primary/0 hover:bg-primary/10 transition-colors duration-300" />
              )}
              
              {/* Icon with effects */}
              <div className="relative">
                <Icon className={cn(
                  "w-5 h-5 transition-all duration-300",
                  isActive && "drop-shadow-lg scale-110"
                )} />
                
                {/* Active sparkle indicator */}
                {isActive && (
                  <Sparkles className="absolute -top-1 -right-1 w-2.5 h-2.5 text-accent animate-pulse" />
                )}
              </div>
              
              {/* Label */}
              <span className={cn(
                "text-[10px] font-medium truncate w-full text-center relative transition-all duration-300",
                isActive && "font-semibold"
              )}>
                {item.label}
              </span>
              
              {/* Active indicator dot */}
              {isActive && (
                <div className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-accent rounded-full shadow-neon animate-pulse" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default MobileNav;
