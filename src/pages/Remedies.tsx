import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Navigation from "@/components/Navigation";
import { useLanguage } from "@/contexts/LanguageContext";
import { Leaf, Search, Book, X, Clock, AlertTriangle, CheckCircle, Beaker, FlaskConical } from "lucide-react";
import { useState } from "react";
import remediesImage from "@/assets/remedies-herbs.jpg";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Import generated herb images
import abishImg from "@/assets/herbs/abish.jpg";
import bahrZafImg from "@/assets/herbs/bahr-zaf.jpg";
import dimbilalImg from "@/assets/herbs/dimbilal.jpg";
import gensengImg from "@/assets/herbs/genseng.jpg";
import gewzImg from "@/assets/herbs/gewz.jpg";
import hasabImg from "@/assets/herbs/hasab.jpg";
import korerimaImg from "@/assets/herbs/korerima.jpg";
import koseretImg from "@/assets/herbs/koseret.jpg";
import lemonBalmImg from "@/assets/herbs/lemon-balm.jpg";
import nanaImg from "@/assets/herbs/nana.jpg";
import oreganoImg from "@/assets/herbs/oregano.jpg";
import qariyaImg from "@/assets/herbs/qariya.jpg";
import qeberichoImg from "@/assets/herbs/qebericho.jpg";
import qerefaImg from "@/assets/herbs/qerefa.jpg";
import qrnfudImg from "@/assets/herbs/qrnfud.jpg";
import senafichImg from "@/assets/herbs/senafich.jpg";
import telbaImg from "@/assets/herbs/telba.jpg";
import tiqurAzmudImg from "@/assets/herbs/tiqur-azmud.jpg";
import yedubaFereImg from "@/assets/herbs/yeduba-fere.jpg";
import yeensilalZerImg from "@/assets/herbs/yeensilal-zer.jpg";
import yetibsKitelImg from "@/assets/herbs/yetibs-kitel.jpg";
import zeytunImg from "@/assets/herbs/zeytun.jpg";
import zinjibileImg from "@/assets/herbs/zinjibile.jpg";

