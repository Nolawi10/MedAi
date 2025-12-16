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
    scientificName: "Eucalyptus globulus",
    uses: ["Respiratory issues", "Cold & flu", "Congestion"],
    usesAmharic: ["የመተንፈሻ ችግሮች", "ጉንፋን", "ብርድ ብርድ"],
    preparation: "Boil leaves in water, inhale steam or drink as tea",
    preparationAmharic: "ቅጠሎቹን በውሃ አፍልተው፣ እንፋሎቱን ይተንፍሱ ወይም እንደ ሻይ ይጠጡ",
    category: "Respiratory",
    categoryAmharic: "የመተንፈሻ",
    emoji: "🌿",
    image: "https://images.unsplash.com/photo-1610296669228-602fa827fc1f?w=400&h=300&fit=crop",
    detailedInfo: "Eucalyptus has been used in Ethiopian traditional medicine for centuries. The leaves contain powerful compounds that help clear airways and fight infections.",
    detailedInfoAmharic: "ባህር ዛፍ በኢትዮጵያ ባህላዊ ሕክምና ለዘመናት ጥቅም ላይ ውሏል። ቅጠሎቹ የአየር መንገዶችን ለማጽዳት እና ኢንፌክሽኖችን ለመዋጋት የሚረዱ ኃይለኛ ውህዶችን ይዘዋል።",
    history: "Eucalyptus was introduced to Ethiopia in the late 19th century and quickly became essential in traditional medicine. Emperor Menelik II promoted its cultivation.",
    historyAmharic: "ባህር ዛፍ በ19ኛው ክፍለ ዘመን መጨረሻ ወደ ኢትዮጵያ የገባ ሲሆን በባህላዊ ሕክምና አስፈላጊ ሆኗል። ንጉሠ ነገሥት ምኒልክ ዳግማዊ ልማቱን አበረታተዋል።",
    scientificBenefits: ["Contains eucalyptol with anti-inflammatory properties", "Natural decongestant", "Antimicrobial effects"],
    dosage: "For tea: 2-3 leaves per cup, steep for 10 minutes. For steam inhalation: handful of leaves in boiling water.",
    dosageAmharic: "ለሻይ: 2-3 ቅጠሎች በአንድ ኩባያ፣ ለ10 ደቂቃዎች ይቆዩ። ለእንፋሎት: በፈላ ውሃ ውስጥ እፍኝ ቅጠሎችን ይጨምሩ።",
    warnings: ["Not recommended for children under 3", "May interact with diabetes medications", "Avoid during pregnancy"]
  },
  {
    name: "Fenugreek (Abish)",
    amharic: "አብሽ",
    scientificName: "Trigonella foenum-graecum",
    uses: ["Digestive health", "Blood sugar", "Lactation", "Cold", "Cough"],
    usesAmharic: ["የምግብ መፍጫ ጤና", "የደም ስኳር", "ጡት ማጥባት", "ጉንፋን", "ሳል"],
    preparation: "Soak seeds overnight, drink water or grind into powder",
    preparationAmharic: "ዘሮቹን ሌሊቱን ሙሉ በውሃ ያጠቡ፣ ውሃውን ይጠጡ ወይም ዱቄት አድርገው ይፍጩ",
    category: "Digestive",
    categoryAmharic: "የምግብ መፍጫ",
    emoji: "🫘",
    image: "https://images.unsplash.com/photo-1599639957043-f3aa5c986398?w=400&h=300&fit=crop",
    detailedInfo: "Fenugreek seeds are a staple in Ethiopian cuisine and medicine. Rich in fiber and nutrients, they help regulate blood sugar and support digestive health.",
    detailedInfoAmharic: "የአብሽ ዘሮች በኢትዮጵያ ምግብ እና ሕክምና ውስጥ ዋና ናቸው። በፋይበር እና ንጥረ ነገሮች የበለፀጉ ሲሆኑ የደም ስኳርን ለመቆጣጠር እና የምግብ መፍጫ ጤናን ለመደገፍ ይረዳሉ።",
    history: "Fenugreek has been cultivated in Ethiopia for over 3,000 years. It's a key ingredient in berbere spice.",
    historyAmharic: "አብሽ በኢትዮጵያ ከ3,000 ዓመታት በላይ ሲለማ ቆይቷል። በበርበሬ ቅመም ውስጥ ዋና ንጥረ ነገር ነው።",
    scientificBenefits: ["Contains soluble fiber that helps lower blood sugar", "Rich in iron and protein", "May increase breast milk production"],
    dosage: "1-2 teaspoons of seeds soaked overnight. Drink the water and eat the seeds in the morning.",
    dosageAmharic: "1-2 የሻይ ማንኪያ ዘሮች ሌሊቱን ሙሉ ይጠቡ። ጠዋት ውሃውን ይጠጡ እና ዘሮቹን ይብሉ።",
    warnings: ["May lower blood sugar significantly", "Avoid during pregnancy", "May interfere with blood thinners"]
  },
  {
    name: "Ginger (Zinjibile)",
    amharic: "ዝንጅብል",
    scientificName: "Zingiber officinale",
    uses: ["Nausea", "Digestion", "Anti-inflammatory", "Pain relief"],
    usesAmharic: ["ማቅለሽለሽ", "ምግብ መፍጨት", "ብግነት መቀነስ", "ህመም ማስታገስ"],
    preparation: "Slice fresh ginger, boil in water, add honey",
    preparationAmharic: "ትኩስ ዝንጅብል ይቁረጡ፣ በውሃ ያፈሉ፣ ማር ይጨምሩ",
    category: "General Health",
    categoryAmharic: "አጠቃላይ ጤና",
    emoji: "🫚",
    image: "https://images.unsplash.com/photo-1615485500834-bc10199bc768?w=400&h=300&fit=crop",
    detailedInfo: "Ginger is widely used across Ethiopia for its powerful anti-inflammatory properties. Fresh ginger tea is a common remedy for stomach issues.",
    detailedInfoAmharic: "ዝንጅብል በኢትዮጵያ ውስጥ በሰፊው ጥቅም ላይ ይውላል። ትኩስ የዝንጅብል ሻይ ለሆድ ችግሮች የተለመደ መድሃኒት ነው።",
    history: "Ginger has been traded along Ethiopian trade routes for millennia, integrated into local medicine through ancient connections.",
    historyAmharic: "ዝንጅብል ለሺህ ዓመታት በኢትዮጵያ የንግድ መንገዶች ላይ ሲገበያይ ቆይቷል።",
    scientificBenefits: ["Contains gingerol with anti-inflammatory effects", "Effective against nausea", "May reduce muscle pain"],
    dosage: "For tea: 1-2 inches of fresh ginger per cup. Can be consumed 2-3 times daily.",
    dosageAmharic: "ለሻይ: 1-2 ኢንች ትኩስ ዝንጅብል በአንድ ኩባያ። በቀን 2-3 ጊዜ ሊጠጡ ይችላሉ።",
    warnings: ["May interact with blood thinners", "High doses may cause heartburn", "Consult doctor if you have gallbladder issues"]
  },
  {
    name: "Garlic (Nech Shinkurt)",
    amharic: "ነጭ ሽንኩርት",
    scientificName: "Allium sativum",
    uses: ["Immunity", "Heart health", "Infections", "Antibacterial"],
    usesAmharic: ["በሽታ መከላከል", "የልብ ጤና", "ኢንፌክሽኖች", "ባክቴሪያ መግደል"],
    preparation: "Crush raw garlic, mix with honey or consume directly",
    preparationAmharic: "ጥሬ ነጭ ሽንኩርት ይፍጩ፣ ከማር ጋር ይቀላቅሉ ወይም በቀጥታ ይጠቀሙ",
    category: "Immunity",
    categoryAmharic: "በሽታ መከላከል",
    emoji: "🧄",
    image: "https://images.unsplash.com/photo-1540148426945-6cf22a6b2f3f?w=400&h=300&fit=crop",
    detailedInfo: "Raw garlic is considered one of nature's most powerful antibiotics. Ethiopian tradition recommends consuming it with honey to boost immunity.",
    detailedInfoAmharic: "ጥሬ ነጭ ሽንኩርት ከተፈጥሮ በጣም ኃይለኛ አንቲባዮቲክስ አንዱ ተደርጎ ይወሰዳል።",
    history: "Garlic has been used in Ethiopian medicine since ancient times. It's believed to ward off illness.",
    historyAmharic: "ነጭ ሽንኩርት ከጥንት ጀምሮ በኢትዮጵያ ሕክምና ውስጥ ጥቅም ላይ ውሏል።",
    scientificBenefits: ["Contains allicin with antimicrobial properties", "May lower blood pressure", "Boosts immune cell function"],
    dosage: "1-2 raw cloves daily, crushed and left to sit for 10 minutes before consuming.",
    dosageAmharic: "በቀን 1-2 ጥሬ ቅርንጫፎች፣ ተፈጭተው ከመመገብ በፊት ለ10 ደቂቃዎች ይቆዩ።",
    warnings: ["May cause bad breath", "Can interact with blood thinning medications", "Avoid before surgery"]
  },
  {
    name: "Moringa (Shiferaw)",
    amharic: "ሺፈራው",
    scientificName: "Moringa oleifera",
    uses: ["Nutrition", "Energy", "Anti-inflammatory"],
    usesAmharic: ["ንጥረ ነገር", "ጉልበት", "ብግነት መቀነስ"],
    preparation: "Dry leaves and grind to powder, mix with food or tea",
    preparationAmharic: "ቅጠሎቹን ያደርቁ እና ዱቄት ይፍጩ፣ ከምግብ ወይም ከሻይ ጋር ይቀላቅሉ",
    category: "Nutrition",
    categoryAmharic: "ንጥረ ነገር",
    emoji: "🌱",
    image: "https://images.unsplash.com/photo-1622448157786-71e1d55b6d88?w=400&h=300&fit=crop",
    detailedInfo: "Known as the 'miracle tree', Moringa grows abundantly in Ethiopia. Every part is nutritious.",
    detailedInfoAmharic: "'ተዓምር ዛፍ' በመባል የሚታወቀው ሺፈራው በኢትዮጵያ በብዛት ይበቅላል።",
    history: "Moringa has been grown in the Ethiopian lowlands for centuries.",
    historyAmharic: "ሺፈራው በኢትዮጵያ ቆላማ አካባቢዎች ለዘመናት ሲለማ ቆይቷል።",
    scientificBenefits: ["Contains all 9 essential amino acids", "High in antioxidants", "May help lower blood sugar"],
    dosage: "1-2 teaspoons of dried leaf powder daily.",
    dosageAmharic: "በቀን 1-2 የሻይ ማንኪያ የደረቀ ቅጠል ዱቄት።",
    warnings: ["May interact with thyroid medications", "Root and bark should be avoided during pregnancy"]
  },
  {
    name: "Ethiopian Rue (Tenadam)",
    amharic: "ጤናዳም",
    scientificName: "Ruta chalepensis",
    uses: ["Digestive aid", "Traditional ceremonies", "Headache"],
    usesAmharic: ["የምግብ መፍጫ እርዳታ", "ባህላዊ ሥርዓቶች", "ራስ ምታት"],
    preparation: "Add seeds to coffee or use as spice in cooking",
    preparationAmharic: "ዘሮቹን ወደ ቡና ይጨምሩ ወይም በምግብ ውስጥ እንደ ቅመም ይጠቀሙ",
    category: "Digestive",
    categoryAmharic: "የምግብ መፍጫ",
    emoji: "🌾",
    image: "https://images.unsplash.com/photo-1587735243615-c03f25aaff15?w=400&h=300&fit=crop",
    detailedInfo: "Tenadam seeds are deeply rooted in Ethiopian culture, used in coffee ceremonies and traditional cooking.",
    detailedInfoAmharic: "የጤናዳም ዘሮች በኢትዮጵያ ባህል ውስጥ ሥር ሰዶዋል፣ በቡና ሥነ ሥርዓት እና በባህላዊ ምግብ ውስጥ ይጠቀማሉ።",
    history: "Tenadam is one of the most culturally significant herbs in Ethiopia. Its name literally means 'health for Adam'.",
    historyAmharic: "ጤናዳም በኢትዮጵያ ከባህላዊ እፅዋት አንዱ ነው። ስሙ በቀጥታ 'ለአዳም ጤና' ማለት ነው።",
    scientificBenefits: ["Contains compounds that aid digestion", "Natural carminative properties"],
    dosage: "A pinch of seeds added to coffee or food.",
    dosageAmharic: "ጥቂት ዘሮች ወደ ቡና ወይም ምግብ ይጨመራሉ።",
    warnings: ["Use in moderation only", "Not recommended during pregnancy"]
  },
  {
    name: "Turmeric (Ird)",
    amharic: "እርድ",
    scientificName: "Curcuma longa",
    uses: ["Anti-inflammatory", "Joint pain", "Wound healing"],
    usesAmharic: ["ብግነት መቀነስ", "የመገጣጠሚያ ህመም", "ቁስል መፈወስ"],
    preparation: "Mix powder with warm milk or apply paste to wounds",
    preparationAmharic: "ዱቄቱን ከሞቀ ወተት ጋር ይቀላቅሉ ወይም ፔስት ወደ ቁስሎች ይለጥፉ",
    category: "Pain Relief",
    categoryAmharic: "ህመም ማስታገስ",
    emoji: "🟡",
    image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=400&h=300&fit=crop",
    detailedInfo: "Turmeric's active compound curcumin has powerful anti-inflammatory effects.",
    detailedInfoAmharic: "የእርድ ንቁ ውህድ ኩርኩሚን ኃይለኛ ፀረ-ብግነት ውጤቶች አሉት።",
    history: "Turmeric came to Ethiopia through ancient trade routes with India.",
    historyAmharic: "እርድ በጥንት ከህንድ ጋር በነበሩ የንግድ መንገዶች ወደ ኢትዮጵያ መጥቷል።",
    scientificBenefits: ["Curcumin is a potent anti-inflammatory", "May improve brain function", "Has antioxidant properties"],
    dosage: "1/2 to 1 teaspoon daily mixed with milk or food. Add black pepper to increase absorption.",
    dosageAmharic: "በቀን 1/2 እስከ 1 የሻይ ማንኪያ ከወተት ወይም ምግብ ጋር ይቀላቅሉ።",
    warnings: ["May interact with blood thinners", "High doses can cause digestive issues"]
  },
  {
    name: "Black Seed (Tikur Azmud)",
    amharic: "ጥቁር አዝሙድ",
    scientificName: "Nigella sativa",
    uses: ["Immune support", "Anti-inflammatory", "Respiratory health", "Allergies"],
    usesAmharic: ["የበሽታ መከላከያ ድጋፍ", "ብግነት መቀነስ", "የመተንፈሻ ጤና", "አለርጂ"],
    preparation: "Grind seeds, mix with honey, take daily",
    preparationAmharic: "ዘሮቹን ይፍጩ፣ ከማር ጋር ይቀላቅሉ፣ በየቀኑ ይውሰዱ",
    category: "Immunity",
    categoryAmharic: "በሽታ መከላከል",
    emoji: "⚫",
    image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400&h=300&fit=crop",
    detailedInfo: "Black seed oil has been called 'the seed of blessing' in traditional medicine. Contains thymoquinone with antioxidant properties.",
    detailedInfoAmharic: "ጥቁር አዝሙድ ዘይት በባህላዊ ሕክምና 'የበረከት ዘር' ተብሏል።",
    history: "Black seed has been used in Ethiopian and Middle Eastern medicine for over 3,000 years.",
    historyAmharic: "ጥቁር አዝሙድ በኢትዮጵያ እና በመካከለኛው ምስራቅ ሕክምና ከ3,000 ዓመታት በላይ ጥቅም ላይ ውሏል።",
    scientificBenefits: ["Contains thymoquinone with anti-inflammatory effects", "May help with allergies and asthma", "Supports immune function"],
    dosage: "1/2 teaspoon of ground seeds or 1 teaspoon of oil daily, mixed with honey.",
    dosageAmharic: "በቀን 1/2 የሻይ ማንኪያ የተፈጨ ዘር ወይም 1 የሻይ ማንኪያ ዘይት ከማር ጋር።",
    warnings: ["May lower blood pressure", "Can interact with blood thinners", "Use caution during pregnancy"]
  },
  {
    name: "Neem (Kinina)",
    amharic: "ኪኒና",
    scientificName: "Azadirachta indica",
    uses: ["Skin conditions", "Infections", "Dental health"],
    usesAmharic: ["የቆዳ ሁኔታዎች", "ኢንፌክሽኖች", "የጥርስ ጤና"],
    preparation: "Boil leaves for tea or use as mouthwash",
    preparationAmharic: "ቅጠሎቹን ለሻይ ያፈሉ ወይም እንደ አፍ ማጠቢያ ይጠቀሙ",
    category: "Skin & Dental",
    categoryAmharic: "ቆዳ እና ጥርስ",
    emoji: "🍃",
    image: "https://images.unsplash.com/photo-1628252739444-dcd3e8b68471?w=400&h=300&fit=crop",
    detailedInfo: "Neem has natural antibacterial and antifungal properties.",
    detailedInfoAmharic: "ኪኒና ተፈጥሯዊ ፀረ-ባክቴሪያ እና ፀረ-ፈንገስ ባህሪያት አሉት።",
    history: "Neem trees are found throughout Ethiopia's warmer regions.",
    historyAmharic: "የኪኒና ዛፎች በኢትዮጵያ ሞቃታማ አካባቢዎች ይገኛሉ።",
    scientificBenefits: ["Strong antibacterial and antifungal properties", "May help with acne", "Natural insect repellent"],
    dosage: "For tea: 5-6 leaves boiled in water. For skin: paste made from crushed leaves.",
    dosageAmharic: "ለሻይ: 5-6 ቅጠሎች በውሃ የተፈለ። ለቆዳ: ከተፈጨ ቅጠሎች የተሰራ ፔስት።",
    warnings: ["Very bitter taste", "Not for internal use during pregnancy"]
  },
  {
    name: "Aloe Vera (Eret)",
    amharic: "እረት",
    scientificName: "Aloe vera",
    uses: ["Burns", "Digestive issues", "Skin care"],
    usesAmharic: ["ቃጠሎ", "የምግብ መፍጫ ችግሮች", "ቆዳ እንክብካቤ"],
    preparation: "Extract gel from leaves, apply topically or consume",
    preparationAmharic: "ጄል ከቅጠሎች ያውጡ፣ በቆዳ ላይ ይለጥፉ ወይም ይመገቡ",
    category: "Skin Health",
    categoryAmharic: "የቆዳ ጤና",
    emoji: "🌵",
    image: "https://images.unsplash.com/photo-1596205250168-c3a19d4e8c82?w=400&h=300&fit=crop",
    detailedInfo: "Aloe Vera grows well in Ethiopia's climate. The gel inside the leaves is used to soothe burns and heal wounds.",
    detailedInfoAmharic: "እረት በኢትዮጵያ የአየር ንብረት በደንብ ያድጋል።",
    history: "Aloe has been cultivated in Ethiopian gardens for centuries.",
    historyAmharic: "እረት በኢትዮጵያ የአትክልት ቦታዎች ለዘመናት ሲለማ ቆይቷል።",
    scientificBenefits: ["Contains compounds that speed wound healing", "Moisturizes and soothes skin"],
    dosage: "For skin: apply fresh gel directly. For digestion: 1-2 tablespoons of inner gel.",
    dosageAmharic: "ለቆዳ: ትኩስ ጄል በቀጥታ ይለጥፉ። ለምግብ መፍጫ: 1-2 የሾርባ ማንኪያ ውስጣዊ ጄል።",
    warnings: ["Latex (yellow part) is a strong laxative", "May lower blood sugar"]
  },
  {
    name: "Cinnamon (Kerefa)",
    amharic: "ቀረፋ",
    scientificName: "Cinnamomum verum",
    uses: ["Blood sugar", "Circulation", "Digestion"],
    usesAmharic: ["የደም ስኳር", "የደም ዝውውር", "ምግብ መፍጨት"],
    preparation: "Add powder to tea or food",
    preparationAmharic: "ዱቄቱን ወደ ሻይ ወይም ምግብ ይጨምሩ",
    category: "Metabolic",
    categoryAmharic: "ሜታቦሊክ",
    emoji: "🟤",
    image: "https://images.unsplash.com/photo-1506073050973-af8a48e8f0c0?w=400&h=300&fit=crop",
    detailedInfo: "Cinnamon is used in Ethiopian coffee ceremonies and traditional dishes.",
    detailedInfoAmharic: "ቀረፋ በኢትዮጵያ የቡና ሥነ ሥርዓት እና በባህላዊ ምግቦች ውስጥ ጥቅም ላይ ይውላል።",
    history: "Cinnamon was one of the precious spices traded through Ethiopian ports for centuries.",
    historyAmharic: "ቀረፋ ለዘመናት በኢትዮጵያ ወደቦች የሚገበያይ ከውድ ቅመሞች አንዱ ነበር።",
    scientificBenefits: ["May improve insulin sensitivity", "Contains anti-inflammatory compounds"],
    dosage: "1/2 to 1 teaspoon daily added to food or drinks.",
    dosageAmharic: "በቀን 1/2 እስከ 1 የሻይ ማንኪያ ወደ ምግብ ወይም መጠጦች ይጨመራል።",
    warnings: ["Ceylon cinnamon is safer than Cassia", "May interact with diabetes medications"]
  },
  {
    name: "Honey (Mar)",
    amharic: "ማር",
    scientificName: "Natural bee honey",
    uses: ["Cough", "Wound healing", "Energy"],
    usesAmharic: ["ሳል", "ቁስል መፈወስ", "ጉልበት"],
    preparation: "Consume directly or mix with warm water/tea",
    preparationAmharic: "በቀጥታ ይመገቡ ወይም ከሞቀ ውሃ/ሻይ ጋር ይቀላቅሉ",
    category: "General Health",
    categoryAmharic: "አጠቃላይ ጤና",
    emoji: "🍯",
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784570?w=400&h=300&fit=crop",
    detailedInfo: "Ethiopian honey is world-renowned for its quality. It has antibacterial properties and aids in wound healing.",
    detailedInfoAmharic: "የኢትዮጵያ ማር በጥራቱ በዓለም ዝነኛ ነው።",
    history: "Ethiopia is Africa's largest honey producer with a beekeeping tradition dating back thousands of years.",
    historyAmharic: "ኢትዮጵያ የአፍሪካ ትልቁ ማር አምራች ስትሆን ለሺህ ዓመታት የሚቆይ የንብ እርባታ ወግ አላት።",
    scientificBenefits: ["Natural antibacterial properties", "Effective cough suppressant", "Promotes wound healing"],
    dosage: "1-2 tablespoons daily. For coughs: mix with warm water and lemon.",
    dosageAmharic: "በቀን 1-2 የሾርባ ማንኪያ። ለሳል: ከሞቀ ውሃ እና ሎሚ ጋር ይቀላቅሉ።",
    warnings: ["Never give to children under 1 year", "High in natural sugars"]
  },
  {
    name: "Koseret",
    amharic: "ኮሰሬት",
    scientificName: "Lippia adoensis",
    uses: ["Digestion", "Antimicrobial", "Fever"],
    usesAmharic: ["ምግብ መፍጨት", "ፀረ-ተህዋሲያን", "ትኩሳት"],
    preparation: "Dry leaves and add to butter or use as tea",
    preparationAmharic: "ቅጠሎቹን አድርቀው ወደ ቅቤ ይጨምሩ ወይም እንደ ሻይ ይጠቀሙ",
    category: "Digestive",
    categoryAmharic: "የምግብ መፍጫ",
    emoji: "🌿",
    image: "https://images.unsplash.com/photo-1509475826633-fed577a2c71b?w=400&h=300&fit=crop",
    detailedInfo: "Koseret is an aromatic herb with green leaves and small white flowers. Contains essential oils and flavonoids with antimicrobial and digestive properties.",
    detailedInfoAmharic: "ኮሰሬት አረንጓዴ ቅጠሎች እና ትናንሽ ነጭ አበቦች ያሉት ጥሩ መዓዛ ያለው ቅጠል ነው።",
    history: "Koseret has been used in Ethiopian traditional cooking for centuries, especially in spiced butter (niter kibbeh).",
    historyAmharic: "ኮሰሬት በኢትዮጵያ ባህላዊ ምግብ ውስጥ ለዘመናት ጥቅም ላይ ውሏል፣ በተለይ በንጥር ቅቤ።",
    scientificBenefits: ["Contains essential oils with antimicrobial properties", "Aids digestion", "May help reduce fever"],
    dosage: "Add dried leaves to spiced butter or brew as tea.",
    dosageAmharic: "የደረቁ ቅጠሎችን ወደ ቅቤ ይጨምሩ ወይም እንደ ሻይ ያፍሉ።",
    warnings: ["Use in moderation", "Consult healthcare provider if pregnant"]
  },
  {
    name: "Korerima",
    amharic: "ኮረሪማ",
    scientificName: "Aframomum corrorima",
    uses: ["Digestive issues", "Stomach pain", "Infections"],
    usesAmharic: ["የምግብ መፍጫ ችግሮች", "የሆድ ህመም", "ኢንፌክሽኖች"],
    preparation: "Grind seeds and add to food or drinks",
    preparationAmharic: "ዘሮቹን ይፍጩ እና ወደ ምግብ ወይም መጠጦች ይጨምሩ",
    category: "Digestive",
    categoryAmharic: "የምግብ መፍጫ",
    emoji: "🌰",
    image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?w=400&h=300&fit=crop",
    detailedInfo: "Korerima is a perennial herb with broad green leaves and small red or green seed pods. Contains essential oils, flavonoids, and antioxidants.",
    detailedInfoAmharic: "ኮረሪማ ሰፊ አረንጓዴ ቅጠሎች እና ትናንሽ ቀይ ወይም አረንጓዴ ዘር ፍሬዎች ያሉት ዓመታዊ ቅጠል ነው።",
    history: "Korerima is endemic to Ethiopia and is a key spice in traditional Ethiopian cuisine.",
    historyAmharic: "ኮረሪማ ለኢትዮጵያ ብቻ የሚገኝ ሲሆን በባህላዊ የኢትዮጵያ ምግብ ውስጥ ዋና ቅመም ነው።",
    scientificBenefits: ["Contains essential oils with antimicrobial properties", "Rich in antioxidants", "Aids in digestion"],
    dosage: "1/4 to 1/2 teaspoon of ground seeds added to food daily.",
    dosageAmharic: "በቀን 1/4 እስከ 1/2 የሻይ ማንኪያ የተፈጨ ዘር ወደ ምግብ ይጨመራል።",
    warnings: ["Use in moderate amounts", "May cause stomach upset if consumed in excess"]
  },
  {
    name: "Dimbilal",
    amharic: "ድምቢላል",
    scientificName: "Plantago lanceolata",
    uses: ["Cough", "Sore throat", "Wound healing"],
    usesAmharic: ["ሳል", "የጉሮሮ ህመም", "ቁስል መፈወስ"],
    preparation: "Boil leaves and drink as tea or gargle",
    preparationAmharic: "ቅጠሎቹን አፍልተው እንደ ሻይ ይጠጡ ወይም ያንቃረሩ",
    category: "Respiratory",
    categoryAmharic: "የመተንፈሻ",
    emoji: "🌿",
    image: "https://images.unsplash.com/photo-1558560067-1ebc93f28f43?w=400&h=300&fit=crop",
    detailedInfo: "Dimbilal is a small herb with lance-shaped leaves and tiny greenish flowers. Contains mucilage and flavonoids with soothing and anti-inflammatory properties.",
    detailedInfoAmharic: "ድምቢላል ጦር ቅርጽ ያላቸው ቅጠሎች እና ትናንሽ አረንጓዴማ አበቦች ያሉት ትንሽ ቅጠል ነው።",
    history: "Used in Ethiopian traditional medicine for generations to treat respiratory issues.",
    historyAmharic: "በኢትዮጵያ ባህላዊ ሕክምና ለትውልዶች የመተንፈሻ ችግሮችን ለማከም ጥቅም ላይ ውሏል።",
    scientificBenefits: ["Contains mucilage that soothes irritated tissues", "Anti-inflammatory properties", "Supports wound healing"],
    dosage: "Brew 2-3 leaves in hot water for tea. For gargling: use cooled tea solution.",
    dosageAmharic: "ለሻይ 2-3 ቅጠሎችን በትኩስ ውሃ ያፍሉ። ለማንቃረር: የቀዘቀዘ ሻይ ይጠቀሙ።",
    warnings: ["Generally safe", "Consult doctor if symptoms persist"]
  },
  {
    name: "Lemon Balm",
    amharic: "ሊሞን ባልም",
    scientificName: "Melissa officinalis",
    uses: ["Stress relief", "Sleep aid", "Digestive aid"],
    usesAmharic: ["ጭንቀት ማስወገድ", "እንቅልፍ ማግኘት", "ምግብ መፍጨት"],
    preparation: "Brew fresh or dried leaves as tea",
    preparationAmharic: "ትኩስ ወይም የደረቁ ቅጠሎችን እንደ ሻይ ያፍሉ",
    category: "Mental Health",
    categoryAmharic: "የአእምሮ ጤና",
    emoji: "🍋",
    image: "https://images.unsplash.com/photo-1594893583732-a8876fe0ca63?w=400&h=300&fit=crop",
    detailedInfo: "Lemon balm is a small perennial herb with lemon-scented green leaves. Contains flavonoids and essential oils with calming properties.",
    detailedInfoAmharic: "ሊሞን ባልም የሎሚ ጠረን ያላቸው አረንጓዴ ቅጠሎች ያሉት ትንሽ ቅጠል ነው።",
    history: "Used across cultures for centuries as a calming herb.",
    historyAmharic: "ለዘመናት በተለያዩ ባህሎች እንደ ማረጋጊያ ቅጠል ጥቅም ላይ ውሏል።",
    scientificBenefits: ["Contains compounds that promote relaxation", "May improve sleep quality", "Aids digestion"],
    dosage: "1-2 cups of tea daily, especially before bedtime.",
    dosageAmharic: "በቀን 1-2 ኩባያ ሻይ፣ በተለይ ከመተኛት በፊት።",
    warnings: ["May interact with thyroid medications", "Use caution if pregnant"]
  },
  {
    name: "Spearmint (Nana)",
    amharic: "ናና",
    scientificName: "Mentha spicata",
    uses: ["Digestion", "Headache", "Relaxation"],
    usesAmharic: ["ምግብ መፍጨት", "ራስ ምታት", "መዝናናት"],
    preparation: "Brew leaves as tea or add to drinks",
    preparationAmharic: "ቅጠሎቹን እንደ ሻይ ያፍሉ ወይም ወደ መጠጦች ይጨምሩ",
    category: "Digestive",
    categoryAmharic: "የምግብ መፍጫ",
    emoji: "🌿",
    image: "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=400&h=300&fit=crop",
    detailedInfo: "Nana, or spearmint, is an aromatic herb with green serrated leaves. Contains menthol and flavonoids with soothing properties.",
    detailedInfoAmharic: "ናና ጥርስ ያላቸው አረንጓዴ ቅጠሎች ያሉት ጥሩ መዓዛ ያለው ቅጠል ነው።",
    history: "Spearmint has been cultivated and used in Ethiopian households for generations.",
    historyAmharic: "ናና ለትውልዶች በኢትዮጵያ ቤቶች ውስጥ ሲለማ እና ጥቅም ላይ ሲውል ቆይቷል።",
    scientificBenefits: ["Contains menthol for digestive relief", "May help with headaches", "Promotes relaxation"],
    dosage: "1-2 cups of tea daily or as needed.",
    dosageAmharic: "በቀን 1-2 ኩባያ ሻይ ወይም እንደ አስፈላጊነቱ።",
    warnings: ["Generally safe", "May worsen acid reflux in some people"]
  },
  {
    name: "Oregano",
    amharic: "ኦሬጋኖ",
    scientificName: "Origanum vulgare",
    uses: ["Respiratory infections", "Antimicrobial", "Digestive aid"],
    usesAmharic: ["የመተንፈሻ ኢንፌክሽኖች", "ፀረ-ተህዋሲያን", "ምግብ መፍጨት"],
    preparation: "Use as spice in cooking or brew as tea",
    preparationAmharic: "በምግብ ውስጥ እንደ ቅመም ይጠቀሙ ወይም እንደ ሻይ ያፍሉ",
    category: "Respiratory",
    categoryAmharic: "የመተንፈሻ",
    emoji: "🌿",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
    detailedInfo: "Oregano is a small perennial herb with green leaves and purple flowers. Contains essential oils, flavonoids, and antioxidants.",
    detailedInfoAmharic: "ኦሬጋኖ አረንጓዴ ቅጠሎች እና ሐምራዊ አበቦች ያሉት ትንሽ ቅጠል ነው።",
    history: "Oregano has been used in Mediterranean and Ethiopian traditional medicine.",
    historyAmharic: "ኦሬጋኖ በሜዲትራኒያን እና በኢትዮጵያ ባህላዊ ሕክምና ውስጥ ጥቅም ላይ ውሏል።",
    scientificBenefits: ["Contains carvacrol with antimicrobial properties", "Rich in antioxidants", "Supports respiratory health"],
    dosage: "Use in cooking or brew 1 teaspoon dried oregano as tea.",
    dosageAmharic: "በምግብ ውስጥ ይጠቀሙ ወይም 1 የሻይ ማንኪያ የደረቀ ኦሬጋኖ እንደ ሻይ ያፍሉ።",
    warnings: ["May interact with blood thinners", "Use in moderation during pregnancy"]
  },
  {
    name: "Coffee (Qariya)",
    amharic: "ቃሪያ / ቡና",
    scientificName: "Coffea arabica",
    uses: ["Stimulant", "Mental alertness", "Antioxidant"],
    usesAmharic: ["አነቃቂ", "የአእምሮ ንቃት", "ፀረ-ኦክሲደንት"],
    preparation: "Roast beans and brew traditionally",
    preparationAmharic: "ቡና ቆሉ እና በባህላዊ መንገድ ያዘጋጁ",
    category: "Energy",
    categoryAmharic: "ጉልበት",
    emoji: "☕",
    image: "https://images.unsplash.com/photo-1497515114583-3e5b57f7a2a0?w=400&h=300&fit=crop",
    detailedInfo: "Ethiopia is the birthplace of coffee. The plant has glossy green leaves and white fragrant flowers. Contains caffeine and antioxidants.",
    detailedInfoAmharic: "ኢትዮጵያ የቡና መገኛ ናት። ተክሉ አንጸባራቂ አረንጓዴ ቅጠሎች እና ነጭ ጥሩ መዓዛ ያላቸው አበቦች አሉት።",
    history: "Coffee was discovered in Ethiopia and has been central to Ethiopian culture for over 1,000 years.",
    historyAmharic: "ቡና በኢትዮጵያ የተገኘ ሲሆን ለ1,000 ዓመታት በኢትዮጵያ ባህል ማዕከላዊ ሆኖ ቆይቷል።",
    scientificBenefits: ["Contains caffeine for mental alertness", "Rich in antioxidants", "May protect against certain diseases"],
    dosage: "2-3 cups daily, preferably in traditional ceremony style.",
    dosageAmharic: "በቀን 2-3 ኩባያ፣ በተለይ በባህላዊ ሥነ ሥርዓት መንገድ።",
    warnings: ["May cause insomnia if consumed late", "Can increase anxiety in some people", "Limit during pregnancy"]
  },
  {
    name: "Qebericho",
    amharic: "ቀበሪቾ",
    scientificName: "Artemisia abyssinica",
    uses: ["Cough", "Cold", "Fever"],
    usesAmharic: ["ሳል", "ጉንፋን", "ትኩሳት"],
    preparation: "Boil leaves and inhale steam or drink as tea",
    preparationAmharic: "ቅጠሎቹን አፍልተው እንፋሎት ይተንፍሱ ወይም እንደ ሻይ ይጠጡ",
    category: "Respiratory",
    categoryAmharic: "የመተንፈሻ",
    emoji: "🌿",
    image: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=400&h=300&fit=crop",
    detailedInfo: "Qebericho is a tall, aromatic herb with silvery-green, feathery leaves and small yellow flowers. Contains essential oils and flavonoids.",
    detailedInfoAmharic: "ቀበሪቾ ብርማ-አረንጓዴ ላባ ቅርጽ ያላቸው ቅጠሎች እና ትናንሽ ቢጫ አበቦች ያሉት ረዥም ጥሩ መዓዛ ያለው ቅጠል ነው።",
    history: "Indigenous to Ethiopia and used in traditional medicine for respiratory ailments.",
    historyAmharic: "ለኢትዮጵያ ተወላጅ ሲሆን በባህላዊ ሕክምና ለመተንፈሻ ችግሮች ጥቅም ላይ ይውላል።",
    scientificBenefits: ["Contains essential oils with antibacterial properties", "May help reduce fever", "Supports respiratory health"],
    dosage: "Brew as tea or use for steam inhalation 2-3 times daily.",
    dosageAmharic: "እንደ ሻይ ያፍሉ ወይም ለእንፋሎት መተንፈስ በቀን 2-3 ጊዜ ይጠቀሙ።",
    warnings: ["Not recommended during pregnancy", "Use in moderation"]
  },
  {
    name: "Khat (Qerefa)",
    amharic: "ጫት / ቀረፋ",
    scientificName: "Catha edulis",
    uses: ["Fatigue relief", "Stimulant", "Mood enhancer"],
    usesAmharic: ["ድካም ማስወገድ", "አነቃቂ", "ስሜት ማሻሻል"],
    preparation: "Chew fresh leaves",
    preparationAmharic: "ትኩስ ቅጠሎችን ይኘው",
    category: "Energy",
    categoryAmharic: "ጉልበት",
    emoji: "🌱",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop",
    detailedInfo: "Khat is a small evergreen shrub with glossy green leaves and small white flowers. Contains alkaloids with stimulant properties.",
    detailedInfoAmharic: "ጫት አንጸባራቂ አረንጓዴ ቅጠሎች እና ትናንሽ ነጭ አበቦች ያሉት ትንሽ ዓመታዊ ቁጥቋጦ ነው።",
    history: "Khat has been used in the Horn of Africa for centuries, particularly in social gatherings.",
    historyAmharic: "ጫት በአፍሪካ ቀንድ ውስጥ ለዘመናት ጥቅም ላይ ውሏል፣ በተለይ በማህበራዊ ስብሰባዎች።",
    scientificBenefits: ["Contains cathinone with stimulant effects", "May improve alertness temporarily"],
    dosage: "Traditional use varies. Consult local guidance.",
    dosageAmharic: "ባህላዊ አጠቃቀም ይለያያል። የአካባቢ መመሪያ ያማክሩ።",
    warnings: ["Can be habit-forming", "May cause insomnia and anxiety", "Legal status varies by country"]
  },
  {
    name: "Flax Seeds (Telba)",
    amharic: "ተልባ",
    scientificName: "Linum usitatissimum",
    uses: ["Heart health", "Digestion", "Anti-inflammatory"],
    usesAmharic: ["የልብ ጤና", "ምግብ መፍጨት", "ብግነት መቀነስ"],
    preparation: "Grind seeds and add to food or drinks",
    preparationAmharic: "ዘሮቹን ይፍጩ እና ወደ ምግብ ወይም መጠጦች ይጨምሩ",
    category: "Heart Health",
    categoryAmharic: "የልብ ጤና",
    emoji: "🌾",
    image: "https://images.unsplash.com/photo-1622621746668-59fb299bc4d7?w=400&h=300&fit=crop",
    detailedInfo: "Telba is an annual herb with slender stems and blue flowers. Seeds are rich in omega-3 fatty acids and lignans.",
    detailedInfoAmharic: "ተልባ ቀጫጭን ግንዶች እና ሰማያዊ አበቦች ያሉት ዓመታዊ ቅጠል ነው። ዘሮቹ በኦሜጋ-3 ስብ አሲድ የበለጸጉ ናቸው።",
    history: "Telba has been cultivated in Ethiopia for thousands of years for food and oil.",
    historyAmharic: "ተልባ ለሺህ ዓመታት በኢትዮጵያ ለምግብ እና ለዘይት ሲለማ ቆይቷል።",
    scientificBenefits: ["Rich in omega-3 fatty acids", "High in fiber for digestive health", "Contains lignans with antioxidant properties"],
    dosage: "1-2 tablespoons of ground seeds daily added to food.",
    dosageAmharic: "በቀን 1-2 የሾርባ ማንኪያ የተፈጨ ዘር ወደ ምግብ ይጨምሩ።",
    warnings: ["Drink plenty of water when consuming", "May interact with blood thinners"]
  },
  {
    name: "Sycamore Fig (YeDuba Fere)",
    amharic: "የዱባ ፍሬ",
    scientificName: "Ficus sycomorus",
    uses: ["Digestion", "Wound healing", "Antimicrobial"],
    usesAmharic: ["ምግብ መፍጨት", "ቁስል መፈወስ", "ፀረ-ተህዋሲያን"],
    preparation: "Use fruit or bark as poultice or consume fruit",
    preparationAmharic: "ፍራፍሬውን ወይም ልጣጩን እንደ ማሰሪያ ይጠቀሙ ወይም ፍራፍሬውን ይመገቡ",
    category: "Digestive",
    categoryAmharic: "የምግብ መፍጫ",
    emoji: "🌳",
    image: "https://images.unsplash.com/photo-1509587584298-0f3b3a3a1797?w=400&h=300&fit=crop",
    detailedInfo: "YeDuba Fere is a large tree with broad green leaves and fig-like fruits. Contains flavonoids, tannins, and latex.",
    detailedInfoAmharic: "የዱባ ፍሬ ሰፊ አረንጓዴ ቅጠሎች እና የበለስ መሰል ፍራፍሬዎች ያሉት ትልቅ ዛፍ ነው።",
    history: "The sycamore fig is one of the oldest trees mentioned in Ethiopian history.",
    historyAmharic: "የዱባ ፍሬ ዛፍ በኢትዮጵያ ታሪክ ውስጥ ከተጠቀሱት ጥንታዊ ዛፎች አንዱ ነው።",
    scientificBenefits: ["Contains compounds with antimicrobial properties", "Latex may aid wound healing", "Fruit is nutritious"],
    dosage: "Consume ripe fruit or apply latex to wounds topically.",
    dosageAmharic: "የበሰለ ፍራፍሬ ይመገቡ ወይም ላቴክስ በቁስሎች ላይ ይለጥፉ።",
    warnings: ["Latex may cause skin irritation in some people", "Ensure fruit is ripe before consuming"]
  },
  {
    name: "Sweet Basil (YeEnsilal Zer)",
    amharic: "የእንስላል ዘር",
    scientificName: "Ocimum basilicum",
    uses: ["Stress relief", "Respiratory support", "Digestive aid"],
    usesAmharic: ["ጭንቀት ማስወገድ", "የመተንፈሻ ድጋፍ", "ምግብ መፍጨት"],
    preparation: "Brew leaves as tea or add seeds to drinks",
    preparationAmharic: "ቅጠሎቹን እንደ ሻይ ያፍሉ ወይም ዘሮችን ወደ መጠጦች ይጨምሩ",
    category: "Mental Health",
    categoryAmharic: "የአእምሮ ጤና",
    emoji: "🌿",
    image: "https://images.unsplash.com/photo-1518977822534-7049a61ee0c2?w=400&h=300&fit=crop",
    detailedInfo: "YeEnsilal zer is an aromatic herb with green leaves and purple-white flowers. Contains essential oils and flavonoids.",
    detailedInfoAmharic: "የእንስላል ዘር አረንጓዴ ቅጠሎች እና ሐምራዊ-ነጭ አበቦች ያሉት ጥሩ መዓዛ ያለው ቅጠል ነው።",
    history: "Basil has been grown in Ethiopian gardens for generations.",
    historyAmharic: "ባሲል ለትውልዶች በኢትዮጵያ የአትክልት ቦታዎች ሲለማ ቆይቷል።",
    scientificBenefits: ["Contains essential oils with calming properties", "May support respiratory health", "Aids digestion"],
    dosage: "1-2 cups of tea daily or add seeds to drinks.",
    dosageAmharic: "በቀን 1-2 ኩባያ ሻይ ወይም ዘሮችን ወደ መጠጦች ይጨምሩ።",
    warnings: ["Generally safe", "Use in moderation during pregnancy"]
  },
  {
    name: "Kosso (Yetibs Kitel)",
    amharic: "የጥብስ ክትል / ኮሶ",
    scientificName: "Hagenia abyssinica",
    uses: ["Intestinal worms", "Fever", "Antimicrobial"],
    usesAmharic: ["የአንጀት ትሎች", "ትኩሳት", "ፀረ-ተህዋሲያን"],
    preparation: "Dry flowers and make into powder, mix with honey",
    preparationAmharic: "አበቦቹን ያድርቁ እና ዱቄት ያድርጉ፣ ከማር ጋር ይቀላቅሉ",
    category: "Antiparasitic",
    categoryAmharic: "ፀረ-ጥገኛ",
    emoji: "🌸",
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=300&fit=crop",
    detailedInfo: "Kosso is a tall tree with compound leaves and red flowers. Contains tannins and flavonoids with anthelmintic properties.",
    detailedInfoAmharic: "ኮሶ ውህድ ቅጠሎች እና ቀይ አበቦች ያሉት ረዥም ዛፍ ነው።",
    history: "Kosso is endemic to Ethiopia and has been used for treating tapeworms for centuries.",
    historyAmharic: "ኮሶ ለኢትዮጵያ ብቻ የሚገኝ ሲሆን ለዘመናት ስጋ ትል ለማከም ጥቅም ላይ ውሏል።",
    scientificBenefits: ["Contains kosotoxin effective against tapeworms", "Has anthelmintic properties", "May reduce fever"],
    dosage: "Traditional preparation with guidance from traditional healer.",
    dosageAmharic: "ከባህላዊ ሐኪም መመሪያ ጋር ባህላዊ ዝግጅት።",
    warnings: ["Can be toxic if overdosed", "Should be used under supervision", "Not for pregnant women or children"]
  },
  {
    name: "Olive (Zeytun)",
    amharic: "ዘይቱን",
    scientificName: "Olea europaea",
    uses: ["Heart health", "Anti-inflammatory", "Cholesterol management"],
    usesAmharic: ["የልብ ጤና", "ብግነት መቀነስ", "ኮሌስትሮል መቆጣጠር"],
    preparation: "Use olive oil in cooking or consume olives",
    preparationAmharic: "የወይራ ዘይት በምግብ ውስጥ ይጠቀሙ ወይም ወይራ ይመገቡ",
    category: "Heart Health",
    categoryAmharic: "የልብ ጤና",
    emoji: "🫒",
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&h=300&fit=crop",
    detailedInfo: "Zeytun is a small evergreen tree with elongated gray-green leaves. Rich in oleuropein, antioxidants, and healthy fats.",
    detailedInfoAmharic: "ዘይቱን ረዘም ያሉ ግራጫ-አረንጓዴ ቅጠሎች ያሉት ትንሽ ዓመታዊ ዛፍ ነው።",
    history: "Olive cultivation was introduced to Ethiopia and is now grown in various regions.",
    historyAmharic: "የወይራ ልማት ወደ ኢትዮጵያ የገባ ሲሆን አሁን በተለያዩ አካባቢዎች ይለማል።",
    scientificBenefits: ["Rich in monounsaturated fats", "Contains oleuropein with anti-inflammatory properties", "May help lower cholesterol"],
    dosage: "1-2 tablespoons of olive oil daily in cooking or salads.",
    dosageAmharic: "በቀን 1-2 የሾርባ ማንኪያ የወይራ ዘይት በምግብ ውስጥ ወይም በሰላጣ።",
    warnings: ["High in calories", "Choose extra virgin for best benefits"]
  },
  {
    name: "Senafich",
    amharic: "ሰናፍጭ",
    scientificName: "Senna alexandrina",
    uses: ["Constipation", "Digestive aid", "Antimicrobial"],
    usesAmharic: ["ድርቀት", "ምግብ መፍጨት", "ፀረ-ተህዋሲያን"],
    preparation: "Brew dried leaves as tea",
    preparationAmharic: "የደረቁ ቅጠሎችን እንደ ሻይ ያፍሉ",
    category: "Digestive",
    categoryAmharic: "የምግብ መፍጫ",
    emoji: "🌿",
    image: "https://images.unsplash.com/photo-1530836176759-510f58baebf4?w=400&h=300&fit=crop",
    detailedInfo: "Senafich is a small shrub with pinnate leaves and yellow flowers. Contains anthraquinones with laxative properties.",
    detailedInfoAmharic: "ሰናፍጭ የክንፍ ቅጠሎች እና ቢጫ አበቦች ያሉት ትንሽ ቁጥቋጦ ነው።",
    history: "Used in Ethiopian traditional medicine for digestive issues.",
    historyAmharic: "በኢትዮጵያ ባህላዊ ሕክምና ለምግብ መፍጫ ችግሮች ጥቅም ላይ ይውላል።",
    scientificBenefits: ["Contains anthraquinones for laxative effect", "May have antimicrobial properties"],
    dosage: "Use sparingly as tea for constipation relief.",
    dosageAmharic: "ለድርቀት ማስታገሻ እንደ ሻይ በጥንቃቄ ይጠቀሉ።",
    warnings: ["Strong laxative - use sparingly", "Not for long-term use", "Not recommended during pregnancy"]
  },
  {
    name: "Ginseng",
    amharic: "ጂንሰንግ",
    scientificName: "Panax ginseng",
    uses: ["Fatigue", "Memory enhancement", "Stress relief"],
    usesAmharic: ["ድካም", "ማስታወስ ማሻሻል", "ጭንቀት ማስወገድ"],
    preparation: "Consume as tea or supplement",
    preparationAmharic: "እንደ ሻይ ወይም ተጨማሪ ይመገቡ",
    category: "Energy",
    categoryAmharic: "ጉልበት",
    emoji: "🌱",
    image: "https://images.unsplash.com/photo-1597714026720-8f74c62310ba?w=400&h=300&fit=crop",
    detailedInfo: "Ginseng is a perennial plant with green compound leaves and small yellowish flowers. Contains ginsenosides with adaptogenic properties.",
    detailedInfoAmharic: "ጂንሰንግ አረንጓዴ ውህድ ቅጠሎች እና ትናንሽ ቢጫማ አበቦች ያሉት ዓመታዊ ተክል ነው።",
    history: "Ginseng has been used in traditional medicine worldwide for thousands of years.",
    historyAmharic: "ጂንሰንግ በዓለም ዙሪያ በባህላዊ ሕክምና ለሺህ ዓመታት ጥቅም ላይ ውሏል።",
    scientificBenefits: ["Contains ginsenosides for energy support", "May improve cognitive function", "Has adaptogenic properties"],
    dosage: "Follow supplement directions or brew as tea.",
    dosageAmharic: "የተጨማሪ መመሪያዎችን ይከተሉ ወይም እንደ ሻይ ያፍሉ።",
    warnings: ["May interact with medications", "Not recommended for people with high blood pressure"]
  },
  {
    name: "Wild Cucumber (Qrnfud)",
    amharic: "ቅርንፍዱድ",
    scientificName: "Cucumis ficifolius",
    uses: ["Kidney health", "Inflammation", "Diuretic"],
    usesAmharic: ["የኩላሊት ጤና", "ብግነት", "ሽንት ማስወጣት"],
    preparation: "Use fruit or leaves as traditional preparation",
    preparationAmharic: "ፍራፍሬ ወይም ቅጠሎችን በባህላዊ ዝግጅት ይጠቀሉ",
    category: "Kidney Health",
    categoryAmharic: "የኩላሊት ጤና",
    emoji: "🥒",
    image: "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?w=400&h=300&fit=crop",
    detailedInfo: "Qrnfud is a creeping vine with green lobed leaves and small yellow flowers. Contains flavonoids and saponins.",
    detailedInfoAmharic: "ቅርንፍዱድ አረንጓዴ ክንፍ ያላቸው ቅጠሎች እና ትናንሽ ቢጫ አበቦች ያሉት ተንሳፋፊ ተክል ነው።",
    history: "Used in Ethiopian traditional medicine for kidney and urinary issues.",
    historyAmharic: "በኢትዮጵያ ባህላዊ ሕክምና ለኩላሊት እና የሽንት ችግሮች ጥቅም ላይ ይውላል።",
    scientificBenefits: ["May have diuretic properties", "Contains anti-inflammatory compounds"],
    dosage: "Use under guidance of traditional healer.",
    dosageAmharic: "ከባህላዊ ሐኪም መመሪያ ጋር ይጠቀሉ።",
    warnings: ["Use with caution", "Not well studied - consult healthcare provider"]
  },
  {
    name: "Onion (Shinkurt)",
    amharic: "ቀይ ሽንኩርት",
    scientificName: "Allium cepa",
    uses: ["Cold", "Cough", "Digestive issues", "Antimicrobial"],
    usesAmharic: ["ጉንፋን", "ሳል", "የምግብ መፍጫ ችግሮች", "ፀረ-ተህዋሲያን"],
    preparation: "Eat raw or cooked, or make syrup with honey",
    preparationAmharic: "ጥሬ ወይም የበሰለ ይመገቡ፣ ወይም ከማር ጋር ሲሮፕ ያዘጋጁ",
    category: "Immunity",
    categoryAmharic: "በሽታ መከላከል",
    emoji: "🧅",
    image: "https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?w=400&h=300&fit=crop",
    detailedInfo: "Shinkurt is a bulbous plant with green, hollow leaves and a strong pungent aroma. Contains sulfur compounds, flavonoids, and essential oils.",
    detailedInfoAmharic: "ሽንኩርት አረንጓዴ ባዶ ቅጠሎች እና ጠንካራ ጥሩ ሽታ ያለው አምፖል ያለው ተክል ነው።",
    history: "Onions have been cultivated and used in Ethiopian cuisine and medicine for millennia.",
    historyAmharic: "ሽንኩርት በኢትዮጵያ ምግብ እና ሕክምና ውስጥ ለሺህ ዓመታት ሲለማ እና ጥቅም ላይ ሲውል ቆይቷል።",
    scientificBenefits: ["Contains quercetin with antioxidant properties", "Sulfur compounds have antimicrobial effects", "May help reduce inflammation"],
    dosage: "Include in daily diet or make cough syrup: slice onion, layer with honey, let sit overnight.",
    dosageAmharic: "በየቀኑ በምግብ ውስጥ ያካትቱ ወይም የሳል ሲሮፕ ያዘጋጁ: ሽንኩርት ይቁረጡ፣ ከማር ጋር ያደርጉ፣ ሌሊቱን ሙሉ ይተውት።",
    warnings: ["May cause digestive upset in some people", "Raw onion can cause bad breath"]
  }
];

