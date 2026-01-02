import { useNavigate, useLocation } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { Home, Stethoscope, Leaf, BookOpen, Apple, Phone, Users } from "lucide-react";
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
    <nav className="md:hidden fixed bottom-4 left-4 right-4 z-50">
      {/* Glassmorphism container */}
      <div className={cn(
        "rounded-2xl overflow-hidden",
        "bg-background/70 backdrop-blur-xl",
        "border border-border/50",
        "shadow-elevated"
      )}>
        <div className={cn(
          "grid gap-1 px-2 py-2 pb-safe",
          isAuthenticated ? 'grid-cols-7' : 'grid-cols-2'
        )}>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={cn(
                  "relative flex flex-col items-center justify-center gap-1 py-2.5 px-1 rounded-xl transition-all duration-300",
                  isActive 
                    ? "text-primary" 
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {/* Active background */}
                {isActive && (
                  <div className="absolute inset-1 bg-primary/10 rounded-lg" />
                )}
                
                {/* Icon */}
                <div className="relative">
                  <Icon className={cn(
                    "w-5 h-5 transition-all duration-300",
                    isActive && "scale-110"
                  )} />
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
                  <div className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default MobileNav;
