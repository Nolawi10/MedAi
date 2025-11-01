import { Button } from "@/components/ui/button";
import { Languages } from "lucide-react";
import { useState } from "react";

const languages = [
  { code: "am", name: "አማርኛ", label: "Amharic" },
  { code: "om", name: "Afaan Oromoo", label: "Oromo" },
  { code: "ti", name: "ትግርኛ", label: "Tigrigna" },
  { code: "en", name: "English", label: "English" }
];

const LanguageSelector = () => {
  const [selectedLang, setSelectedLang] = useState("en");

  return (
    <div className="flex items-center gap-2">
      <Languages className="w-5 h-5 text-muted-foreground" />
      <select
        value={selectedLang}
        onChange={(e) => setSelectedLang(e.target.value)}
        className="bg-background border border-input rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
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