const remediesData = [
  {
    name: "Abish (Fenugreek)",
    amharic: "አብሽ",
    scientificName: "Trigonella foenum-graecum",
    uses: ["Diabetes management", "Digestion", "Lactation support", "Anti-inflammatory"],
    usesAmharic: ["የስኳር በሽታ አያያዝ", "ምግብ መፍጨት", "ጡት ማጥባት ድጋፍ", "ብግነት መቀነስ"],
    preparation: "Soak seeds overnight in water, drink the water and eat the seeds in the morning",
    preparationAmharic: "ዘሮቹን ሌሊቱን ሙሉ በውሃ ያጠቡ፣ ጠዋት ውሃውን ይጠጡ እና ዘሮቹን ይበሉ",
    category: "Metabolic",
    categoryAmharic: "ሜታቦሊክ",
    emoji: "🫘",
    image: abishImg,
    detailedInfo: "Abish (Fenugreek) is a small annual herb with green trifoliate leaves and small yellowish-white flowers. Contains alkaloids, flavonoids, and saponins with antioxidant and hypoglycemic properties. The seeds have a distinctive maple syrup-like aroma.",
    detailedInfoAmharic: "አብሽ አረንጓዴ ሶስትዮሽ ቅጠሎች እና ትናንሽ ቢጫማ-ነጭ አበቦች ያሉት ትንሽ ዓመታዊ ቅጠል ነው። ፀረ-ኦክሲደንት እና የደም ስኳር የሚቀንሱ ባህሪያት ያላቸውን አልካሎይዶች፣ ፍላቮኖይዶች እና ሳፖኒኖችን ይዘዋል።",
    history: "Fenugreek has been cultivated in Ethiopia for over 3,000 years. It's a key ingredient in berbere spice and traditionally given to new mothers to increase milk production.",
    historyAmharic: "አብሽ በኢትዮጵያ ከ3,000 ዓመታት በላይ ሲለማ ቆይቷል። በበርበሬ ቅመም ውስጥ ዋና ንጥረ ነገር ሲሆን ወተት ለመጨመር ለአዲስ እናቶች ይሰጣል።",
    scientificBenefits: ["Soluble fiber slows glucose absorption", "4-hydroxyisoleucine stimulates insulin secretion", "Rich in iron, supporting blood health", "Diosgenin may have anti-inflammatory effects"],
    dosage: "1-2 teaspoons of seeds soaked overnight. Drink the water and eat seeds in the morning on empty stomach.",
    dosageAmharic: "1-2 የሻይ ማንኪያ ዘሮች ሌሊቱን ሙሉ ይጠቡ። ጠዋት ባዶ ሆድ ውሃውን ይጠጡ እና ዘሮቹን ይበሉ።",
    warnings: ["May significantly lower blood sugar - monitor carefully if diabetic", "Avoid during pregnancy", "May interfere with blood thinners"]
  },
  {
    name: "Bahr Zaf (Eucalyptus)",
    amharic: "ባህር ዛፍ",
    scientificName: "Eucalyptus globulus",
    uses: ["Respiratory relief", "Cold and flu", "Antiseptic", "Fever reduction"],
    usesAmharic: ["የመተንፈሻ እፎይታ", "ጉንፋን እና ፍሉ", "ፀረ-ተህዋሲያን", "ትኩሳት መቀነስ"],
    preparation: "Boil leaves and inhale the steam, or use leaves in hot bath",
    preparationAmharic: "ቅጠሎቹን አፍልተው እንፋሎቱን ይተንፍሱ፣ ወይም ቅጠሎቹን በትኩስ መታጠቢያ ውስጥ ይጠቀሙ",
    category: "Respiratory",
    categoryAmharic: "የመተንፈሻ",
    emoji: "🌿",
    image: bahrZafImg,
    detailedInfo: "Bahr Zaf (Eucalyptus) is a tall evergreen tree with aromatic, elongated leaves that contain eucalyptol and other essential oils. The leaves release a distinctive menthol-like fragrance when crushed.",
    detailedInfoAmharic: "ባህር ዛፍ ዩካሊፕተስን ይዟል የሚያውቅ ረዥም አረንጓዴ ዛፍ ሲሆን ጥሩ መዓዛ ያላቸው ረዣዥም ቅጠሎች አሉት። ቅጠሎቹ ሲፈጩ የተለየ ሜንቶል-መሰል ሽታ ያወጣሉ።",
    history: "Eucalyptus was introduced to Ethiopia in the late 19th century during Emperor Menelik II's reign. It quickly became essential for respiratory ailments and is now widespread in Ethiopian highlands.",
    historyAmharic: "ዩካሊፕተስ በ19ኛው ክፍለ ዘመን መጨረሻ በንጉሥ ምኒልክ ዘመን ወደ ኢትዮጵያ ገባ። በፍጥነት ለመተንፈሻ በሽታዎች አስፈላጊ ሆነ እና አሁን በኢትዮጵያ ደጋማ አካባቢዎች በስፋት ይገኛል።",
    scientificBenefits: ["Eucalyptol (1,8-cineole) is a proven decongestant", "Antimicrobial properties fight respiratory infections", "Anti-inflammatory effects reduce airway inflammation", "Steam inhalation helps clear sinuses and bronchi"],
    dosage: "For steam inhalation: add handful of leaves to boiling water, inhale for 10-15 minutes. Can be repeated 2-3 times daily.",
    dosageAmharic: "ለእንፋሎት መተንፈስ: እፍኝ ቅጠሎች ወደ ፈላ ውሃ ይጨምሩ፣ ለ10-15 ደቂቃዎች ይተንፍሱ። በቀን 2-3 ጊዜ ሊደገም ይችላል።",
    warnings: ["Do not ingest eucalyptus oil - toxic if swallowed", "Keep away from face of infants and young children", "May trigger asthma in some individuals", "Use in well-ventilated area"]
  },
  {
    name: "Dimbilal",
    amharic: "ድምቢላል",
    scientificName: "Plantago lanceolata",
    uses: ["Cough", "Sore throat", "Wound healing", "Anti-inflammatory"],
    usesAmharic: ["ሳል", "የጉሮሮ ህመም", "ቁስል መፈወስ", "ብግነት መቀነስ"],
    preparation: "Boil leaves and drink as tea, or gargle for sore throat. Fresh leaves can be applied to wounds.",
    preparationAmharic: "ቅጠሎቹን አፍልተው እንደ ሻይ ይጠጡ፣ ወይም ለጉሮሮ ህመም ያንቃረሩ። ትኩስ ቅጠሎች በቁስሎች ላይ ሊለጠፉ ይችላሉ።",
    category: "Respiratory",
    categoryAmharic: "የመተንፈሻ",
    emoji: "🌿",
    image: dimbilalImg,
    detailedInfo: "Dimbilal is a small herb with lance-shaped leaves and tiny greenish flowers. Contains mucilage and flavonoids with soothing and anti-inflammatory properties.",
    detailedInfoAmharic: "ድምቢላል ጦር ቅርጽ ያላቸው ቅጠሎች እና ትናንሽ አረንጓዴማ አበቦች ያሉት ትንሽ ቅጠል ነው። የተበሳጩ ሕብረ ሕዋሳትን የሚያስታግስ ሙሲላጅ እና ፍላቮኖይዶችን ይዘዋል።",
    history: "Used in Ethiopian traditional medicine for generations to treat respiratory issues and wounds. The plant grows abundantly in the highlands.",
    historyAmharic: "በኢትዮጵያ ባህላዊ ሕክምና ለትውልዶች የመተንፈሻ ችግሮች እና ቁስሎችን ለማከም ጥቅም ላይ ውሏል። ተክሉ በደጋማ አካባቢዎች በብዛት ያድጋል።",
    scientificBenefits: ["Mucilage soothes irritated mucous membranes", "Iridoid glycosides have antimicrobial effects", "Contains tannins with astringent properties", "May help reduce cough frequency"],
    dosage: "Brew 2-3 fresh or dried leaves in hot water for 10 minutes. Drink 2-3 cups daily. For wounds: crush fresh leaves and apply as poultice.",
    dosageAmharic: "2-3 ትኩስ ወይም የደረቁ ቅጠሎችን በትኩስ ውሃ ውስጥ ለ10 ደቂቃዎች ያፍሉ። በቀን 2-3 ኩባያ ይጠጡ።",
    warnings: ["Generally safe for most people", "May cause allergic reactions in those sensitive to plantain family", "Consult doctor if symptoms persist beyond a week"]
  },
  {
    name: "Genseng",
    amharic: "ጀንሰንግ",
    scientificName: "Panax ginseng",
    uses: ["Fatigue", "Memory enhancement", "Stress relief", "Adaptogenic"],
    usesAmharic: ["ድካም", "ትውስታ ማሻሻል", "ጭንቀት ማስወገድ", "አዳፕቶጀኒክ"],
    preparation: "Brew dried root slices as tea or take as standardized extract",
    preparationAmharic: "የደረቁ ስር ቁራጮችን እንደ ሻይ ያፍሉ ወይም እንደ መደበኛ ንጥረ ነገር ይውሰዱ",
    category: "Adaptogen",
    categoryAmharic: "አዳፕቶጀን",
    emoji: "🌱",
    image: gensengImg,
    detailedInfo: "Genseng is a perennial plant with green compound leaves and small yellowish flowers. Contains ginsenosides and antioxidants with adaptogenic properties.",
    detailedInfoAmharic: "ጀንሰንግ አረንጓዴ ውህድ ቅጠሎች እና ትናንሽ ቢጫማ አበቦች ያሉት ዓመታዊ ተክል ነው። ሰውነት ከጭንቀት ጋር እንዲላመድ የሚያግዙ ጂንሴኖሳይዶች እና ፀረ-ኦክሲደንቶችን ይዘዋል።",
    history: "While not native to Ethiopia, ginseng has been integrated into modern Ethiopian wellness practices through international trade.",
    historyAmharic: "ምንም እንኳን ለኢትዮጵያ ተወላጅ ባይሆንም፣ ጀንሰንግ በዓለም አቀፍ ንግድ አማካኝነት ወደ ዘመናዊ የኢትዮጵያ ጤንነት ልማዶች ተቀላቅሏል።",
    scientificBenefits: ["Ginsenosides modulate stress hormones", "May improve cognitive function and memory", "Supports immune cell activity", "Antioxidant properties protect against cellular damage"],
    dosage: "200-400mg standardized extract daily, or 1-2g dried root as tea. Take for 2-3 weeks, then rest for 1 week.",
    dosageAmharic: "በቀን 200-400 ሚ.ግ መደበኛ ንጥረ ነገር፣ ወይም 1-2 ግራም የደረቀ ስር እንደ ሻይ።",
    warnings: ["May cause insomnia if taken late in the day", "Can interact with blood thinners and diabetes medications", "Not recommended during pregnancy"]
  },
  {
    name: "Gewz (Ginger)",
    amharic: "ገውዝ / ዝንጅብል",
    scientificName: "Zingiber officinale",
    uses: ["Nausea", "Digestion", "Anti-inflammatory", "Pain relief"],
    usesAmharic: ["ማቅለሽለሽ", "ምግብ መፍጨት", "ብግነት መቀነስ", "ህመም ማስታገስ"],
    preparation: "Slice fresh ginger, boil in water for 10 minutes, add honey and lemon",
    preparationAmharic: "ትኩስ ዝንጅብል ይቁረጡ፣ ለ10 ደቂቃዎች በውሃ ያፍሉ፣ ማር እና ሎሚ ይጨምሩ",
    category: "Digestive",
    categoryAmharic: "የምግብ መፍጫ",
    emoji: "🫚",
    image: gewzImg,
    detailedInfo: "Gewz, or ginger, is a rhizome plant with fibrous roots and green leaves. Contains gingerols, shogaols, and essential oils with anti-inflammatory and digestive properties.",
    detailedInfoAmharic: "ገውዝ ወይም ዝንጅብል ፋይበር ያላቸው ስሮች እና አረንጓዴ ቅጠሎች ያሉት ራይዞም ተክል ነው። ጂንጀሮሎች፣ ሾጋኦሎች እና አስፈላጊ ዘይቶችን ይዘዋል።",
    history: "Ginger has been traded along Ethiopian trade routes for millennia. It's now widely cultivated in southern Ethiopia and is a common household remedy.",
    historyAmharic: "ዝንጅብል ለሺህ ዓመታት በኢትዮጵያ የንግድ መንገዶች ላይ ሲገበያይ ቆይቷል። አሁን በደቡብ ኢትዮጵያ በስፋት ይለማል።",
    scientificBenefits: ["Gingerol compounds are potent anti-inflammatories", "Proven effective against nausea and vomiting", "May reduce muscle pain and soreness", "Supports gastric motility and digestion"],
    dosage: "For tea: 1-2 inches of fresh ginger per cup, steep 10 minutes. Can consume 2-4 cups daily.",
    dosageAmharic: "ለሻይ: 1-2 ኢንች ትኩስ ዝንጅብል በአንድ ኩባያ፣ ለ10 ደቂቃዎች ያፍሉ። በቀን 2-4 ኩባያ ሊጠጡ ይችላሉ።",
    warnings: ["May interact with blood thinners and diabetes medications", "High doses may cause heartburn", "Consult doctor if you have gallbladder disease"]
  },
  {
    name: "Hasab (Aloe)",
    amharic: "ሃሳብ / ዕረት",
    scientificName: "Aloe vera",
    uses: ["Skin healing", "Burns treatment", "Digestive health", "Anti-inflammatory"],
    usesAmharic: ["ቆዳ መፈወስ", "ቃጠሎ ሕክምና", "የምግብ መፍጫ ጤና", "ብግነት መቀነስ"],
    preparation: "Apply gel directly to skin, or extract inner gel for internal use",
    preparationAmharic: "ጄልውን በቀጥታ በቆዳ ላይ ይለጥፉ፣ ወይም ውስጣዊ ጄልውን ለውስጣዊ አጠቃቀም ያውጡ",
    category: "Skin Health",
    categoryAmharic: "የቆዳ ጤና",
    emoji: "🌵",
    image: hasabImg,
    detailedInfo: "Hasab (Aloe vera) is a succulent plant with thick, fleshy green leaves containing a clear gel. Rich in vitamins, minerals, amino acids, and polysaccharides with wound-healing and anti-inflammatory properties.",
    detailedInfoAmharic: "ሃሳብ (አሎ ቬራ) ግልጽ ጄል የያዙ ወፍራም አረንጓዴ ቅጠሎች ያሉት ጭማቂ ተክል ነው። ቁስል የማፈወስ እና ፀረ-ብግነት ባህሪያት ያላቸውን ቫይታሚኖች፣ ማዕድናት እና ፖሊሳካራይዶችን ይዘዋል።",
    history: "Aloe has been used in Ethiopia for centuries for skin conditions and burns. The plant is commonly grown in household gardens and is considered one of the most versatile medicinal plants.",
    historyAmharic: "አሎ ለዘመናት በኢትዮጵያ ለቆዳ ሁኔታዎች እና ቃጠሎዎች ጥቅም ላይ ውሏል። ተክሉ በቤት ውስጥ አትክልት ስፍራዎች በብዛት ይበቅላል እና ከበለጠ ሁለገብ መድሐኒት እጽዋት አንዱ ተደርጎ ይወሰዳል።",
    scientificBenefits: ["Acemannan polysaccharide accelerates wound healing", "Anti-inflammatory compounds soothe burns and irritation", "Antimicrobial properties prevent infection", "Moisturizing and cooling effect on skin"],
    dosage: "For skin: apply fresh gel liberally to affected area 2-3 times daily. For internal use: 1-2 tablespoons of inner gel, but consult healer first.",
    dosageAmharic: "ለቆዳ: ትኩስ ጄልውን በቀን 2-3 ጊዜ በተጎዳው አካባቢ ላይ በብዛት ይለጥፉ። ለውስጣዊ አጠቃቀም: 1-2 የሾርባ ማንኪያ ውስጣዊ ጄል፣ ነገር ግን መጀመሪያ ፈዋሽ ያማክሩ።",
    warnings: ["Latex (yellow part) is a strong laxative - use only gel for most purposes", "May cause allergic reaction in some people - test on small area first", "Internal use not recommended during pregnancy", "May interact with diabetes medications"]
  },
  {
    name: "Korerima (Ethiopian Cardamom)",
    amharic: "ኮረሪማ",
    scientificName: "Aframomum corrorima",
    uses: ["Digestive issues", "Stomach pain", "Infections", "Appetite stimulant"],
    usesAmharic: ["የምግብ መፍጫ ችግሮች", "የሆድ ህመም", "ኢንፌክሽኖች", "የምግብ ፍላጎት አነቃቂ"],
    preparation: "Grind seeds and add to berbere spice, coffee, or food. Can also brew as tea.",
    preparationAmharic: "ዘሮቹን ይፍጩ እና ወደ በርበሬ ቅመም፣ ቡና ወይም ምግብ ይጨምሩ። እንዲሁም እንደ ሻይ ሊፈላ ይችላል።",
    category: "Digestive",
    categoryAmharic: "የምግብ መፍጫ",
    emoji: "🌰",
    image: korerimaImg,
    detailedInfo: "Korerima is a perennial herb endemic to Ethiopia with broad, green leaves and small red or green seed pods. Contains essential oils, flavonoids, and antioxidants. It's the only cardamom species native to Africa.",
    detailedInfoAmharic: "ኮረሪማ ለኢትዮጵያ ብቻ የሚገኝ ሰፊ አረንጓዴ ቅጠሎች እና ትናንሽ ቀይ ወይም አረንጓዴ ዘር ፍሬዎች ያሉት ዓመታዊ ቅጠል ነው። አስፈላጊ ዘይቶች፣ ፍላቮኖይዶች እና ፀረ-ኦክሲደንቶችን ይዘዋል።",
    history: "Korerima is endemic to Ethiopia and is a key spice in traditional Ethiopian cuisine. It has been cultivated in the southwestern forests for thousands of years and is central to berbere and coffee ceremonies.",
    historyAmharic: "ኮረሪማ ለኢትዮጵያ ብቻ የሚገኝ ሲሆን በባህላዊ የኢትዮጵያ ምግብ ውስጥ ዋና ቅመም ነው። በደቡብ ምዕራብ ደኖች ውስጥ ለሺህ ዓመታት ሲለማ ቆይቷል።",
    scientificBenefits: ["Essential oils (1,8-cineole) have antimicrobial properties", "Antioxidant compounds protect against oxidative stress", "Carminative effects relieve gas and bloating", "May have anti-inflammatory properties"],
    dosage: "1/4 to 1/2 teaspoon of ground seeds added to food daily. For tea: crush 2-3 seeds and steep in hot water for 10 minutes.",
    dosageAmharic: "በቀን 1/4 እስከ 1/2 የሻይ ማንኪያ የተፈጨ ዘር ወደ ምግብ ይጨምሩ። ለሻይ: 2-3 ዘሮችን ፈጭተው በትኩስ ውሃ ውስጥ ለ10 ደቂቃዎች ያፍሉ።",
    warnings: ["Generally safe in culinary amounts", "May cause stomach upset if consumed in excess", "Rare allergic reactions possible", "Store in airtight container to preserve potency"]
  },
  {
    name: "Koseret",
    amharic: "ኮሰሬት",
    scientificName: "Lippia adoensis",
    uses: ["Digestion", "Antimicrobial", "Fever", "Food preservation"],
    usesAmharic: ["ምግብ መፍጨት", "ፀረ-ተህዋሲያን", "ትኩሳት", "ምግብ መጠበቅ"],
    preparation: "Dry leaves and add to spiced butter (niter kibbeh) or brew as tea",
    preparationAmharic: "ቅጠሎቹን አድርቀው ወደ ንጥር ቅቤ ይጨምሩ ወይም እንደ ሻይ ያፍሉ",
    category: "Digestive",
    categoryAmharic: "የምግብ መፍጫ",
    emoji: "🌿",
    image: koseretImg,
    detailedInfo: "Koseret is an aromatic herb endemic to Ethiopia with green leaves and small white flowers. Contains essential oils and flavonoids with antimicrobial and digestive properties. Essential ingredient in Ethiopian spiced butter.",
    detailedInfoAmharic: "ኮሰሬት ለኢትዮጵያ ብቻ የሚገኝ አረንጓዴ ቅጠሎች እና ትናንሽ ነጭ አበቦች ያሉት ጥሩ መዓዛ ያለው ቅጠል ነው። ፀረ-ተህዋሲያን እና የምግብ መፍጫ ባህሪያት ያላቸውን አስፈላጊ ዘይቶች እና ፍላቮኖይዶችን ይዘዋል።",
    history: "Koseret has been used in Ethiopian traditional cooking and medicine for centuries, especially in the preparation of niter kibbeh (spiced clarified butter) which is central to Ethiopian cuisine.",
    historyAmharic: "ኮሰሬት በኢትዮጵያ ባህላዊ ምግብ እና ሕክምና ውስጥ ለዘመናት ጥቅም ላይ ውሏል፣ በተለይ ለኢትዮጵያ ምግብ ማዕከላዊ የሆነው ንጥር ቅቤ አዘገጃጀት።",
    scientificBenefits: ["Essential oils have proven antimicrobial activity", "Aids digestion and reduces bloating", "Natural food preservative properties", "May help reduce fever"],
    dosage: "Add dried leaves to spiced butter during preparation. For tea: steep 1 teaspoon dried leaves in hot water for 10 minutes.",
    dosageAmharic: "በአዘገጃጀት ወቅት የደረቁ ቅጠሎችን ወደ ቅቤ ይጨምሩ። ለሻይ: 1 የሻይ ማንኪያ የደረቁ ቅጠሎችን በትኩስ ውሃ ውስጥ ለ10 ደቂቃዎች ያፍሉ።",
    warnings: ["Generally safe in culinary amounts", "Consult healthcare provider if pregnant or breastfeeding", "May cause allergic reactions in sensitive individuals"]
  },
  {
    name: "Lemon Balm",
    amharic: "ሊሞን ባልም",
    scientificName: "Melissa officinalis",
    uses: ["Stress relief", "Sleep aid", "Digestive aid", "Anxiety reduction"],
    usesAmharic: ["ጭንቀት ማስወገድ", "እንቅልፍ ማግኘት", "ምግብ መፍጨት", "ጭንቀት መቀነስ"],
    preparation: "Brew fresh or dried leaves as tea, drink 1-2 cups before bedtime",
    preparationAmharic: "ትኩስ ወይም የደረቁ ቅጠሎችን እንደ ሻይ ያፍሉ፣ ከመተኛት በፊት 1-2 ኩባያ ይጠጡ",
    category: "Mental Health",
    categoryAmharic: "የአእምሮ ጤና",
    emoji: "🍋",
    image: lemonBalmImg,
    detailedInfo: "Lemon balm is a small perennial herb with lemon-scented green leaves and small white flowers. Contains rosmarinic acid, flavonoids, and essential oils with calming and digestive properties.",
    detailedInfoAmharic: "ሊሞን ባልም የሎሚ ጠረን ያላቸው አረንጓዴ ቅጠሎች እና ትናንሽ ነጭ አበቦች ያሉት ትንሽ ዓመታዊ ቅጠል ነው። ማረጋጊያ እና የምግብ መፍጫ ባህሪያት ያላቸውን ሮዝማሪኒክ አሲድ፣ ፍላቮኖይዶች እና አስፈላጊ ዘይቶችን ይዘዋል።",
    history: "Introduced to Ethiopia through European contact, lemon balm has become integrated into urban herbal medicine practices and is now grown in home gardens across the highlands.",
    historyAmharic: "ከአውሮፓ ግንኙነት በኋላ ወደ ኢትዮጵያ የገባው ሊሞን ባልም ወደ ከተማ ቅጠል ሕክምና ልማዶች ተቀላቅሎ አሁን በደጋማ አካባቢዎች በቤት አትክልት ስፍራዎች ይበቅላል።",
    scientificBenefits: ["Rosmarinic acid has anxiolytic (anti-anxiety) effects", "May improve sleep quality and reduce insomnia", "GABA-modulating properties promote relaxation", "Antiviral activity against herpes simplex"],
    dosage: "For tea: 1.5-4.5g dried leaves steeped for 10-15 minutes. Drink 1-2 cups daily, especially before bed for sleep support.",
    dosageAmharic: "ለሻይ: 1.5-4.5 ግራም የደረቁ ቅጠሎች ለ10-15 ደቂቃዎች ያፍሉ። በቀን 1-2 ኩባያ ይጠጡ፣ በተለይ ለእንቅልፍ ድጋፍ ከመተኛት በፊት።",
    warnings: ["May interact with thyroid medications", "Can cause drowsiness - avoid driving after consumption", "May interact with sedative medications", "Use caution during pregnancy"]
  },
  {
    name: "Nana (Spearmint)",
    amharic: "ናና",
    scientificName: "Mentha spicata",
    uses: ["Digestion", "Headache", "Relaxation", "Breath freshening"],
    usesAmharic: ["ምግብ መፍጨት", "ራስ ምታት", "መዝናናት", "ትንፋሽ ማደስ"],
    preparation: "Brew fresh or dried leaves as tea, can add to other drinks",
    preparationAmharic: "ትኩስ ወይም የደረቁ ቅጠሎችን እንደ ሻይ ያፍሉ፣ ወደ ሌሎች መጠጦች ሊጨመር ይችላል",
    category: "Digestive",
    categoryAmharic: "የምግብ መፍጫ",
    emoji: "🌿",
    image: nanaImg,
    detailedInfo: "Nana, or spearmint, is an aromatic herb with green serrated leaves and small purple flowers. Contains carvone (instead of menthol), making it gentler than peppermint with soothing and digestive properties.",
    detailedInfoAmharic: "ናና ጥርስ ያላቸው አረንጓዴ ቅጠሎች እና ትናንሽ ሐምራዊ አበቦች ያሉት ጥሩ መዓዛ ያለው ቅጠል ነው። ከፔፐርሚንት በበለጠ ለስላሳ የሚያደርገው ካርቮን ይዘዋል።",
    history: "Spearmint has been cultivated in Ethiopian households for generations, used in teas and as a digestive aid after meals. It's commonly grown in home gardens.",
    historyAmharic: "ናና ለትውልዶች በኢትዮጵያ ቤተሰቦች ውስጥ ሲለማ ቆይቷል፣ በሻይ እና ከምግብ በኋላ እንደ ምግብ መፍጫ እርዳታ ጥቅም ላይ ይውላል። በቤት አትክልት ስፍራዎች በብዛት ይበቅላል።",
    scientificBenefits: ["Carvone aids digestion without numbing effects", "May help reduce androgen levels in women with PCOS", "Antioxidant properties protect cells", "Natural breath freshener"],
    dosage: "For tea: 1-2 teaspoons dried or handful of fresh leaves per cup. Steep 5-10 minutes. Drink after meals or as desired.",
    dosageAmharic: "ለሻይ: 1-2 የሻይ ማንኪያ የደረቁ ወይም እፍኝ ትኩስ ቅጠሎች በአንድ ኩባያ። ለ5-10 ደቂቃዎች ያፍሉ። ከምግብ በኋላ ወይም እንደፈለጉ ይጠጡ።",
    warnings: ["Generally safe for most people", "May worsen acid reflux in some individuals", "Large amounts may affect iron absorption", "Safe in culinary amounts during pregnancy"]
  },
  {
    name: "Oregano",
    amharic: "ኦሬጋኖ",
    scientificName: "Origanum vulgare",
    uses: ["Respiratory infections", "Antimicrobial", "Digestive aid", "Immune support"],
    usesAmharic: ["የመተንፈሻ ኢንፌክሽኖች", "ፀረ-ተህዋሲያን", "ምግብ መፍጨት", "የበሽታ መከላከያ ድጋፍ"],
    preparation: "Use as spice in cooking or brew dried leaves as tea",
    preparationAmharic: "በምግብ ውስጥ እንደ ቅመም ይጠቀሙ ወይም የደረቁ ቅጠሎችን እንደ ሻይ ያፍሉ",
    category: "Respiratory",
    categoryAmharic: "የመተንፈሻ",
    emoji: "🌿",
    image: oreganoImg,
    detailedInfo: "Oregano is a small perennial herb with green leaves and purple flowers. Contains carvacrol and thymol - powerful essential oils with antimicrobial, antiviral, and antifungal properties.",
    detailedInfoAmharic: "ኦሬጋኖ አረንጓዴ ቅጠሎች እና ሐምራዊ አበቦች ያሉት ትንሽ ዓመታዊ ቅጠል ነው። ኃይለኛ ፀረ-ተህዋሲያን፣ ፀረ-ቫይረስ እና ፀረ-ፈንገስ ባህሪያት ያላቸውን ካርቫክሮል እና ታይሞልን ይዘዋል።",
    history: "Oregano has been integrated into Ethiopian urban cooking and herbal medicine through Mediterranean influence. It's now cultivated in home gardens and used both as spice and medicine.",
    historyAmharic: "ኦሬጋኖ በሜዲትራኒያን ተጽእኖ ወደ ኢትዮጵያ ከተማ ምግብ እና ቅጠል ሕክምና ተቀላቅሏል። አሁን በቤት አትክልት ስፍራዎች ይለማል እና እንደ ቅመም እና መድሃኒት ጥቅም ላይ ይውላል።",
    scientificBenefits: ["Carvacrol has broad-spectrum antimicrobial activity", "Antioxidant capacity higher than most fruits", "May support respiratory health during infections", "Anti-inflammatory effects documented in studies"],
    dosage: "For tea: 1 teaspoon dried oregano steeped in hot water for 10 minutes. For cooking: use liberally as desired.",
    dosageAmharic: "ለሻይ: 1 የሻይ ማንኪያ የደረቀ ኦሬጋኖ በትኩስ ውሃ ውስጥ ለ10 ደቂቃዎች ያፍሉ። ለምግብ: እንደፈለጉ በብዛት ይጠቀሙ።",
    warnings: ["Oregano oil is very concentrated - dilute before use", "May interact with blood thinners", "Can lower blood sugar - monitor if diabetic", "Use in moderation during pregnancy"]
  },
  {
    name: "Qariya (Coffee)",
    amharic: "ቃሪያ / ቡና",
    scientificName: "Coffea arabica",
    uses: ["Stimulant", "Mental alertness", "Antioxidant", "Social ceremony"],
    usesAmharic: ["አነቃቂ", "የአእምሮ ንቃት", "ፀረ-ኦክሲደንት", "ማህበራዊ ሥነ ሥርዓት"],
    preparation: "Roast green beans, grind, and brew traditionally in jebena (clay pot)",
    preparationAmharic: "አረንጓዴ ቡና ቆሉ፣ ይፍጩ እና በጀበና በባህላዊ መንገድ ያዘጋጁ",
    category: "Energy",
    categoryAmharic: "ጉልበት",
    emoji: "☕",
    image: qariyaImg,
    detailedInfo: "Ethiopia is the birthplace of coffee (Coffea arabica). The plant has glossy green leaves and white fragrant flowers. Contains caffeine, chlorogenic acids, and powerful antioxidants that provide mental alertness and numerous health benefits.",
    detailedInfoAmharic: "ኢትዮጵያ የቡና (ቆፊያ አራቢካ) መገኛ ናት። ተክሉ አንጸባራቂ አረንጓዴ ቅጠሎች እና ነጭ ጥሩ መዓዛ ያላቸው አበቦች አሉት። የአእምሮ ንቃት እና ብዙ የጤና ጥቅሞችን የሚሰጡ ካፌይን፣ ክሎሮጀኒክ አሲዶች እና ኃይለኛ ፀረ-ኦክሲደንቶችን ይዘዋል።",
    history: "Coffee was discovered in Ethiopia's Kaffa region over 1,000 years ago. Legend says a goat herder named Kaldi noticed his goats became energetic after eating coffee cherries. The coffee ceremony is central to Ethiopian culture.",
    historyAmharic: "ቡና በኢትዮጵያ የከፋ ክልል ከ1,000 ዓመታት በፊት ተገኝቷል። ካልዲ የሚባል የፍየል እረኛ ፍየሎቹ የቡና ፍሬዎችን ከበሉ በኋላ ንቁ እንደሆኑ ያየ ይባላል። የቡና ሥነ ሥርዓት በኢትዮጵያ ባህል ማዕከላዊ ነው።",
    scientificBenefits: ["Caffeine enhances alertness and cognitive function", "Chlorogenic acids have antioxidant and anti-diabetic effects", "May reduce risk of Parkinson's and Alzheimer's diseases", "Associated with reduced risk of liver disease"],
    dosage: "2-4 cups daily is considered moderate. Traditional ceremony involves 3 rounds (abol, tona, baraka). Best consumed before 2pm to avoid sleep disruption.",
    dosageAmharic: "በቀን 2-4 ኩባያ መካከለኛ ተደርጎ ይወሰዳል። ባህላዊ ሥነ ሥርዓት 3 ዙሮችን ያካትታል (አቦል፣ ቶና፣ በረካ)። እንቅልፍ መስተጓጎልን ለማስወገድ ከ2 ሰዓት በፊት መጠጣት ይመረጣል።",
    warnings: ["May cause anxiety, insomnia if consumed excessively", "Can raise blood pressure temporarily", "Limit during pregnancy (200mg caffeine max daily)", "May worsen acid reflux in some people"]
  },
  {
    name: "Qebericho",
    amharic: "ቀበሪቾ",
    scientificName: "Artemisia abyssinica",
    uses: ["Cough", "Cold", "Fever", "Respiratory relief"],
    usesAmharic: ["ሳል", "ጉንፋን", "ትኩሳት", "የመተንፈሻ እፎይታ"],
    preparation: "Boil leaves and inhale steam, or drink as tea with honey",
    preparationAmharic: "ቅጠሎቹን አፍልተው እንፋሎት ይተንፍሱ፣ ወይም ከማር ጋር እንደ ሻይ ይጠጡ",
    category: "Respiratory",
    categoryAmharic: "የመተንፈሻ",
    emoji: "🌿",
    image: qeberichoImg,
    detailedInfo: "Qebericho is a tall, aromatic herb endemic to Ethiopia with silvery-green, feathery leaves and small yellow flowers. Contains essential oils and flavonoids with antibacterial and antifungal properties. One of the most important Ethiopian medicinal herbs.",
    detailedInfoAmharic: "ቀበሪቾ ለኢትዮጵያ ብቻ የሚገኝ ብርማ-አረንጓዴ ላባ ቅርጽ ያላቸው ቅጠሎች እና ትናንሽ ቢጫ አበቦች ያሉት ረዥም ጥሩ መዓዛ ያለው ቅጠል ነው። ፀረ-ባክቴሪያ እና ፀረ-ፈንገስ ባህሪያት ያላቸውን አስፈላጊ ዘይቶች እና ፍላቮኖይዶችን ይዘዋል።",
    history: "Indigenous to Ethiopia and used in traditional medicine for centuries. The silvery leaves make it easily identifiable in the highlands. Often used during the rainy season when respiratory infections are common.",
    historyAmharic: "ለኢትዮጵያ ተወላጅ ሲሆን ለዘመናት በባህላዊ ሕክምና ጥቅም ላይ ውሏል። ብርማ ቅጠሎቹ በደጋማ አካባቢዎች በቀላሉ እንዲታወቅ ያደርጉታል። ብዙውን ጊዜ የመተንፈሻ ኢንፌክሽኖች በሚበዙበት የዝናብ ወቅት ጥቅም ላይ ይውላል።",
    scientificBenefits: ["Essential oils have antimicrobial activity against respiratory pathogens", "Artemisinin-related compounds may have antimalarial potential", "Steam inhalation helps clear nasal congestion", "May help reduce fever through diaphoretic action"],
    dosage: "For steam inhalation: handful of leaves in boiling water, inhale for 10-15 minutes. For tea: 2-3 leaves steeped in hot water, drink 2-3 times daily.",
    dosageAmharic: "ለእንፋሎት መተንፈስ: እፍኝ ቅጠሎች በፈላ ውሃ ውስጥ፣ ለ10-15 ደቂቃዎች ይተንፍሱ። ለሻይ: 2-3 ቅጠሎች በትኩስ ውሃ ውስጥ፣ በቀን 2-3 ጊዜ ይጠጡ።",
    warnings: ["Not recommended during pregnancy", "Use in moderation - related to wormwood family", "May interact with certain medications", "Consult traditional healer for proper dosage"]
  },
  {
    name: "Qerefa (Cinnamon)",
    amharic: "ቀረፋ",
    scientificName: "Cinnamomum verum",
    uses: ["Blood sugar control", "Anti-inflammatory", "Antimicrobial", "Digestive aid"],
    usesAmharic: ["የደም ስኳር መቆጣጠር", "ብግነት መቀነስ", "ፀረ-ተህዋሲያን", "ምግብ መፍጨት"],
    preparation: "Add ground cinnamon to coffee, tea, or food. Can also brew cinnamon sticks as tea.",
    preparationAmharic: "የተፈጨ ቀረፋ ወደ ቡና፣ ሻይ ወይም ምግብ ይጨምሩ። እንዲሁም የቀረፋ ዱላዎችን እንደ ሻይ ማፍላት ይቻላል።",
    category: "Metabolic",
    categoryAmharic: "ሜታቦሊክ",
    emoji: "🌿",
    image: qerefaImg,
    detailedInfo: "Qerefa (Cinnamon) is the inner bark of tropical evergreen trees, known for its warm, sweet aroma. Contains cinnamaldehyde, eugenol, and powerful antioxidants with blood sugar regulating and antimicrobial properties.",
    detailedInfoAmharic: "ቀረፋ ሞቃታማ ዓመታዊ ዛፎች ውስጣዊ ቅርፊት ሲሆን በሞቃታማ ጣፋጭ መዓዛው ይታወቃል። የደም ስኳር የሚቆጣጠሩ እና ፀረ-ተህዋሲያን ባህሪያት ያላቸውን ሲናማልዴሃይድ፣ ዩጀኖል እና ኃይለኛ ፀረ-ኦክሲደንቶችን ይዘዋል።",
    history: "Cinnamon has been traded along Ethiopian spice routes for millennia. It's an essential spice in Ethiopian cuisine, used in coffee, berbere, and many traditional dishes and drinks.",
    historyAmharic: "ቀረፋ ለሺህ ዓመታት በኢትዮጵያ ቅመማ ቅመም መንገዶች ላይ ሲገበያይ ቆይቷል። በኢትዮጵያ ምግብ ውስጥ አስፈላጊ ቅመም ሲሆን በቡና፣ በበርበሬ እና በብዙ ባህላዊ ምግቦች እና መጠጦች ውስጥ ጥቅም ላይ ይውላል።",
    scientificBenefits: ["Cinnamaldehyde improves insulin sensitivity", "Powerful antioxidant and anti-inflammatory properties", "Antimicrobial effects against bacteria and fungi", "May help lower LDL cholesterol and triglycerides"],
    dosage: "1/2 to 1 teaspoon of ground cinnamon daily added to food or beverages. Can also steep 1-2 cinnamon sticks in hot water for tea.",
    dosageAmharic: "በቀን 1/2 እስከ 1 የሻይ ማንኪያ የተፈጨ ቀረፋ ወደ ምግብ ወይም መጠጦች ይጨምሩ። እንዲሁም 1-2 የቀረፋ ዱላዎችን በትኩስ ውሃ ውስጥ ለሻይ ማፍላት ይቻላል።",
    warnings: ["Cassia cinnamon contains coumarin - limit intake to avoid liver issues", "May lower blood sugar - monitor if diabetic", "May interact with blood thinners and diabetes medications", "Ceylon cinnamon is safer for regular use"]
  },
  {
    name: "Qrnfud (Wild Cucumber)",
    amharic: "ቅርንፍዱድ",
    scientificName: "Cucumis ficifolius",
    uses: ["Kidney health", "Inflammation", "Diuretic", "Traditional cleansing"],
    usesAmharic: ["የኩላሊት ጤና", "ብግነት", "ሽንት ማስወጣት", "ባህላዊ ማጽዳት"],
    preparation: "Fruit or leaves prepared under guidance of traditional healer",
    preparationAmharic: "ፍራፍሬ ወይም ቅጠሎች በባህላዊ ሐኪም መመሪያ ይዘጋጃሉ",
    category: "Kidney Health",
    categoryAmharic: "የኩላሊት ጤና",
    emoji: "🥒",
    image: qrnfudImg,
    detailedInfo: "Qrnfud is a creeping vine with green lobed leaves and small yellow flowers, producing small cucumber-like fruits. Contains flavonoids and saponins with anti-inflammatory and diuretic properties. Used traditionally for kidney and urinary issues.",
    detailedInfoAmharic: "ቅርንፍዱድ አረንጓዴ ክንፍ ያላቸው ቅጠሎች እና ትናንሽ ቢጫ አበቦች ያሉት ተንሳፋፊ ተክል ሲሆን ትናንሽ ዱባ-መሰል ፍራፍሬዎችን ያፈራል። ፀረ-ብግነት እና ሽንት ማስወጣት ባህሪያት ያላቸውን ፍላቮኖይዶች እና ሳፖኒኖችን ይዘዋል።",
    history: "Used in Ethiopian traditional medicine for generations for kidney and urinary tract health. Knowledge of its preparation is typically passed down through traditional healers.",
    historyAmharic: "በኢትዮጵያ ባህላዊ ሕክምና ለትውልዶች ለኩላሊት እና የሽንት ቱቦ ጤና ጥቅም ላይ ውሏል። የአዘገጃጀቱ እውቀት በተለምዶ በባህላዊ ፈዋሾች ይተላለፋል።",
    scientificBenefits: ["Saponins may have diuretic properties", "Traditional use suggests kidney-protective effects", "Anti-inflammatory compounds present", "More research needed to confirm mechanisms"],
    dosage: "Dosage varies - consult traditional healer for proper preparation and amount.",
    dosageAmharic: "መጠን ይለያያል - ለትክክለኛ አዘገጃጀት እና መጠን ባህላዊ ሐኪምን ያማክሩ።",
    warnings: ["Use only under guidance of experienced traditional healer", "Not well studied scientifically", "May cause side effects if improperly prepared", "Avoid during pregnancy and breastfeeding"]
  },
  {
    name: "Senafich (Senna)",
    amharic: "ሰናፍች",
    scientificName: "Senna alexandrina",
    uses: ["Constipation", "Digestive aid", "Antimicrobial", "Cleansing"],
    usesAmharic: ["ድርቀት", "ምግብ መፍጨት", "ፀረ-ተህዋሲያን", "ማጽዳት"],
    preparation: "Dried leaves or pods steeped as tea, taken at bedtime",
    preparationAmharic: "የደረቁ ቅጠሎች ወይም ፍሬዎች እንደ ሻይ ተፈልተው፣ ከመተኛት በፊት ይወሰዳሉ",
    category: "Digestive",
    categoryAmharic: "የምግብ መፍጫ",
    emoji: "🌿",
    image: senafichImg,
    detailedInfo: "Senafich is a small shrub with pinnate leaves and bright yellow flowers. Contains sennosides (anthraquinones) with powerful laxative and antimicrobial properties. Used for short-term relief of constipation.",
    detailedInfoAmharic: "ሰናፍች ላባ ቅርጽ ያላቸው ቅጠሎች እና ብሩህ ቢጫ አበቦች ያሉት ትንሽ ቁጥቋጦ ነው። ኃይለኛ የሆድ ማዘል እና ፀረ-ተህዋሲያን ባህሪያት ያላቸውን ሴኖሳይዶች (አንትራኩኖኖች) ይዘዋል።",
    history: "Senna has been used across North Africa and the Horn of Africa for centuries. The plant grows in Ethiopia's lowland regions and has been traded along ancient routes. It remains an important traditional remedy for digestive issues.",
    historyAmharic: "ሰናፍች በሰሜን አፍሪካ እና በአፍሪካ ቀንድ ውስጥ ለዘመናት ጥቅም ላይ ውሏል። ተክሉ በኢትዮጵያ ቆላማ አካባቢዎች ያድጋል እና በጥንት መንገዶች ሲገበያይ ቆይቷል።",
    scientificBenefits: ["Sennosides stimulate bowel movements within 6-12 hours", "FDA-approved as safe and effective laxative for short-term use", "May have antimicrobial properties", "Works by increasing intestinal motility"],
    dosage: "For constipation: 10-20mg sennosides (typically 1-2 leaves or pods) at bedtime. Effects occur in 6-12 hours. Use for maximum 1 week.",
    dosageAmharic: "ለድርቀት: 10-20 ሚ.ግ ሴኖሳይዶች (በተለምዶ 1-2 ቅጠሎች ወይም ፍሬዎች) ከመተኛት በፊት። ውጤቱ በ6-12 ሰዓታት ውስጥ ይታያል። ከፍተኛ ለ1 ሳምንት ይጠቀሙ።",
    warnings: ["Not for long-term use - can cause dependency", "May cause cramping and electrolyte imbalance", "Avoid during pregnancy and breastfeeding", "Not for children under 12 without medical advice"]
  },
  {
    name: "Telba (Flax Seeds)",
    amharic: "ተልባ",
    scientificName: "Linum usitatissimum",
    uses: ["Heart health", "Digestion", "Anti-inflammatory", "Cholesterol management"],
    usesAmharic: ["የልብ ጤና", "ምግብ መፍጨት", "ብግነት መቀነስ", "ኮሌስትሮል አያያዝ"],
    preparation: "Grind seeds and add to food, drinks, or make into porridge (kinche)",
    preparationAmharic: "ዘሮቹን ይፍጩ እና ወደ ምግብ፣ መጠጦች ይጨምሩ ወይም ቅንጨ ያዘጋጁ",
    category: "Heart Health",
    categoryAmharic: "የልብ ጤና",
    emoji: "🌾",
    image: telbaImg,
    detailedInfo: "Telba, or flax, is an annual herb with slender stems and beautiful blue flowers. Seeds are among the richest plant sources of omega-3 fatty acids (ALA) and contain lignans with powerful health benefits.",
    detailedInfoAmharic: "ተልባ ቀጫጭን ግንዶች እና ቆንጆ ሰማያዊ አበቦች ያሉት ዓመታዊ ቅጠል ነው። ዘሮቹ ከበለጸጉ የእጽዋት የኦሜጋ-3 ስብ አሲድ (ALA) ምንጮች መካከል ናቸው እና ኃይለኛ የጤና ጥቅሞች ያላቸውን ሊግናኖች ይዘዋል።",
    history: "Telba has been cultivated in Ethiopia for thousands of years for food and linseed oil. It's a key ingredient in kinche (cracked wheat/barley porridge) and other traditional dishes. Ethiopia remains a significant flax producer.",
    historyAmharic: "ተልባ ለሺህ ዓመታት በኢትዮጵያ ለምግብ እና ለተልባ ዘይት ሲለማ ቆይቷል። በቅንጨ እና በሌሎች ባህላዊ ምግቦች ውስጥ ዋና ንጥረ ነገር ነው። ኢትዮጵያ ጉልህ የተልባ አምራች ሆና ቀጥላለች።",
    scientificBenefits: ["Richest plant source of alpha-linolenic acid (omega-3)", "Lignans (SDG) have antioxidant and estrogen-modulating effects", "Soluble fiber helps lower LDL cholesterol", "May help regulate blood pressure"],
    dosage: "1-2 tablespoons of ground flax seeds daily added to food, smoothies, or water. Must be ground to access nutrients - whole seeds pass through undigested.",
    dosageAmharic: "በቀን 1-2 የሾርባ ማንኪያ የተፈጨ ተልባ ዘር ወደ ምግብ፣ ስሙቲ ወይም ውሃ ይጨምሩ። ንጥረ ነገሮችን ለማግኘት መፈጨት አለበት - ሙሉ ዘሮች ሳይፈጩ ያልፋሉ።",
    warnings: ["Drink plenty of water when consuming flax", "May interact with blood thinners due to omega-3 content", "Start with small amounts to avoid digestive upset", "Store ground flax in refrigerator to prevent oxidation"]
  },
  {
    name: "Tiqur Azmud (Black Seed)",
    amharic: "ጥቁር አዝሙድ",
    scientificName: "Nigella sativa",
    uses: ["Immune support", "Anti-inflammatory", "Respiratory health", "Allergies"],
    usesAmharic: ["የበሽታ መከላከያ ድጋፍ", "ብግነት መቀነስ", "የመተንፈሻ ጤና", "አለርጂ"],
    preparation: "Grind seeds and mix with honey, or take black seed oil",
    preparationAmharic: "ዘሮቹን ይፍጩ እና ከማር ጋር ይቀላቅሉ፣ ወይም የጥቁር አዝሙድ ዘይት ይውሰዱ",
    category: "Immunity",
    categoryAmharic: "በሽታ መከላከል",
    emoji: "⚫",
    image: tiqurAzmudImg,
    detailedInfo: "Tiqur Azmud (Nigella sativa) is an annual flowering plant with delicate green leaves and small white flowers, producing black seeds. Contains thymoquinone, a powerful bioactive compound with antioxidant, anti-inflammatory, and immunomodulatory properties.",
    detailedInfoAmharic: "ጥቁር አዝሙድ (ኒጀላ ሳቲቫ) ቀጫጭን አረንጓዴ ቅጠሎች እና ትናንሽ ነጭ አበቦች ያሉት ጥቁር ዘሮችን የሚያፈራ ዓመታዊ ተክል ነው። ፀረ-ኦክሲደንት፣ ፀረ-ብግነት እና የበሽታ መከላከያ ማስተካከያ ባህሪያት ያለው ኃይለኛ ታይሞኩኖን ይዘዋል።",
    history: "Black seed has been called 'the seed of blessing' and used in the Horn of Africa and Middle East for over 3,000 years. Prophet Muhammad is reported to have said it's 'a cure for everything except death.'",
    historyAmharic: "ጥቁር አዝሙድ 'የበረከት ዘር' ተብሎ ተጠርቷል እና በአፍሪካ ቀንድ እና መካከለኛው ምስራቅ ከ3,000 ዓመታት በላይ ጥቅም ላይ ውሏል። ነብዩ መሐመድ 'ከሞት በስተቀር ለሁሉም ነገር መድሐኒት' ብለውታል።",
    scientificBenefits: ["Thymoquinone has potent antioxidant and anti-inflammatory effects", "May help with allergies and asthma symptoms", "Supports immune system function", "Studies show potential anti-diabetic effects"],
    dosage: "1/2 teaspoon of ground seeds or 1 teaspoon of black seed oil daily, mixed with honey. Can be taken morning or evening.",
    dosageAmharic: "በቀን 1/2 የሻይ ማንኪያ የተፈጨ ዘር ወይም 1 የሻይ ማንኪያ የጥቁር አዝሙድ ዘይት ከማር ጋር ተቀላቅሎ። ጠዋት ወይም ማታ ሊወሰድ ይችላል።",
    warnings: ["May lower blood pressure - monitor if on BP medications", "Can interact with blood thinners", "Use caution during pregnancy", "High doses may cause digestive upset"]
  },
  {
    name: "YeDuba Fere (Sycamore Fig)",
    amharic: "የዱባ ፍሬ / ሾላ",
    scientificName: "Ficus sycomorus",
    uses: ["Digestion", "Wound healing", "Antimicrobial", "Skin conditions"],
    usesAmharic: ["ምግብ መፍጨት", "ቁስል መፈወስ", "ፀረ-ተህዋሲያን", "የቆዳ ሁኔታዎች"],
    preparation: "Fruit eaten fresh, or latex from bark applied to wounds",
    preparationAmharic: "ፍሬው ትኩስ ይበላል፣ ወይም ከቅርፊቱ የሚወጣ ነጭ ፈሳሽ በቁስሎች ላይ ይለጠፋል",
    category: "General Health",
    categoryAmharic: "አጠቃላይ ጤና",
    emoji: "🌳",
    image: yedubaFereImg,
    detailedInfo: "YeDuba Fere is a large deciduous tree with broad green leaves, yellowish-white flowers, and sweet edible figs. Contains flavonoids, tannins, and latex with antimicrobial and wound-healing properties. An important tree in Ethiopian culture.",
    detailedInfoAmharic: "የዱባ ፍሬ ሰፊ አረንጓዴ ቅጠሎች፣ ቢጫማ-ነጭ አበቦች እና ጣፋጭ ሊበሉ የሚችሉ ፍሬዎች ያሉት ትልቅ ቅጠሉን የሚጥል ዛፍ ነው። ፀረ-ተህዋሲያን እና ቁስል የማፈወስ ባህሪያት ያላቸውን ፍላቮኖይዶች፣ ታኒኖች እና ነጭ ፈሳሽ ይዘዋል።",
    history: "The sycamore fig has been important in Ethiopian culture for millennia, providing food, shade, and medicine. It's mentioned in ancient texts and often planted near churches and community gathering places.",
    historyAmharic: "የዱባ ፍሬ ዛፍ በኢትዮጵያ ባህል ውስጥ ለሺህ ዓመታት ምግብ፣ ጥላ እና መድሐኒት በመስጠት አስፈላጊ ሆኖ ቆይቷል። በጥንታዊ ጽሑፎች ውስጥ ተጠቅሶ ብዙ ጊዜ ከቤተ ክርስቲያኖች እና ከማህበረሰብ መሰብሰቢያ ቦታዎች አጠገብ ይተከላል።",
    scientificBenefits: ["Latex contains ficin enzyme with wound-healing properties", "Tannins have astringent and antimicrobial effects", "Fruit is nutritious, containing sugars, vitamins, and minerals", "May have anti-inflammatory properties"],
    dosage: "Fruit can be eaten freely when ripe. For wounds: fresh latex applied directly. For digestion: eat 2-3 ripe figs.",
    dosageAmharic: "ፍሬው ሲበስል በነጻነት ሊበላ ይችላል። ለቁስሎች: ትኩስ ነጭ ፈሳሽ በቀጥታ ይለጠፍ። ለምግብ መፍጨት: 2-3 የበሰሉ ፍሬዎችን ይበሉ።",
    warnings: ["Latex can cause skin irritation in sensitive individuals", "Unripe fruit may cause digestive upset", "Some people may be allergic to fig latex", "Wash fruit thoroughly before eating"]
  },
  {
    name: "YeEnsilal Zer (Sweet Basil)",
    amharic: "የእንስላል ዘር / ባዚል",
    scientificName: "Ocimum basilicum",
    uses: ["Stress relief", "Respiratory support", "Digestive aid", "Antimicrobial"],
    usesAmharic: ["ጭንቀት ማስወገድ", "የመተንፈሻ ድጋፍ", "ምግብ መፍጨት", "ፀረ-ተህዋሲያን"],
    preparation: "Use fresh leaves in cooking, or brew as tea",
    preparationAmharic: "ትኩስ ቅጠሎችን በምግብ ውስጥ ይጠቀሙ፣ ወይም እንደ ሻይ ያፍሉ",
    category: "Mental Health",
    categoryAmharic: "የአእምሮ ጤና",
    emoji: "🌿",
    image: yeensilalZerImg,
    detailedInfo: "Sweet basil is an aromatic herb with green leaves and purple-white flowers. Contains essential oils (eugenol, linalool), flavonoids, and rosmarinic acid with antimicrobial and adaptogenic properties. Widely used in Ethiopian cuisine.",
    detailedInfoAmharic: "ጣፋጭ ባዚል አረንጓዴ ቅጠሎች እና ሐምራዊ-ነጭ አበቦች ያሉት ጥሩ መዓዛ ያለው ቅጠል ነው። ፀረ-ተህዋሲያን እና አዳፕቶጀኒክ ባህሪያት ያላቸውን አስፈላጊ ዘይቶች (ዩጀኖል፣ ሊናሎል)፣ ፍላቮኖይዶች እና ሮዝማሪኒክ አሲድ ይዘዋል።",
    history: "Basil has been grown in Ethiopian gardens for centuries. The seeds (chia-like when soaked) are traditionally used in drinks, and the leaves flavor many dishes. Sacred basil is used in Orthodox Christian ceremonies.",
    historyAmharic: "ባዚል በኢትዮጵያ አትክልት ስፍራዎች ለዘመናት ሲበቅል ቆይቷል። ዘሮቹ (ሲጠቡ ቺያ-መሰል) በባህላዊ መንገድ በመጠጦች ውስጥ ይጠቀማሉ፣ እና ቅጠሎቹ ብዙ ምግቦችን ያጣፍጣሉ። ቅዱስ ባዚል በኦርቶዶክስ ክርስቲያን ሥነ ሥርዓቶች ውስጥ ጥቅም ላይ ይውላል።",
    scientificBenefits: ["Eugenol has antimicrobial and anti-inflammatory properties", "Adaptogenic effects help manage stress", "Rosmarinic acid is a powerful antioxidant", "May support healthy blood sugar levels"],
    dosage: "Use liberally in cooking. For tea: steep handful of fresh leaves or 1 teaspoon dried in hot water for 5-10 minutes.",
    dosageAmharic: "በምግብ ውስጥ በብዛት ይጠቀሉ። ለሻይ: እፍኝ ትኩስ ቅጠሎች ወይም 1 የሻይ ማንኪያ የደረቀ በትኩስ ውሃ ውስጥ ለ5-10 ደቂቃዎች ያፍሉ።",
    warnings: ["Generally safe in culinary amounts", "May interact with blood-clotting medications", "Large amounts may affect blood sugar", "Holy basil (tulsi) varieties may have stronger effects"]
  },
  {
    name: "Yetibs Kitel (Kosso)",
    amharic: "የጥብስ ኪተል / ኮሶ",
    scientificName: "Hagenia abyssinica",
    uses: ["Intestinal worms", "Fever", "Antimicrobial", "Tapeworm treatment"],
    usesAmharic: ["የአንጀት ትላትሎች", "ትኩሳት", "ፀረ-ተህዋሲያን", "ሰንደል ትላትል ሕክምና"],
    preparation: "Dried flowers soaked in honey wine (tej) overnight and consumed",
    preparationAmharic: "የደረቁ አበቦች በጠጅ ውስጥ ሌሊቱን ሙሉ ታጥበው ይጠጣሉ",
    category: "Antiparasitic",
    categoryAmharic: "ፀረ-ጥገኛ ተህዋሲያን",
    emoji: "🌺",
    image: yetibsKitelImg,
    detailedInfo: "Yetibs Kitel (Kosso) is a tall tree endemic to Ethiopian highlands with compound leaves and beautiful red flowers. Contains kosin and protokosin - proven anthelmintic compounds that have been used for tapeworm treatment for millennia.",
    detailedInfoAmharic: "የጥብስ ኪተል (ኮሶ) በኢትዮጵያ ደጋማ አካባቢዎች ብቻ የሚገኝ ውህድ ቅጠሎች እና ቆንጆ ቀይ አበቦች ያሉት ረዥም ዛፍ ነው። ለሺህ ዓመታት ለሰንደል ትላትል ሕክምና ጥቅም ላይ የዋሉ ኮሲን እና ፕሮቶኮሲን - የተረጋገጡ ፀረ-ትላትል ውህዶችን ይዘዋል።",
    history: "Kosso has been Ethiopia's primary traditional medicine for tapeworm for over 2,000 years. The tree is protected in many communities due to its medicinal value. Ethiopian traditional healers have detailed knowledge of its preparation and dosing.",
    historyAmharic: "ኮሶ ለ2,000 ዓመታት በላይ ለሰንደል ትላትል የኢትዮጵያ ዋና ባህላዊ መድሐኒት ሆኖ ቆይቷል። ዛፉ በመድሐኒት ዋጋው ምክንያት በብዙ ማህበረሰቦች ውስጥ ይጠበቃል። የኢትዮጵያ ባህላዊ ፈዋሾች ስለ አዘገጃጀቱ እና መጠኑ ዝርዝር እውቀት አላቸው።",
    scientificBenefits: ["Kosin is a proven anthelmintic effective against Taenia (tapeworms)", "Scientific studies confirm traditional use for parasites", "Contains tannins with astringent properties", "May have broader antimicrobial effects"],
    dosage: "15-30g dried flowers soaked in 500ml tej overnight. Consumed on empty stomach. Purgative effects within 2-4 hours. ONLY under traditional healer supervision.",
    dosageAmharic: "15-30 ግራም የደረቁ አበቦች በ500 ሚ.ሊ ጠጅ ውስጥ ሌሊቱን ሙሉ ይጠቡ። ባዶ ሆድ ይጠጣል። የማስለቀስ ውጤት በ2-4 ሰዓታት ውስጥ። ከባህላዊ ሐኪም ክትትል ጋር ብቻ።",
    warnings: ["Can cause severe nausea, vomiting, and cramping", "Overdose can be toxic and dangerous", "NEVER use without traditional healer guidance", "Not for pregnant women, children, or elderly", "Ensure proper hydration before and after use"]
  },
  {
    name: "Zeytun (Olive)",
    amharic: "ዘይቱን",
    scientificName: "Olea europaea",
    uses: ["Heart health", "Anti-inflammatory", "Cholesterol management", "Skin care"],
    usesAmharic: ["የልብ ጤና", "ብግነት መቀነስ", "ኮሌስትሮል አያያዝ", "ቆዳ እንክብካቤ"],
    preparation: "Use olive oil in cooking, or consume olives directly",
    preparationAmharic: "የወይራ ዘይትን በምግብ ውስጥ ይጠቀሉ፣ ወይም ወይራዎችን በቀጥታ ይበሉ",
    category: "Heart Health",
    categoryAmharic: "የልብ ጤና",
    emoji: "🫒",
    image: zeytunImg,
    detailedInfo: "Zeytun (olive tree) is a small evergreen tree with elongated, silvery gray-green leaves and small white flowers. Rich in oleuropein, oleic acid (monounsaturated fat), and powerful antioxidants that protect heart and cellular health.",
    detailedInfoAmharic: "ዘይቱን (የወይራ ዛፍ) ረጅም ብርማ ግራጫ-አረንጓዴ ቅጠሎች እና ትናንሽ ነጭ አበቦች ያሉት ትንሽ ዓመታዊ ዛፍ ነው። ልብን እና የሴል ጤናን የሚከላከሉ ኦሊዩሮፔን፣ ኦሊክ አሲድ እና ኃይለኛ ፀረ-ኦክሲደንቶችን ይዘዋል።",
    history: "Olive cultivation was introduced to Ethiopia through ancient Mediterranean trade routes. It's now grown in suitable highland areas and olive oil has become valued for both culinary and medicinal uses.",
    historyAmharic: "የወይራ ልማት በጥንታዊ የሜዲትራኒያን የንግድ መንገዶች ወደ ኢትዮጵያ ገባ። አሁን በተስማሚ ደጋማ አካባቢዎች ይበቅላል እና የወይራ ዘይት ለምግብ እና ለመድሐኒት አጠቃቀም ዋጋ ተሰጥቶታል።",
    scientificBenefits: ["Oleic acid reduces LDL cholesterol and inflammation", "Oleuropein has potent antioxidant and antimicrobial effects", "Polyphenols protect against cardiovascular disease", "May help regulate blood pressure"],
    dosage: "2-4 tablespoons of extra virgin olive oil daily. Can be used in cooking or as dressing. For skin: apply directly.",
    dosageAmharic: "በቀን 2-4 የሾርባ ማንኪያ ንጹህ የወይራ ዘይት። በምግብ ውስጥ ወይም እንደ ሶስ ሊጠቀም ይችላል። ለቆዳ: በቀጥታ ይለጥፉ።",
    warnings: ["High in calories - use in moderation for weight management", "May interact with blood pressure medications", "Some people may be allergic to olives", "Choose high-quality extra virgin oil for best benefits"]
  },
  {
    name: "Zinjibile (Ginger)",
    amharic: "ዝንጅብል",
    scientificName: "Zingiber officinale",
    uses: ["Nausea", "Motion sickness", "Cold and flu", "Muscle pain"],
    usesAmharic: ["ማቅለሽለሽ", "የመኪና ማቅለሽለሽ", "ጉንፋን እና ፍሉ", "የጡንቻ ህመም"],
    preparation: "Grate fresh ginger into hot water with honey and lemon for warming tea",
    preparationAmharic: "ትኩስ ዝንጅብልን ወደ ትኩስ ውሃ ከማር እና ሎሚ ጋር ለሞቃታማ ሻይ ይፍጩ",
    category: "Immunity",
    categoryAmharic: "በሽታ መከላከል",
    emoji: "🫚",
    image: zinjibileImg,
    detailedInfo: "Zinjibile (ginger) is the same plant as Gewz (Zingiber officinale). This entry emphasizes its use for immunity and cold/flu relief. The rhizome contains gingerols, shogaols, and zingerone - powerful bioactive compounds.",
    detailedInfoAmharic: "ዝንጅብል ከገውዝ ጋር አንድ ተክል ነው (ዚንጊበር ኦፊሲናሌ)። ይህ ግቤት ለበሽታ መከላከያ እና ጉንፋን/ፍሉ እፎይታ አጠቃቀሙን ያጎላል። ራይዞሙ ኃይለኛ ባዮአክቲቭ ውህዶች ጂንጀሮሎች፣ ሾጋኦሎች እና ዚንጀሮንን ይዘዋል።",
    history: "Ginger is one of the most widely used medicinal plants in Ethiopia. Combined with honey and lemon, it's the go-to remedy for cold and flu symptoms across Ethiopian households.",
    historyAmharic: "ዝንጅብል በኢትዮጵያ ከበለጠ በስፋት ጥቅም ላይ ከሚውሉ መድሐኒት እጽዋት አንዱ ነው። ከማር እና ሎሚ ጋር ተቀላቅሎ በኢትዮጵያ ቤተሰቦች ውስጥ ለጉንፋን እና ፍሉ ምልክቶች ዋና መድሐኒት ነው።",
    scientificBenefits: ["Gingerols boost immune cell activity", "Highly effective against nausea from any cause", "Warming effect helps with chills and congestion", "Anti-inflammatory compounds reduce body aches"],
    dosage: "For cold/flu: 2 inches fresh ginger with honey and lemon in hot water, drink 3-4 times daily. For motion sickness: take 250mg 30 minutes before travel.",
    dosageAmharic: "ለጉንፋን/ፍሉ: 2 ኢንች ትኩስ ዝንጅብል ከማር እና ሎሚ ጋር በትኩስ ውሃ፣ በቀን 3-4 ጊዜ ይጠጡ። ለመኪና ማቅለሽለሽ: ከመጓዝ 30 ደቂቃ በፊት 250 ሚ.ግ ይውሰዱ።",
    warnings: ["May interact with blood thinners", "High doses can cause heartburn", "Consult doctor if you have gallbladder issues", "Safe during pregnancy for morning sickness in moderate amounts"]
  }
];

