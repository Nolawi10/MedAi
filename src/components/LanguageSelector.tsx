import { Languages } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const languages = [
  { code: "en" as const, name: "English", label: "English" },
  { code: "am" as const, name: "አማርኛ", label: "Amharic" },
  { code: "om" as const, name: "Afaan Oromoo", label: "Oromo" },
  { code: "ti" as const, name: "ትግርኛ", label: "Tigrigna" }
];

const LanguageSelector = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-2">
      <Languages className="w-5 h-5 text-muted-foreground" />
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value as any)}
        className="bg-background border border-input rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer"
      >
        {languages.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {lang.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default LanguageSelector;
