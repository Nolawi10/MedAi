import { Languages } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const languages = [
  { code: "en" as const, name: "EN" },
  { code: "am" as const, name: "አማ" }
];

const LanguageSelector = () => {
  const { language, setLanguage } = useLanguage();

  const cycleLanguage = () => {
    const currentIndex = languages.findIndex(lang => lang.code === language);
    const nextIndex = (currentIndex + 1) % languages.length;
    setLanguage(languages[nextIndex].code);
  };

  return (
    <button
      onClick={cycleLanguage}
      className="flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 hover:bg-primary/20 text-foreground border border-border rounded-full transition-colors text-sm font-medium"
      aria-label="Change language"
    >
      <Languages className="w-3.5 h-3.5 text-primary" />
      <span>{language.toUpperCase()}</span>
    </button>
  );
};

export default LanguageSelector;
