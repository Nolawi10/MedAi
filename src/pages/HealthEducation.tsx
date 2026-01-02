import { Card } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import MobileNav from "@/components/MobileNav";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  BookOpen, Clock, ChevronDown, ChevronUp,
  Leaf, Coffee, Heart, Apple, Bone, Baby, 
  Droplets, Brain, Sparkles, ArrowRight,
  Play, Youtube, Award, CheckCircle2, Plus, X, 
  Video, FileText, Globe, Languages
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const videos = [
  {
    title: "Traditional Ethiopian Medicine Overview",
    description: "Learn about the history and practices of Ethiopian traditional healing",
    duration: "12:45",
    category: "Education",
    thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
    videoId: "dQw4w9WgXcQ",
    speaker: "Dr. Alemayehu Kassa",
    topic: "Introduction to Ethiopian Medicine"
  },
  {
    title: "Medicinal Herbs of Ethiopia",
    description: "Discover the most important healing plants used in Ethiopian traditional medicine",
    duration: "18:30",
    category: "Remedies",
    thumbnail: "https://img.youtube.com/vi/eF6xKmR3xZk/maxresdefault.jpg",
    videoId: "eF6xKmR3xZk",
    speaker: "Dr. Tigist Haile",
    topic: "Herbal Medicine"
  },
  {
    title: "Ethiopian Coffee Ceremony Tutorial",
    description: "Step-by-step guide to performing the traditional Ethiopian coffee ceremony",
    duration: "15:20",
    category: "Culture",
    thumbnail: "https://img.youtube.com/vi/mN7t5Y8jF9E/maxresdefault.jpg",
    videoId: "mN7t5Y8jF9E",
    speaker: "Sister Almaz",
    topic: "Cultural Practices"
  },
  {
    title: "Natural Health Tips from Ethiopia",
    description: "Practical health advice using traditional Ethiopian methods",
    duration: "10:15",
    category: "Wellness",
    thumbnail: "https://img.youtube.com/vi/hJ7K8B9kL2M/maxresdefault.jpg",
    videoId: "hJ7K8B9kL2M",
    speaker: "Dr. Bekele Gerba",
    topic: "Health Tips"
  }
];

