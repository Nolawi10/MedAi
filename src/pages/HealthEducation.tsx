import { Card } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import MobileNav from "@/components/MobileNav";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  BookOpen, Clock, ChevronDown, ChevronUp,
  Leaf, Coffee, Heart, Apple, Bone, Baby, 
  Droplets, Brain, Sparkles, ArrowRight
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const articles = [
  {
    title: "Understanding Traditional Ethiopian Medicine",
    excerpt: "Explore the rich history of Ethiopian healing practices dating back thousands of years.",
    readTime: "5 min",
    category: "History",
    icon: BookOpen,
    color: "from-amber-500 to-orange-600",
    fullContent: `Traditional Ethiopian medicine has been practiced for over 3,000 years, deeply rooted in the country's diverse cultural heritage. The practice combines spiritual healing, herbal remedies, and community-based care.

**Key Aspects:**
• **Debtera** - Traditional healers who combine spiritual and herbal knowledge
• **Written Traditions** - Ancient manuscripts documenting medicinal plants and treatments
• **Holistic Approach** - Treatment of mind, body, and spirit as interconnected

**Historical Significance:**
Ethiopian medicine developed independently, creating unique treatments not found elsewhere. The famous rock-hewn churches of Lalibela were also centers of medical knowledge.

**Modern Integration:**
Today, over 80% of Ethiopians still rely on traditional medicine, and efforts are being made to integrate these practices with modern healthcare.`
  },
  {
    title: "The Power of Eucalyptus in Respiratory Health",
    excerpt: "Learn how Ethiopian communities have used eucalyptus for generations to treat respiratory conditions.",
    readTime: "4 min",
    category: "Remedies",
    icon: Leaf,
    color: "from-emerald-500 to-green-600",
    fullContent: `Eucalyptus, known locally as "Bahir Zaf" (ባህር ዛፍ), was introduced to Ethiopia in the late 19th century and quickly became integral to traditional medicine.

**Medicinal Uses:**
• **Steam Inhalation** - Boiling leaves to create therapeutic steam for congestion
• **Chest Rubs** - Oil extracted for topical application
• **Tea Preparation** - Mild infusions for sore throats

**Scientific Backing:**
Eucalyptol, the main compound in eucalyptus oil, has proven antimicrobial and anti-inflammatory properties. Studies confirm its effectiveness against respiratory pathogens.

**Traditional Preparation:**
1. Gather fresh eucalyptus leaves
2. Boil in water for 10-15 minutes
3. Lean over the pot with a towel covering your head
4. Inhale deeply for 5-10 minutes

**Precautions:**
Keep face at safe distance from hot steam. Not recommended for young children without supervision.`
  },
  {
    title: "Ethiopian Coffee Ceremony and Health Benefits",
    excerpt: "Discover the spiritual and health aspects of Ethiopia's famous coffee tradition.",
    readTime: "6 min",
    category: "Culture",
    icon: Coffee,
    color: "from-amber-700 to-brown-800",
    fullContent: `The Ethiopian coffee ceremony, or "Buna" (ቡና), is more than a drink—it's a spiritual and social ritual with profound health implications.

**The Ceremony:**
• **Roasting** - Green beans roasted fresh over charcoal
• **Grinding** - Traditional mortar and pestle preparation
• **Brewing** - Three rounds: Abol, Tona, and Baraka (blessing)

**Health Benefits:**
• Rich in antioxidants (chlorogenic acids)
• Improved cognitive function and alertness
• Potential protective effects against type 2 diabetes
• Social bonding reduces stress and improves mental health

**Cultural Significance:**
The ceremony brings communities together, providing mental health benefits through social connection. The incense (etan) burned during the ceremony has its own calming properties.

**Mindful Consumption:**
Unlike rushed modern coffee culture, the ceremony encourages presence and connection—a form of meditation in itself.`
  },
  {
    title: "Fasting and Health in Ethiopian Tradition",
    excerpt: "Understanding the health benefits of traditional Ethiopian Orthodox fasting practices.",
    readTime: "7 min",
    category: "Nutrition",
    icon: Heart,
    color: "from-rose-500 to-pink-600",
    fullContent: `Ethiopian Orthodox Christians observe up to 250 fasting days per year, making it one of the most extensive fasting traditions globally.

**Types of Fasting:**
• **Tsom** - Complete abstinence from animal products
• **Major Fasts** - Lent (55 days), Advent, and Apostles' Fast
• **Weekly Fasts** - Wednesdays and Fridays year-round

**Health Benefits:**
• Natural detoxification and digestive rest
• Reduced inflammation markers
• Improved insulin sensitivity
• Cardiovascular health improvements

**Traditional Fasting Foods:**
• **Shiro** - Chickpea flour stew
• **Gomen** - Collard greens
• **Misir Wot** - Red lentil stew
• **Injera** - Fermented teff flatbread

**Scientific Perspective:**
Modern research on intermittent fasting confirms many benefits that Ethiopian tradition has recognized for centuries. The plant-based nature of fasting meals provides additional nutritional benefits.`
  },
  {
    title: "Moringa: Ethiopia's Superfood",
    excerpt: "The nutritional powerhouse that grows in Ethiopian highlands and its incredible benefits.",
    readTime: "5 min",
    category: "Nutrition",
    icon: Apple,
    color: "from-lime-500 to-green-600",
    fullContent: `Moringa oleifera, known as "Shiferaw" in Amharic, is one of the most nutrient-dense plants on Earth, native to the Ethiopian highlands.

**Nutritional Profile (per 100g of leaves):**
• Vitamin A: 378% of daily value
• Vitamin C: 22% of daily value
• Calcium: More than milk
• Protein: 9g (complete amino acid profile)
• Iron: 28% of daily value

**Traditional Uses:**
• **Leaves** - Cooked as vegetables or dried for powder
• **Seeds** - Water purification and oil extraction
• **Bark** - Treatment for digestive issues
• **Flowers** - Tea for respiratory ailments

**Modern Applications:**
• Supplement for malnutrition
• Natural water purification
• Sustainable protein source
• Cosmetic and skincare products

**Growing Moringa:**
Moringa thrives in Ethiopian climate and can be grown in home gardens. A single tree can provide years of nutritional support for a family.`
  },
  {
    title: "Traditional Bone Setting Practices",
    excerpt: "Ancient Ethiopian methods of treating fractures and joint problems.",
    readTime: "8 min",
    category: "Practices",
    icon: Bone,
    color: "from-stone-500 to-gray-600",
    fullContent: `Traditional bone setters, known as "Wogesha" (ወገሻ), are highly respected practitioners in Ethiopian communities, treating fractures and dislocations using ancestral techniques.

**Training and Knowledge:**
• Skills passed down through generations
• Years of apprenticeship required
• Combination of physical and spiritual practices
• Deep anatomical knowledge gained through experience

**Treatment Methods:**
• **Manipulation** - Skilled realignment of bones
• **Splinting** - Use of local materials for immobilization
• **Herbal Applications** - Poultices to reduce swelling
• **Massage** - Techniques to improve healing

**Herbal Treatments:**
• Damakesse (ደመከሴ) - Anti-inflammatory plant
• Butter mixed with herbs for massage
• Teff chaff for bandaging

**Modern Recognition:**
Some hospitals now collaborate with traditional bone setters, recognizing their expertise in certain fracture treatments. Studies show high success rates in simple fracture healing.

**When to Seek Modern Care:**
Complex fractures, open wounds, or suspected spinal injuries should always receive modern medical attention.`
  },
  {
    title: "Herbal Remedies for Children",
    excerpt: "Safe and effective traditional remedies for common childhood ailments.",
    readTime: "6 min",
    category: "Family Health",
    icon: Baby,
    color: "from-sky-500 to-blue-600",
    fullContent: `Ethiopian mothers have relied on gentle herbal remedies for centuries to care for their children's health needs.

**Common Childhood Remedies:**

**For Colic and Digestive Issues:**
• Fennel seed tea (Insilal) - Mild and safe
• Chamomile infusion - Calming and soothing
• Warm oil massage on abdomen

**For Colds and Coughs:**
• Honey and lemon (for children over 1 year)
• Steam with eucalyptus (supervised)
• Ginger tea with honey

**For Skin Irritations:**
• Aloe vera gel - Cooling and healing
• Butter with turmeric - Traditional skin care
• Neem leaf wash - For infections

**Safety Guidelines:**
• Always use appropriate doses for age and weight
• Consult with knowledgeable elders or practitioners
• Avoid honey for infants under 1 year
• Watch for allergic reactions

**Building Immunity:**
• Breastfeeding as long as possible
• Introduction of traditional foods
• Exposure to diverse foods and environments`
  },
  {
    title: "The Role of Honey in Ethiopian Medicine",
    excerpt: "From wound healing to immunity - the medicinal uses of Ethiopian honey.",
    readTime: "5 min",
    category: "Remedies",
    icon: Droplets,
    color: "from-yellow-500 to-amber-600",
    fullContent: `Ethiopian honey, particularly the famous "White Honey" from the Tigray region, is renowned worldwide for its medicinal properties.

**Types of Ethiopian Honey:**
• **White Honey (Tigray)** - Rarest and most valuable
• **Yellow Honey** - Common variety with robust flavor
• **Red Honey** - Rich in minerals
• **Forest Honey** - Wild-harvested, diverse flora

**Medicinal Applications:**
• **Wound Healing** - Natural antibacterial properties
• **Cough Suppressant** - More effective than some OTC medicines
• **Digestive Health** - Prebiotic effects
• **Skin Care** - Face masks and treatments
• **Energy Boost** - Natural carbohydrate source

**Tej - Medicinal Honey Wine:**
Traditional honey wine (Tej) was historically used as medicine carrier, dissolving herbs for consumption.

**Quality Indicators:**
• Thickness and texture
• Crystallization patterns (natural honey crystallizes)
• Aroma of local flora
• Source and harvesting method

**Storage:**
Keep in cool, dark place. Never refrigerate. Pure honey never spoils.`
  },
  {
    title: "Mental Health in Traditional Ethiopian Practice",
    excerpt: "How Ethiopian culture addresses mental wellness through community and spirituality.",
    readTime: "9 min",
    category: "Mental Health",
    icon: Brain,
    color: "from-purple-500 to-violet-600",
    fullContent: `Ethiopian traditional approaches to mental health emphasize community support, spiritual practices, and the interconnection of mind and body.

**Traditional Understanding:**
Mental distress is often viewed holistically, considering spiritual, social, and physical factors together.

**Healing Practices:**

**Community Support (Idir):**
• Traditional support networks
• Collective mourning and celebration
• Financial and emotional safety nets
• Regular social gatherings

**Spiritual Healing:**
• Holy water (Tsebel) therapy
• Prayer and meditation
• Confession and reconciliation
• Pilgrimage to sacred sites

**Herbal Support:**
• Chamomile for anxiety
• Khat (controversial, used traditionally)
• Certain essential oils for calming

**The Coffee Ceremony as Therapy:**
The daily ritual provides:
• Dedicated time for conversation
• Sensory grounding (smell, taste, warmth)
• Community connection
• Regular routine and structure

**Modern Integration:**
Ethiopian mental health practitioners are increasingly combining traditional community-based approaches with modern psychology, creating culturally appropriate care.

**Reducing Stigma:**
Traditional frameworks can reduce mental health stigma by framing distress within familiar spiritual and community contexts.`
  }
];

