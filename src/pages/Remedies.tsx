import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Navigation from "@/components/Navigation";
import { useLanguage } from "@/contexts/LanguageContext";
import { Leaf, Search } from "lucide-react";
import { useState } from "react";
import remediesImage from "@/assets/remedies-herbs.jpg";

const remediesData = [
  {
    name: "Eucalyptus (Bahir Zaf)",
    amharic: "ባህር ዛፍ",
    uses: ["Respiratory issues", "Cold & flu", "Congestion"],
    preparation: "Boil leaves in water, inhale steam or drink as tea",
    category: "Respiratory",
    emoji: "🌿"
  },
  {
    name: "Fenugreek (Abish)",
    amharic: "አብሽ",
    uses: ["Digestive health", "Blood sugar", "Lactation"],
    preparation: "Soak seeds overnight, drink water or grind into powder",
    category: "Digestive",
    emoji: "🫘"
  },
  {
    name: "Ginger (Zingibil)",
    amharic: "ዝንጅብል",
    uses: ["Nausea", "Inflammation", "Pain relief"],
    preparation: "Slice fresh ginger, boil in water, add honey",
    category: "General Health",
    emoji: "🫚"
  },
  {
    name: "Garlic (Nech Shinkurt)",
    amharic: "ነጭ ሽንኩርት",
    uses: ["Immunity", "Heart health", "Infections"],
    preparation: "Crush raw garlic, mix with honey or consume directly",
    category: "Immunity",
    emoji: "🧄"
  },
  {
    name: "Moringa (Shiferaw)",
    amharic: "ሺፈራው",
    uses: ["Nutrition", "Energy", "Anti-inflammatory"],
    preparation: "Dry leaves and grind to powder, mix with food or tea",
    category: "Nutrition",
    emoji: "🌱"
  },
  {
    name: "Ethiopian Rue (Tenadam)",
    amharic: "ጤናዳም",
    uses: ["Digestive aid", "Flavor", "Traditional ceremonies"],
    preparation: "Add seeds to coffee or use as spice in cooking",
    category: "Digestive",
    emoji: "🌾"
  },
  {
    name: "Turmeric (Ird)",
    amharic: "እርድ",
    uses: ["Anti-inflammatory", "Joint pain", "Wound healing"],
    preparation: "Mix powder with warm milk or apply paste to wounds",
    category: "Pain Relief",
    emoji: "🟡"
  },
  {
    name: "Black Seed (Tikur Azmud)",
    amharic: "ጥቁር አዝሙድ",
    uses: ["Immune boost", "Allergies", "Asthma"],
    preparation: "Grind seeds, mix with honey, take daily",
    category: "Immunity",
    emoji: "⚫"
  },
  {
    name: "Neem (Kinina)",
    amharic: "ኪኒና",
    uses: ["Skin conditions", "Infections", "Dental health"],
    preparation: "Boil leaves for tea or use as mouthwash",
    category: "Skin & Dental",
    emoji: "🍃"
  },
  {
    name: "Aloe Vera (Eret)",
    amharic: "እረት",
    uses: ["Burns", "Digestive issues", "Skin care"],
    preparation: "Extract gel from leaves, apply topically or consume",
    category: "Skin Health",
    emoji: "🌵"
  },
  {
    name: "Cinnamon (Kerefa)",
    amharic: "ቀረፋ",
    uses: ["Blood sugar", "Circulation", "Digestion"],
    preparation: "Add powder to tea or food",
    category: "Metabolic",
    emoji: "🟤"
  },
  {
    name: "Lemon (Lomi)",
    amharic: "ሎሚ",
    uses: ["Vitamin C", "Detox", "Immunity"],
    preparation: "Squeeze in warm water, drink in morning",
    category: "Immunity",
    emoji: "🍋"
  },
  {
    name: "Honey (Mar)",
    amharic: "ማር",
    uses: ["Cough", "Wound healing", "Energy"],
    preparation: "Consume directly or mix with warm water/tea",
    category: "General Health",
    emoji: "🍯"
  },
  {
    name: "Flax Seeds (Telba)",
    amharic: "ተልባ",
    uses: ["Digestion", "Heart health", "Omega-3"],
    preparation: "Grind and mix with food or soak overnight",
    category: "Digestive",
    emoji: "🌰"
  },
  {
    name: "Papaya (Papaya)",
    amharic: "ፓፓያ",
    uses: ["Digestion", "Parasites", "Skin health"],
    preparation: "Eat ripe fruit or use seeds for parasites",
    category: "Digestive",
    emoji: "🥭"
  },
  {
    name: "Coffee Leaves (Kuti)",
    amharic: "ቁጥ",
    uses: ["Energy", "Mental clarity", "Antioxidants"],
    preparation: "Brew leaves as tea",
    category: "Energy",
    emoji: "☕"
  }
];

const Remedies = () => {
  const [search, setSearch] = useState("");
  const { t } = useLanguage();

  const filteredRemedies = remediesData.filter(remedy =>
    remedy.name.toLowerCase().includes(search.toLowerCase()) ||
    remedy.amharic.includes(search) ||
    remedy.uses.some(use => use.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <Leaf className="w-16 h-16 text-primary mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {t('remedies.title')}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('remedies.subtitle')}
          </p>
        </div>

        {/* Hero Image */}
        <div className="mb-12 rounded-2xl overflow-hidden shadow-elevated max-w-4xl mx-auto">
          <img 
            src={remediesImage} 
            alt="Ethiopian medicinal herbs" 
            className="w-full h-64 object-cover"
          />
        </div>

        {/* Search */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder={t('remedies.search')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Remedies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {filteredRemedies.map((remedy, index) => (
            <Card 
              key={index}
              className="p-6 bg-gradient-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start gap-3 mb-4">
                <span className="text-4xl">{remedy.emoji}</span>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-1">{remedy.name}</h3>
                  <p className="text-2xl text-muted-foreground">{remedy.amharic}</p>
                </div>
              </div>

              <div className="mb-4">
                <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                  {remedy.category}
                </span>
              </div>

              <div className="space-y-3">
                <div>
                  <h4 className="text-sm font-semibold mb-2 text-muted-foreground">{t('remedies.usedFor')}</h4>
                  <div className="flex flex-wrap gap-2">
                    {remedy.uses.map((use, i) => (
                      <span 
                        key={i}
                        className="text-xs px-2 py-1 bg-secondary/20 text-secondary-foreground rounded"
                      >
                        {use}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold mb-2 text-muted-foreground">{t('remedies.preparation')}</h4>
                  <p className="text-sm">{remedy.preparation}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {filteredRemedies.length === 0 && (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">
              {t('remedies.noResults')}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Remedies;