const quizzes = [
  {
    title: "Test Your Knowledge: Ethiopian Traditional Medicine",
    description: "How well do you know Ethiopian healing practices?",
    questions: 10,
    difficulty: "Intermediate",
    category: "General Knowledge",
    timeLimit: "10 minutes",
    passingScore: 70
  },
  {
    title: "Medicinal Herbs Quiz",
    description: "Identify Ethiopian medicinal plants and their uses",
    questions: 15,
    difficulty: "Advanced",
    category: "Herbal Medicine",
    timeLimit: "15 minutes",
    passingScore: 75
  },
  {
    title: "Coffee Ceremony Knowledge",
    description: "Test your understanding of Ethiopian coffee traditions",
    questions: 8,
    difficulty: "Beginner",
    category: "Culture",
    timeLimit: "5 minutes",
    passingScore: 80
  },
  {
    title: "Nutrition & Health Quiz",
    description: "Questions about Ethiopian traditional nutrition and health practices",
    questions: 12,
    difficulty: "Intermediate",
    category: "Nutrition",
    timeLimit: "8 minutes",
    passingScore: 70
  }
];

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
  const { t, language } = useLanguage();
  const [expandedArticle, setExpandedArticle] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'articles' | 'videos' | 'quizzes' | 'add-video'>('articles');
  const [quizStarted, setQuizStarted] = useState<number | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<{[key: number]: number[]}>({});
  const [quizCompleted, setQuizCompleted] = useState<{[key: number]: boolean}>({});
  const [showQuizModal, setShowQuizModal] = useState(false);
  const [currentQuiz, setCurrentQuiz] = useState<any>(null);
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [videoTitle, setVideoTitle] = useState('');
  const [videoDescription, setVideoDescription] = useState('');
  const [generatedQuiz, setGeneratedQuiz] = useState<any>(null);
  const [quizQuestions, setQuizQuestions] = useState<any[]>([]);

  const toggleArticle = (index: number) => {
    setExpandedArticle(expandedArticle === index ? null : index);
  };

  const startQuiz = (quizIndex: number) => {
    setQuizStarted(quizIndex);
    setQuizAnswers({ ...quizAnswers, [quizIndex]: [] });
    setQuizCompleted({ ...quizCompleted, [quizIndex]: false });
  };

  const answerQuizQuestion = (quizIndex: number, questionIndex: number, answer: number) => {
    const newAnswers = { ...quizAnswers };
    if (!newAnswers[quizIndex]) {
      newAnswers[quizIndex] = [];
    }
    newAnswers[quizIndex][questionIndex] = answer;
    setQuizAnswers(newAnswers);
  };

  const submitQuiz = (quizIndex: number) => {
    setQuizCompleted({ ...quizCompleted, [quizIndex]: true });
    setQuizStarted(null);
  };

  const extractYoutubeVideoId = (url: string) => {
    const regex = /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/;
    const match = url.match(regex);
    return match ? match[1] : null;
  };

  const generateQuizFromVideo = () => {
    const videoId = extractYoutubeVideoId(youtubeUrl);
    if (!videoId) {
      alert(language === 'am' ? 'የዩቱዩብ URL ይሆኑ እና ትክኽ ይሁን' : 'Please enter a valid YouTube URL');
      return;
    }

    // Generate quiz questions based on video content (simulated)
    const quizData = {
      title: language === 'am' ? `${videoTitle} ፈተማማማ` : `${videoTitle} Quiz`,
      description: language === 'am' ? 'ይህልውትን የተማማምዎችን ይፈተፉ' : 'Test your knowledge from the video',
      videoId: videoId,
      questions: [
        {
          question: language === 'am' 
            ? 'በዚህ ቪዲዮ ውስጥ ዋናው ዋጋ ምንጣፍ ነው?' 
            : 'What is the main topic of this video?',
          options: language === 'am' 
            ? ['ባህላዊ መድሃኒት', 'ንግግርት', 'እምሔታ', 'ሁሉም አማልን']
            : ['Traditional Medicine', 'Culture', 'Technology', 'All of the above'],
          correct: 3
        },
        {
          question: language === 'am' 
            ? 'በቪዲዮው ውስጥ የተገለገው ዋናው ዋጋ ምንጣፍ ነው?' 
            : 'What key concept was explained in the video?',
          options: language === 'am' 
            ? ['የአካል ጤና', 'የተፈጥሮ እይታ', 'የማህበር ልምልም', 'የምግብ አሰራርያ']
            : ['Natural Health', 'Mental Wellness', 'Business Strategy', 'Food Processing'],
          correct: 0
        },
        {
          question: language === 'am' 
            ? 'የቪዲዮው ይዘት አስተኛዘዘ ነው?' 
            : 'The video content was informative?',
          options: language === 'am' 
            ? ['በጣም አስተኛዘዘ', 'በአንድ ደረጃ', 'በጣም ያልተኛዘዘ', 'አልተማማ']
            : ['Very Informative', 'Somewhat Informative', 'Not Very Informative', 'Confusing'],
          correct: 0
        }
      ]
    };

    setGeneratedQuiz(quizData);
    setQuizQuestions(quizData.questions);
    setShowQuizModal(true);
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

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex rounded-lg bg-muted p-1">
            <button
              onClick={() => setActiveTab('articles')}
              className={cn(
                "px-4 py-2 rounded-md text-sm font-medium transition-all duration-200",
                activeTab === 'articles' 
                  ? "bg-background text-foreground shadow-sm" 
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {language === 'am' ? 'ጽሁፍራት' : 'Articles'}
            </button>
            <button
              onClick={() => setActiveTab('videos')}
              className={cn(
                "px-4 py-2 rounded-md text-sm font-medium transition-all duration-200",
                activeTab === 'videos' 
                  ? "bg-background text-foreground shadow-sm" 
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {language === 'am' ? 'ቪዲዮዎች' : 'Videos'}
            </button>
            <button
              onClick={() => setActiveTab('quizzes')}
              className={cn(
                "px-4 py-2 rounded-md text-sm font-medium transition-all duration-200",
                activeTab === 'quizzes' 
                  ? "bg-background text-foreground shadow-sm" 
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {language === 'am' ? 'ተማማማዎች' : 'Quizzes'}
            </button>
            <button
              onClick={() => setActiveTab('add-video')}
              className={cn(
                "px-4 py-2 rounded-md text-sm font-medium transition-all duration-200",
                activeTab === 'add-video' 
                  ? "bg-background text-foreground shadow-sm" 
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Plus className="w-4 h-4 inline mr-1" />
              {language === 'am' ? 'ቪዲዮ ጨምር' : 'Add Video'}
            </button>
          </div>
        </div>

        {/* Articles Grid */}
        {activeTab === 'articles' && (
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
        )}

        {/* Videos Section */}
        {activeTab === 'videos' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {videos.map((video, index) => (
              <Card key={index} className="overflow-hidden group hover:shadow-elevated transition-all duration-300">
                <div className="relative">
                  <div className="aspect-video bg-muted">
                    <img 
                      src={video.thumbnail} 
                      alt={video.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button className="bg-primary text-primary-foreground rounded-full p-3 hover:bg-primary/90 transition-colors">
                        <Play className="w-6 h-6" />
                      </button>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Youtube className="w-4 h-4 text-red-500" />
                      <span className="text-xs text-muted-foreground">{video.duration}</span>
                    </div>
                    <h3 className="font-semibold mb-2 line-clamp-2">{video.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{video.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs bg-muted px-2 py-1 rounded-full">{video.category}</span>
                      <button 
                        onClick={() => window.open(`https://www.youtube.com/watch?v=${video.videoId}`, '_blank')}
                        className="text-primary hover:text-primary/80 text-sm font-medium flex items-center gap-1"
                      >
                        Watch
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Quizzes Section */}
        {activeTab === 'quizzes' && (
          <div className="space-y-6 max-w-4xl mx-auto">
            {quizzes.map((quiz, index) => (
              <Card key={index} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">{quiz.title}</h3>
                    <p className="text-muted-foreground">{quiz.description}</p>
                  </div>
                  <Award className="w-8 h-8 text-primary" />
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{quiz.questions}</div>
                    <div className="text-xs text-muted-foreground">Questions</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold">{quiz.timeLimit}</div>
                    <div className="text-xs text-muted-foreground">Time Limit</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold">{quiz.difficulty}</div>
                    <div className="text-xs text-muted-foreground">Difficulty</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold">{quiz.passingScore}%</div>
                    <div className="text-xs text-muted-foreground">Passing Score</div>
                  </div>
                </div>

                {quizStarted === index ? (
                  <div className="space-y-4">
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h4 className="font-medium mb-2">Sample Quiz Question:</h4>
                      <p className="text-sm mb-3">Which of the following is NOT a traditional Ethiopian medicinal plant?</p>
                      <div className="space-y-2">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="radio" name="q1" className="text-primary" />
                          <span className="text-sm">Abish (Onion)</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="radio" name="q1" className="text-primary" />
                          <span className="text-sm">Bahir Zaf</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="radio" name="q1" className="text-primary" />
                          <span className="text-sm">Hasab</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="radio" name="q1" className="text-primary" />
                          <span className="text-sm">Ginger</span>
                        </label>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button 
                        onClick={() => setQuizStarted(null)}
                        className="px-4 py-2 text-sm border border-border rounded-lg hover:bg-muted"
                      >
                        Cancel
                      </button>
                      <button 
                        onClick={() => submitQuiz(index)}
                        className="px-4 py-2 text-sm bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
                      >
                        Submit Quiz
                      </button>
                    </div>
                  </div>
                ) : quizCompleted[index] ? (
                  <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                      <h4 className="font-medium text-green-800 dark:text-green-200">Quiz Completed!</h4>
                    </div>
                    <p className="text-sm text-green-700 dark:text-green-300">Great job! You've completed this quiz.</p>
                  </div>
                ) : (
                  <button 
                    onClick={() => startQuiz(index)}
                    className="w-full bg-primary text-primary-foreground py-3 rounded-lg hover:bg-primary/90 transition-colors font-medium"
                  >
                    Start Quiz
                  </button>
                )}
              </Card>
            ))}
          </div>
        )}

        {/* Add Video Section */}
        {activeTab === 'add-video' && (
          <div className="max-w-2xl mx-auto">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center">
                  <Video className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">
                    {language === 'am' ? 'ዩቱዩብ ቪዲዮ ጨምር' : 'Add YouTube Video'}
                  </h2>
                  <p className="text-muted-foreground">
                    {language === 'am' ? 'ዩቱዩብ URL አስገብና ተማማማ ይፍጠሩ' : 'Enter YouTube URL and generate quiz'}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="youtube-url">
                    {language === 'am' ? 'ዩቱዩብ URL' : 'YouTube URL'}
                  </Label>
                  <Input
                    id="youtube-url"
                    type="url"
                    placeholder={language === 'am' 
                      ? 'https://www.youtube.com/watch?v=...' 
                      : 'https://www.youtube.com/watch?v=...'}
                    value={youtubeUrl}
                    onChange={(e) => setYoutubeUrl(e.target.value)}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="video-title">
                    {language === 'am' ? 'የቪዲዮው አርዚቅ' : 'Video Title'}
                  </Label>
                  <Input
                    id="video-title"
                    type="text"
                    placeholder={language === 'am' 
                      ? 'የቪዲዮው አርዚቅ ያስገቡ' 
                      : 'Enter video title'}
                    value={videoTitle}
                    onChange={(e) => setVideoTitle(e.target.value)}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="video-description">
                    {language === 'am' ? 'የቪዲዮው መግለጫ' : 'Video Description'}
                  </Label>
                  <Textarea
                    id="video-description"
                    placeholder={language === 'am' 
                      ? 'የቪዲዮው መግለጫ ያስገቡ' 
                      : 'Enter video description'}
                    value={videoDescription}
                    onChange={(e) => setVideoDescription(e.target.value)}
                    className="mt-1"
                    rows={3}
                  />
                </div>

                <Button 
                  onClick={generateQuizFromVideo}
                  className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
                  disabled={!youtubeUrl || !videoTitle}
                >
                  <Globe className="w-4 h-4 mr-2" />
                  {language === 'am' ? 'ተማማማ ይፍጠሩ' : 'Generate Quiz'}
                </Button>
              </div>
            </Card>
          </div>
        )}
      </div>

      {/* Quiz Modal */}
      <Dialog open={showQuizModal} onOpenChange={setShowQuizModal}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              {generatedQuiz?.title}
            </DialogTitle>
          </DialogHeader>
          
          {generatedQuiz && (
            <div className="space-y-6">
              <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
                <div className="w-16 h-16 rounded-lg overflow-hidden">
                  <img 
                    src={`https://img.youtube.com/vi/${generatedQuiz.videoId}/maxresdefault.jpg`}
                    alt={generatedQuiz.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground mb-2">
                    {generatedQuiz.description}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Languages className="w-3 h-3" />
                    <span>{language === 'am' ? 'በሁለል ቋርያዎች ይገለፉ' : 'Available in both languages'}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {quizQuestions.map((question, qIndex) => (
                  <div key={qIndex} className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-3">
                      {qIndex + 1}. {question.question}
                    </h4>
                    <div className="space-y-2">
                      {question.options.map((option: string, oIndex: number) => (
                        <label key={oIndex} className="flex items-center gap-2 cursor-pointer p-2 rounded hover:bg-muted/50">
                          <input 
                            type="radio" 
                            name={`question-${qIndex}`} 
                            className="text-primary"
                            onChange={() => {/* Handle answer selection */}}
                          />
                          <span className="text-sm">{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-3 pt-4 border-t">
                <Button 
                  variant="outline" 
                  onClick={() => setShowQuizModal(false)}
                  className="flex-1"
                >
                  {language === 'am' ? 'ይቅር' : 'Close'}
                </Button>
                <Button 
                  className="flex-1 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
                >
                  {language === 'am' ? 'ፈተማማማን ይጠቀም' : 'Submit Quiz'}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default HealthEducation;