const HealthEducation = () => {
  const { t } = useLanguage();
  const [expandedArticle, setExpandedArticle] = useState<number | null>(null);

  const toggleArticle = (index: number) => {
    setExpandedArticle(expandedArticle === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <MobileNav />
      
      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* Hero Section */}
        <div className="text-center mb-10 md:mb-16 animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br from-primary to-accent mb-4 md:mb-6 shadow-glow">
            <Sparkles className="w-8 h-8 md:w-10 md:h-10 text-primary-foreground" />
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-3 md:mb-4 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            {t('education.title')}
          </h1>
          <p className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
            {t('education.subtitle')}
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 max-w-6xl mx-auto">
          {articles.map((article, index) => {
            const Icon = article.icon;
            const isExpanded = expandedArticle === index;
            
            return (
              <Card 
                key={index}
                className={cn(
                  "overflow-hidden transition-all duration-500 cursor-pointer group",
                  "bg-gradient-to-br from-card via-card to-muted/30",
                  "border border-border/50 hover:border-primary/30",
                  "hover:shadow-elevated",
                  isExpanded && "lg:col-span-2 shadow-elevated border-primary/30"
                )}
                onClick={() => toggleArticle(index)}
              >
                {/* Header */}
                <div className="p-4 md:p-6">
                  <div className="flex items-start gap-3 md:gap-4">
                    {/* Icon */}
                    <div className={cn(
                      "flex-shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl",
                      "bg-gradient-to-br shadow-lg",
                      article.color,
                      "flex items-center justify-center",
                      "group-hover:scale-110 transition-transform duration-300"
                    )}>
                      <Icon className="w-6 h-6 md:w-7 md:h-7 text-white" />
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5 md:mb-2 flex-wrap">
                        <span className={cn(
                          "inline-block px-2.5 py-0.5 md:px-3 md:py-1 text-xs font-medium rounded-full",
                          "bg-gradient-to-r text-white",
                          article.color
                        )}>
                          {article.category}
                        </span>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          <span>{article.readTime}</span>
                        </div>
                      </div>
                      
                      <h3 className="text-base md:text-lg font-semibold mb-1.5 md:mb-2 group-hover:text-primary transition-colors line-clamp-2">
                        {article.title}
                      </h3>
                      
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {article.excerpt}
                      </p>
                    </div>

                    {/* Expand Icon */}
                    <div className={cn(
                      "flex-shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-full",
                      "bg-muted flex items-center justify-center",
                      "group-hover:bg-primary/10 transition-colors",
                      isExpanded && "bg-primary/10"
                    )}>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                      ) : (
                        <ChevronDown className="w-4 h-4 md:w-5 md:h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Expanded Content */}
                <div className={cn(
                  "overflow-hidden transition-all duration-500",
                  isExpanded ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
                )}>
                  <div className="px-4 md:px-6 pb-4 md:pb-6 pt-0">
                    <div className="border-t border-border/50 pt-4 md:pt-6">
                      <div className="prose prose-sm md:prose-base max-w-none dark:prose-invert">
                        {article.fullContent.split('\n\n').map((paragraph, pIndex) => {
                          if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                            return (
                              <h4 key={pIndex} className="text-base md:text-lg font-semibold mt-4 md:mt-6 mb-2 md:mb-3 text-foreground">
                                {paragraph.replace(/\*\*/g, '')}
                              </h4>
                            );
                          }
                          if (paragraph.includes('• ')) {
                            const lines = paragraph.split('\n');
                            return (
                              <ul key={pIndex} className="space-y-1.5 md:space-y-2 my-3 md:my-4">
                                {lines.map((line, lIndex) => {
                                  if (line.startsWith('• ')) {
                                    const content = line.replace('• ', '');
                                    const parts = content.split(' - ');
                                    return (
                                      <li key={lIndex} className="flex items-start gap-2 text-sm md:text-base text-muted-foreground">
                                        <ArrowRight className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                                        <span>
                                          {parts.length > 1 ? (
                                            <>
                                              <strong className="text-foreground">{parts[0]}</strong>
                                              <span> - {parts.slice(1).join(' - ')}</span>
                                            </>
                                          ) : content}
                                        </span>
                                      </li>
                                    );
                                  }
                                  if (line.startsWith('**')) {
                                    return (
                                      <h5 key={lIndex} className="text-sm md:text-base font-semibold mt-3 md:mt-4 mb-1 md:mb-2 text-foreground">
                                        {line.replace(/\*\*/g, '')}
                                      </h5>
                                    );
                                  }
                                  return null;
                                })}
                              </ul>
                            );
                          }
                          return (
                            <p key={pIndex} className="text-sm md:text-base text-muted-foreground leading-relaxed mb-3 md:mb-4">
                              {paragraph.split(/(\*\*[^*]+\*\*)/).map((part, partIndex) => {
                                if (part.startsWith('**') && part.endsWith('**')) {
                                  return <strong key={partIndex} className="text-foreground">{part.replace(/\*\*/g, '')}</strong>;
                                }
                                return part;
                              })}
                            </p>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default HealthEducation;
