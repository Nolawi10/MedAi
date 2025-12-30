import { Languages, ChevronDown } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";
import { useState } from "react";

const languages = [
  { code: "en" as const, name: "English", short: "EN", flag: "🇺🇸" },
  { code: "am" as const, name: "አማርኛ", short: "አማ", flag: "🇪🇹" }
];

const LanguageSelector = () => {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const currentLang = languages.find(l => l.code === language) || languages[0];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center gap-2 px-3 py-2 rounded-xl transition-all duration-300",
          "bg-gradient-nav border border-primary/20 hover:border-primary/40",
          "hover:shadow-glow group",
          isOpen && "border-primary/40 shadow-glow"
        )}
        aria-label="Change language"
      >
        <div className="relative">
          <Languages className="w-4 h-4 text-primary transition-transform duration-300 group-hover:scale-110" />
          <div className="absolute inset-0 blur-sm opacity-0 group-hover:opacity-50 transition-opacity">
            <Languages className="w-4 h-4 text-primary" />
          </div>
        </div>
        
        <span className="text-sm font-medium text-foreground">{currentLang.flag}</span>
        <span className="hidden sm:inline text-sm font-medium text-foreground">{currentLang.short}</span>
        
        <ChevronDown className={cn(
          "w-3.5 h-3.5 text-muted-foreground transition-transform duration-300",
          isOpen && "rotate-180"
        )} />
      </button>
      
      {/* Dropdown */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)}
          />
          
          {/* Dropdown menu */}
          <div className="absolute right-0 top-full mt-2 z-50 min-w-[140px] animate-fade-in">
            {/* Glassmorphism background */}
            <div className="relative bg-card/90 backdrop-blur-2xl rounded-xl border border-primary/20 shadow-elevated overflow-hidden">
              {/* Gradient top border */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-glow opacity-60" />
              
              <div className="p-1.5">
                {languages.map((lang) => {
                  const isActive = lang.code === language;
                  
                  return (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setIsOpen(false);
                      }}
                      className={cn(
                        "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200",
                        isActive 
                          ? "bg-gradient-glow text-primary-foreground shadow-glow" 
                          : "hover:bg-primary/10 text-foreground"
                      )}
                    >
                      <span className="text-base">{lang.flag}</span>
                      <span className="text-sm font-medium">{lang.name}</span>
                      
                      {isActive && (
                        <div className="ml-auto w-1.5 h-1.5 bg-accent rounded-full animate-pulse shadow-neon" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default LanguageSelector;