const Remedies = () => {
  const [search, setSearch] = useState("");
  const [selectedRemedy, setSelectedRemedy] = useState<typeof remediesData[0] | null>(null);
  const { t, language } = useLanguage();

  const filteredRemedies = remediesData.filter(remedy =>
    remedy.name.toLowerCase().includes(search.toLowerCase()) ||
    remedy.amharic.includes(search) ||
    remedy.scientificName.toLowerCase().includes(search.toLowerCase()) ||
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
          <div className="mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <FlaskConical className="w-4 h-4" />
            <span>{language === 'am' ? `${remediesData.length} ባህላዊ መድሐኒቶች ከሳይንሳዊ መረጃ ጋር` : `${remediesData.length} traditional remedies with scientific data`}</span>
          </div>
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
              placeholder={language === 'am' ? 'መድሐኒቶችን ይፈልጉ (ስም፣ ሳይንሳዊ ስም፣ ጥቅም)...' : 'Search remedies (name, scientific name, use)...'}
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
                <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-sm rounded-full px-3 py-1">
                  <span className="text-xs text-white/90 italic">{remedy.scientificName}</span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-1">{remedy.name}</h3>
                    <p className="text-xl text-primary font-medium">{remedy.amharic}</p>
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
                    <p className="text-sm text-muted-foreground italic flex items-center gap-1">
                      <Beaker className="w-3 h-3" />
                      {selectedRemedy.scientificName}
                    </p>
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
                    <h4 className="font-semibold flex items-center gap-2">
                      <FlaskConical className="w-4 h-4 text-primary" />
                      {language === 'am' ? 'ሳይንሳዊ ጥቅሞች' : 'Scientific Benefits'}
                    </h4>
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
