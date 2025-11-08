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
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-lg border-t border-border/50 pb-safe overflow-x-auto">
      <div className={`grid gap-1 px-2 py-2 min-w-max ${isAuthenticated ? 'grid-cols-7' : 'grid-cols-2'}`}>
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={cn(
                "flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-lg transition-all duration-200",
                isActive 
                  ? "bg-primary text-primary-foreground" 
                  : "text-muted-foreground hover:text-foreground hover:bg-accent"
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-medium truncate w-full text-center">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default MobileNav;