const Remedies = () => {
  const [search, setSearch] = useState("");
  const [selectedRemedy, setSelectedRemedy] = useState<typeof remediesData[0] | null>(null);
  const { t, language } = useLanguage();

  const filteredRemedies = remediesData.filter(remedy =>
    remedy.name.toLowerCase().includes(search.toLowerCase()) ||
    remedy.amharic.includes(search) ||
    remedy.uses.some(use => use.toLowerCase().includes(search.toLowerCase())) ||
    remedy.usesAmharic.some(use => use.includes(search))
  );

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <Leaf className="w-16 h-16 text-primary mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {language === 'am' ? 'የኢትዮጵያ ባህላዊ መድሐኒቶች' : t('remedies.title')}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {language === 'am' ? 'ከትውልድ ወደ ትውልድ የተላለፉ የጥንት የፈውስ እውቀቶችን ያግኙ' : t('remedies.subtitle')}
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
              placeholder={language === 'am' ? 'መድሐኒቶችን ይፈልጉ...' : t('remedies.search')}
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
                    <p className="text-xl text-primary font-medium">{remedy.amharic}</p>
                    <p className="text-xs text-muted-foreground italic mt-1">{remedy.scientificName}</p>
                  </div>
                </div>

                <div className="mb-4">
                  <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                    {language === 'am' ? remedy.categoryAmharic : remedy.category}
                  </span>
                </div>

                <div className="space-y-3">
                  <div>
                    <h4 className="text-sm font-semibold mb-2 text-muted-foreground">
                      {language === 'am' ? 'ጥቅሞች' : t('remedies.usedFor')}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {(language === 'am' ? remedy.usesAmharic : remedy.uses).slice(0, 3).map((use, i) => (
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
                    {language === 'am' ? 'ተጨማሪ ያንብቡ' : 'Read More'}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {filteredRemedies.length === 0 && (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">
              {language === 'am' ? 'ምንም መድሐኒት አልተገኘም። የተለየ ፍለጋ ይሞክሩ።' : 'No remedies found. Try a different search.'}
            </p>
          </div>
        )}
      </div>

      {/* Remedy Detail Dialog */}
      <Dialog open={!!selectedRemedy} onOpenChange={() => setSelectedRemedy(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          {selectedRemedy && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-4">
                  <span className="text-4xl">{selectedRemedy.emoji}</span>
                  <div>
                    <DialogTitle className="text-2xl">{selectedRemedy.name}</DialogTitle>
                    <p className="text-xl text-primary font-medium">{selectedRemedy.amharic}</p>
                    <p className="text-sm text-muted-foreground italic">{selectedRemedy.scientificName}</p>
                  </div>
                </div>
              </DialogHeader>

              <div className="mt-4">
                <img 
                  src={selectedRemedy.image} 
                  alt={selectedRemedy.name}
                  className="w-full h-48 object-cover rounded-lg mb-6"
                />

                <Tabs defaultValue="overview" className="w-full">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="overview">{language === 'am' ? 'አጠቃላይ' : 'Overview'}</TabsTrigger>
                    <TabsTrigger value="history">{language === 'am' ? 'ታሪክ' : 'History'}</TabsTrigger>
                    <TabsTrigger value="science">{language === 'am' ? 'ሳይንስ' : 'Science'}</TabsTrigger>
                    <TabsTrigger value="usage">{language === 'am' ? 'አጠቃቀም' : 'Usage'}</TabsTrigger>
                  </TabsList>

                  <TabsContent value="overview" className="mt-4 space-y-4">
                    <p className="text-muted-foreground">
                      {language === 'am' ? selectedRemedy.detailedInfoAmharic : selectedRemedy.detailedInfo}
                    </p>
                    <div>
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary" />
                        {language === 'am' ? 'ጥቅሞች' : 'Common Uses'}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {(language === 'am' ? selectedRemedy.usesAmharic : selectedRemedy.uses).map((use, i) => (
                          <span key={i} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                            {use}
                          </span>
                        ))}
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="history" className="mt-4">
                    <p className="text-muted-foreground">
                      {language === 'am' ? selectedRemedy.historyAmharic : selectedRemedy.history}
                    </p>
                  </TabsContent>

                  <TabsContent value="science" className="mt-4 space-y-4">
                    <h4 className="font-semibold">{language === 'am' ? 'ሳይንሳዊ ጥቅሞች' : 'Scientific Benefits'}</h4>
                    <ul className="space-y-2">
                      {selectedRemedy.scientificBenefits.map((benefit, i) => (
                        <li key={i} className="flex items-start gap-2 text-muted-foreground">
                          <CheckCircle className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </TabsContent>

                  <TabsContent value="usage" className="mt-4 space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <Clock className="w-4 h-4 text-primary" />
                        {language === 'am' ? 'አዘገጃጀት' : 'Preparation'}
                      </h4>
                      <p className="text-muted-foreground">
                        {language === 'am' ? selectedRemedy.preparationAmharic : selectedRemedy.preparation}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">{language === 'am' ? 'መጠን' : 'Dosage'}</h4>
                      <p className="text-muted-foreground">
                        {language === 'am' ? selectedRemedy.dosageAmharic : selectedRemedy.dosage}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2 flex items-center gap-2 text-destructive">
                        <AlertTriangle className="w-4 h-4" />
                        {language === 'am' ? 'ማስጠንቀቂያዎች' : 'Warnings'}
                      </h4>
                      <ul className="space-y-1">
                        {selectedRemedy.warnings.map((warning, i) => (
                          <li key={i} className="text-sm text-muted-foreground">• {warning}</li>
                        ))}
                      </ul>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Remedies;