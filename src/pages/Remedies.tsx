import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Navigation from "@/components/Navigation";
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
  }
];

const Remedies = () => {
  const [search, setSearch] = useState("");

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
            Traditional Remedies Library
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore Ethiopian indigenous plant-based treatments with detailed preparation methods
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
              placeholder="Search remedies by name, condition, or category..."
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
                  <h4 className="text-sm font-semibold mb-2 text-muted-foreground">Used for:</h4>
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
                  <h4 className="text-sm font-semibold mb-2 text-muted-foreground">Preparation:</h4>
                  <p className="text-sm">{remedy.preparation}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {filteredRemedies.length === 0 && (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">
              No remedies found. Try a different search term.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Remedies;
