import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Navigation from "@/components/Navigation";
import { useLanguage } from "@/contexts/LanguageContext";
import { Leaf, Search, Book, X, Clock, AlertTriangle, CheckCircle } from "lucide-react";
import { useState } from "react";
import remediesImage from "@/assets/remedies-herbs.jpg";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const remediesData = [
  {
    name: "Eucalyptus (Bahir Zaf)",
    amharic: "ባህር ዛፍ",
    uses: ["Respiratory issues", "Cold & flu", "Congestion"],
    preparation: "Boil leaves in water, inhale steam or drink as tea",
    category: "Respiratory",
    emoji: "🌿",
    image: "https://images.unsplash.com/photo-1610296669228-602fa827fc1f?w=400&h=300&fit=crop",
    detailedInfo: "Eucalyptus has been used in Ethiopian traditional medicine for centuries. The leaves contain powerful compounds that help clear airways and fight infections. Best used fresh or dried for maximum effectiveness.",
    history: "Eucalyptus was introduced to Ethiopia in the late 19th century and quickly became an essential part of traditional medicine. Emperor Menelik II promoted its cultivation throughout the highlands.",
    scientificBenefits: ["Contains eucalyptol which has anti-inflammatory properties", "Natural decongestant", "Antimicrobial effects proven in studies"],
    dosage: "For tea: 2-3 leaves per cup, steep for 10 minutes. For steam inhalation: handful of leaves in boiling water, inhale for 5-10 minutes.",
    warnings: ["Not recommended for children under 3", "May interact with diabetes medications", "Avoid during pregnancy"]
  },
  {
    name: "Fenugreek (Abish)",
    amharic: "አብሽ",
    uses: ["Digestive health", "Blood sugar", "Lactation"],
    preparation: "Soak seeds overnight, drink water or grind into powder",
    category: "Digestive",
    emoji: "🫘",
    image: "https://images.unsplash.com/photo-1599639957043-f3aa5c986398?w=400&h=300&fit=crop",
    detailedInfo: "Fenugreek seeds are a staple in Ethiopian cuisine and medicine. Rich in fiber and nutrients, they help regulate blood sugar and support digestive health. Traditionally used by nursing mothers to increase milk production.",
    history: "Fenugreek has been cultivated in Ethiopia for over 3,000 years. It's a key ingredient in berbere spice and has deep roots in traditional healing practices.",
    scientificBenefits: ["Contains soluble fiber that helps lower blood sugar", "Rich in iron and protein", "Contains compounds that may increase breast milk production"],
    dosage: "1-2 teaspoons of seeds soaked overnight. Drink the water and eat the seeds in the morning. Can also be ground and added to food.",
    warnings: ["May lower blood sugar significantly", "Can cause uterine contractions - avoid during pregnancy", "May interfere with blood thinners"]
  },
  {
    name: "Ginger (Zingibil)",
    amharic: "ዝንጅብል",
    uses: ["Nausea", "Inflammation", "Pain relief"],
    preparation: "Slice fresh ginger, boil in water, add honey",
    category: "General Health",
    emoji: "🫚",
    image: "https://images.unsplash.com/photo-1615485500834-bc10199bc768?w=400&h=300&fit=crop",
    detailedInfo: "Ginger is widely used across Ethiopia for its powerful anti-inflammatory properties. Fresh ginger tea is a common remedy for stomach issues and is often combined with honey for enhanced benefits.",
    history: "Ginger has been traded along Ethiopian trade routes for millennia. It became integrated into local medicine through ancient connections with Arabian and Indian traders.",
    scientificBenefits: ["Contains gingerol with anti-inflammatory effects", "Effective against nausea and motion sickness", "May reduce muscle pain and soreness"],
    dosage: "For tea: 1-2 inches of fresh ginger per cup. Can be consumed 2-3 times daily. For nausea: small piece of raw ginger can be chewed.",
    warnings: ["May interact with blood thinners", "High doses may cause heartburn", "Consult doctor if you have gallbladder issues"]
  },
  {
    name: "Garlic (Nech Shinkurt)",
    amharic: "ነጭ ሽንኩርት",
    uses: ["Immunity", "Heart health", "Infections"],
    preparation: "Crush raw garlic, mix with honey or consume directly",
    category: "Immunity",
    emoji: "🧄",
    image: "https://images.unsplash.com/photo-1588521963359-a8f62d15d93c?w=400&h=300&fit=crop",
    detailedInfo: "Raw garlic is considered one of nature's most powerful antibiotics. Ethiopian tradition recommends consuming it with honey to boost immunity and fight infections naturally.",
    history: "Garlic has been used in Ethiopian medicine since ancient times. It's believed to ward off evil spirits and illness, often hung in homes for protection.",
    scientificBenefits: ["Contains allicin with antimicrobial properties", "May lower blood pressure and cholesterol", "Boosts immune cell function"],
    dosage: "1-2 raw cloves daily, crushed and left to sit for 10 minutes before consuming. Best taken with honey or food to reduce stomach irritation.",
    warnings: ["May cause bad breath and body odor", "Can interact with blood thinning medications", "Avoid before surgery"]
  },
  {
    name: "Moringa (Shiferaw)",
    amharic: "ሺፈራው",
    uses: ["Nutrition", "Energy", "Anti-inflammatory"],
    preparation: "Dry leaves and grind to powder, mix with food or tea",
    category: "Nutrition",
    emoji: "🌱",
    image: "https://images.unsplash.com/photo-1517191434949-5e90cd67d2b6?w=400&h=300&fit=crop",
    detailedInfo: "Known as the 'miracle tree', Moringa grows abundantly in Ethiopia. Every part is nutritious, with leaves containing more vitamin C than oranges and more calcium than milk. A true superfood.",
    history: "Moringa has been grown in the Ethiopian lowlands for centuries. It's often planted around homes and used as a 'living fence' while providing nutrition and medicine.",
    scientificBenefits: ["Contains all 9 essential amino acids", "High in antioxidants including quercetin", "May help lower blood sugar levels"],
    dosage: "1-2 teaspoons of dried leaf powder daily. Can be added to smoothies, soups, or taken as tea.",
    warnings: ["May interact with thyroid medications", "Root and bark should be avoided during pregnancy", "Start with small doses to assess tolerance"]
  },
  {
    name: "Ethiopian Rue (Tenadam)",
    amharic: "ጤናዳም",
    uses: ["Digestive aid", "Flavor", "Traditional ceremonies"],
    preparation: "Add seeds to coffee or use as spice in cooking",
    category: "Digestive",
    emoji: "🌾",
    image: "https://images.unsplash.com/photo-1587735243615-c03f25aaff15?w=400&h=300&fit=crop",
    detailedInfo: "Tenadam seeds are deeply rooted in Ethiopian culture, used in coffee ceremonies and traditional cooking. The aromatic seeds aid digestion and add a unique flavor to dishes.",
    history: "Tenadam is one of the most culturally significant herbs in Ethiopia. Its name literally means 'health for Adam' and it's been used since ancient times in spiritual and medicinal practices.",
    scientificBenefits: ["Contains compounds that aid digestion", "Natural carminative properties", "May have mild sedative effects"],
    dosage: "A pinch of seeds added to coffee or food. Can be chewed after meals for digestion.",
    warnings: ["Use in moderation only", "Not recommended during pregnancy", "May cause photosensitivity in some people"]
  },
  {
    name: "Turmeric (Ird)",
    amharic: "እርድ",
    uses: ["Anti-inflammatory", "Joint pain", "Wound healing"],
    preparation: "Mix powder with warm milk or apply paste to wounds",
    category: "Pain Relief",
    emoji: "🟡",
    image: "https://images.unsplash.com/photo-1615485500634-5e7e7e27c29c?w=400&h=300&fit=crop",
    detailedInfo: "Turmeric's active compound curcumin has powerful anti-inflammatory effects. Used both internally and externally in Ethiopian medicine for joint pain and wound healing.",
    history: "Turmeric came to Ethiopia through ancient trade routes with India. It's now widely used in cooking and medicine throughout the country.",
    scientificBenefits: ["Curcumin is a potent anti-inflammatory", "May improve brain function", "Has antioxidant properties"],
    dosage: "1/2 to 1 teaspoon daily mixed with milk or food. Add black pepper to increase absorption by 2000%.",
    warnings: ["May interact with blood thinners", "High doses can cause digestive issues", "Avoid before surgery"]
  },
  {
    name: "Black Seed (Tikur Azmud)",
    amharic: "ጥቁር አዝሙድ",
    uses: ["Immune boost", "Allergies", "Asthma"],
    preparation: "Grind seeds, mix with honey, take daily",
    category: "Immunity",
    emoji: "⚫",
    image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400&h=300&fit=crop",
    detailedInfo: "Black seed oil has been called 'the seed of blessing' in traditional medicine. Rich in antioxidants, it's used to strengthen the immune system and manage respiratory conditions.",
    history: "Black seed has been used in Ethiopian and Middle Eastern medicine for over 3,000 years. Ancient texts describe it as a cure for everything except death.",
    scientificBenefits: ["Contains thymoquinone with anti-inflammatory effects", "May help with allergies and asthma", "Supports immune function"],
    dosage: "1/2 teaspoon of ground seeds or 1 teaspoon of oil daily, mixed with honey.",
    warnings: ["May lower blood pressure", "Can interact with blood thinners", "Use caution during pregnancy"]
  },
  {
    name: "Neem (Kinina)",
    amharic: "ኪኒና",
    uses: ["Skin conditions", "Infections", "Dental health"],
    preparation: "Boil leaves for tea or use as mouthwash",
    category: "Skin & Dental",
    emoji: "🍃",
    image: "https://images.unsplash.com/photo-1628252739444-dcd3e8b68471?w=400&h=300&fit=crop",
    detailedInfo: "Neem has natural antibacterial and antifungal properties. Ethiopian healers use it for skin problems and as a natural mouthwash for dental health.",
    history: "Neem trees are found throughout Ethiopia's warmer regions. Traditional healers have used every part of the tree for various ailments for generations.",
    scientificBenefits: ["Strong antibacterial and antifungal properties", "May help with acne and skin infections", "Natural insect repellent"],
    dosage: "For tea: 5-6 leaves boiled in water. For skin: paste made from crushed leaves applied topically.",
    warnings: ["Very bitter taste", "Not for internal use during pregnancy", "May affect fertility with prolonged use"]
  },
  {
    name: "Aloe Vera (Eret)",
    amharic: "እረት",
    uses: ["Burns", "Digestive issues", "Skin care"],
    preparation: "Extract gel from leaves, apply topically or consume",
    category: "Skin Health",
    emoji: "🌵",
    image: "https://images.unsplash.com/photo-1596205250168-c3a19d4e8c82?w=400&h=300&fit=crop",
    detailedInfo: "Aloe Vera grows well in Ethiopia's climate. The gel inside the leaves is used to soothe burns, heal wounds, and support digestive health when consumed.",
    history: "Aloe has been cultivated in Ethiopian gardens for centuries. It's often grown near homes for easy access to its healing gel.",
    scientificBenefits: ["Contains compounds that speed wound healing", "Moisturizes and soothes skin", "May help with constipation when taken internally"],
    dosage: "For skin: apply fresh gel directly. For digestion: 1-2 tablespoons of inner gel (yellow latex removed) mixed with juice.",
    warnings: ["Latex (yellow part) is a strong laxative", "May lower blood sugar", "Not recommended during pregnancy"]
  },
  {
    name: "Cinnamon (Kerefa)",
    amharic: "ቀረፋ",
    uses: ["Blood sugar", "Circulation", "Digestion"],
    preparation: "Add powder to tea or food",
    category: "Metabolic",
    emoji: "🟤",
    image: "https://images.unsplash.com/photo-1506073050973-af8a48e8f0c0?w=400&h=300&fit=crop",
    detailedInfo: "Cinnamon is used in Ethiopian coffee ceremonies and traditional dishes. It helps regulate blood sugar levels and improves circulation naturally.",
    history: "Cinnamon was one of the precious spices traded through Ethiopian ports for centuries. It remains an important part of traditional medicine and cuisine.",
    scientificBenefits: ["May improve insulin sensitivity", "Contains anti-inflammatory compounds", "Has antimicrobial properties"],
    dosage: "1/2 to 1 teaspoon daily added to food or drinks.",
    warnings: ["Ceylon cinnamon is safer than Cassia for regular use", "May interact with diabetes medications", "High doses can be harmful to the liver"]
  },
  {
    name: "Honey (Mar)",
    amharic: "ማር",
    uses: ["Cough", "Wound healing", "Energy"],
    preparation: "Consume directly or mix with warm water/tea",
    category: "General Health",
    emoji: "🍯",
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784570?w=400&h=300&fit=crop",
    detailedInfo: "Ethiopian honey is world-renowned for its quality. Used for centuries as a natural sweetener and medicine, it has antibacterial properties and aids in wound healing.",
    history: "Ethiopia is Africa's largest honey producer with a beekeeping tradition dating back thousands of years. Different regions produce unique varieties with distinct flavors and medicinal properties.",
    scientificBenefits: ["Natural antibacterial properties", "Effective cough suppressant", "Promotes wound healing"],
    dosage: "1-2 tablespoons daily. For coughs: mix with warm water and lemon. For wounds: apply raw honey directly.",
    warnings: ["Never give to children under 1 year", "High in natural sugars", "Diabetics should consume in moderation"]
  }
];

const Remedies = () => {
  const [search, setSearch] = useState("");
  const [selectedRemedy, setSelectedRemedy] = useState<typeof remediesData[0] | null>(null);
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
              className="overflow-hidden bg-gradient-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              onClick={() => setSelectedRemedy(remedy)}
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={remedy.image} 
                  alt={remedy.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full p-2">
                  <span className="text-3xl">{remedy.emoji}</span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-1">{remedy.name}</h3>
                    <p className="text-xl text-muted-foreground">{remedy.amharic}</p>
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

                  <Button 
                    variant="outline" 
                    className="w-full mt-4"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedRemedy(remedy);
                    }}
                  >
                    <Book className="w-4 h-4 mr-2" />
                    Read More
                  </Button>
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

        {/* Detailed Information Dialog */}
        <Dialog open={!!selectedRemedy} onOpenChange={() => setSelectedRemedy(null)}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            {selectedRemedy && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-2xl flex items-center gap-3">
                    <span className="text-4xl">{selectedRemedy.emoji}</span>
                    <div>
                      <div>{selectedRemedy.name}</div>
                      <div className="text-xl text-muted-foreground font-normal">{selectedRemedy.amharic}</div>
                    </div>
                  </DialogTitle>
                </DialogHeader>
                
                <div className="space-y-6">
                  <div className="rounded-lg overflow-hidden">
                    <img 
                      src={selectedRemedy.image} 
                      alt={selectedRemedy.name}
                      className="w-full h-64 object-cover"
                    />
                  </div>

                  <div>
                    <span className="inline-block px-3 py-1 text-sm font-medium bg-primary/10 text-primary rounded-full">
                      {selectedRemedy.category}
                    </span>
                  </div>

                  <Tabs defaultValue="overview" className="w-full">
                    <TabsList className="grid w-full grid-cols-4">
                      <TabsTrigger value="overview">Overview</TabsTrigger>
                      <TabsTrigger value="history">History</TabsTrigger>
                      <TabsTrigger value="science">Science</TabsTrigger>
                      <TabsTrigger value="usage">Usage</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="overview" className="space-y-4 mt-4">
                      <div>
                        <h3 className="text-lg font-semibold mb-3">About This Remedy</h3>
                        <p className="text-muted-foreground leading-relaxed">{selectedRemedy.detailedInfo}</p>
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold mb-3">{t('remedies.usedFor')}</h3>
                        <div className="flex flex-wrap gap-2">
                          {selectedRemedy.uses.map((use, i) => (
                            <span 
                              key={i}
                              className="text-sm px-3 py-2 bg-secondary/20 text-secondary-foreground rounded-lg"
                            >
                              {use}
                            </span>
                          ))}
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="history" className="mt-4">
                      <div>
                        <h3 className="text-lg font-semibold mb-3">Historical Background</h3>
                        <p className="text-muted-foreground leading-relaxed">{selectedRemedy.history}</p>
                      </div>
                    </TabsContent>

                    <TabsContent value="science" className="space-y-4 mt-4">
                      <div>
                        <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                          <CheckCircle className="w-5 h-5 text-primary" />
                          Scientific Benefits
                        </h3>
                        <ul className="space-y-2">
                          {selectedRemedy.scientificBenefits.map((benefit, i) => (
                            <li key={i} className="flex items-start gap-2 text-muted-foreground">
                              <span className="text-primary mt-1">•</span>
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </TabsContent>

                    <TabsContent value="usage" className="space-y-4 mt-4">
                      <div>
                        <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                          <Clock className="w-5 h-5 text-primary" />
                          {t('remedies.preparation')}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">{selectedRemedy.preparation}</p>
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold mb-3">Recommended Dosage</h3>
                        <p className="text-muted-foreground leading-relaxed">{selectedRemedy.dosage}</p>
                      </div>

                      <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
                        <h3 className="text-lg font-semibold mb-3 flex items-center gap-2 text-amber-800 dark:text-amber-200">
                          <AlertTriangle className="w-5 h-5" />
                          Warnings & Precautions
                        </h3>
                        <ul className="space-y-2">
                          {selectedRemedy.warnings.map((warning, i) => (
                            <li key={i} className="flex items-start gap-2 text-amber-800 dark:text-amber-200 text-sm">
                              <span>⚠️</span>
                              <span>{warning}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </TabsContent>
                  </Tabs>

                  <div className="bg-muted/50 rounded-lg p-4">
                    <p className="text-sm text-muted-foreground text-center">
                      Always consult with a healthcare professional before starting any new remedy, especially if you have existing health conditions or are taking medications.
                    </p>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default Remedies;
