import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'am';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Translation data
const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.symptomChecker': 'Symptom Checker',
    'nav.remedies': 'Remedies',
    'nav.resources': 'Resources',
    'nav.nutrition': 'Nutrition',
    'nav.education': 'Education',
    'nav.emergency': 'Emergency',
    'nav.hospitals': 'Hospitals',
    'nav.about': 'About Us',
    'nav.getStarted': 'GET STARTED',
    'nav.logout': 'Logout',
    
    // Hero
    'hero.subtitle': 'AI-Powered Ethiopian Health Platform',
    'hero.description': 'Bridging ancient Ethiopian healing wisdom with modern AI technology. Get personalized health guidance in your language, powered by traditional medicine knowledge.',
    'hero.checkSymptoms': 'Check Symptoms',
    'hero.exploreRemedies': 'Explore Remedies',
    'hero.languages': 'Languages',
    'hero.remedies': 'Remedies',
    'hero.powered': 'Powered',
    
    // Features
    'features.title': 'Comprehensive Health Platform',
    'features.subtitle': 'Everything you need for holistic healthcare, combining AI technology with Ethiopian traditional wisdom',
    'features.aiChecker.title': 'AI Symptom Checker',
    'features.aiChecker.desc': 'Describe symptoms in your language and get AI-powered health insights instantly.',
    'features.remedies.title': 'Traditional Remedies',
    'features.remedies.desc': 'Access Ethiopian indigenous plant-based treatments with detailed preparation methods.',
    'features.telemedicine.title': 'Telemedicine',
    'features.telemedicine.desc': 'Connect with doctors and herbal specialists for professional consultation.',
    'features.chatbot.title': 'Multilingual Chatbot',
    'features.chatbot.desc': 'Chat in Amharic or English with our AI health assistant.',
    'features.nutrition.title': 'Ethiopian Nutrition',
    'features.nutrition.desc': 'Get diet plans based on traditional Ethiopian foods and local ingredients.',
    'features.centers.title': 'Health Centers',
    'features.centers.desc': 'Find nearby clinics and traditional healers with GPS integration.',
    'features.prescriptions.title': 'Digital Prescriptions',
    'features.prescriptions.desc': 'Manage your treatments with reminders and digital prescription tracking.',
    'features.voice.title': 'Voice Interaction',
    'features.voice.desc': 'Speak naturally in your language instead of typing for easier access.',
    
    // Stats
    'stats.availability': 'Available',
    'stats.remedies': 'Remedies',
    'stats.languages': 'Languages',
    'stats.powered': 'Powered',
    
    // How It Works
    'howItWorks.title': 'How It Works',
    'howItWorks.subtitle': 'Get personalized health guidance in three simple steps',
    'howItWorks.step1Title': 'Describe Symptoms',
    'howItWorks.step1Desc': 'Tell us what you\'re experiencing in your own language. Our AI understands Amharic and English.',
    'howItWorks.step2Title': 'Get AI Analysis',
    'howItWorks.step2Desc': 'Our advanced AI analyzes your symptoms and matches them with both traditional remedies and modern medical knowledge.',
    'howItWorks.step3Title': 'Receive Guidance',
    'howItWorks.step3Desc': 'Get personalized recommendations including traditional Ethiopian remedies, nutrition advice, and when to seek medical help.',
    
    // Mission
    'mission.title': 'Our Mission',
    'mission.tag': 'Why We Exist',
    'mission.p1': 'We\'re bridging the gap between traditional Ethiopian medicine and modern technology. Our AI-powered platform provides instant health guidance in your native language, making healthcare accessible to everyone.',
    'mission.p2': 'Whether you\'re in a remote village or a bustling city, Med AI puts expert health knowledge at your fingertips, respecting and integrating time-tested traditional remedies with modern medical insights.',
    
    // CTA
    'cta.title': 'Ready to Experience the Future of Healthcare?',
    'cta.subtitle': 'Join thousands who are already benefiting from AI-powered health guidance combined with traditional Ethiopian medicine',
    'cta.comingSoon': 'Coming soon to mobile and web platforms',
    
    // Footer
    'footer.tagline': 'Bridging traditional wisdom with modern healthcare technology. Accessible health guidance for all Ethiopians.',
    'footer.copyright': 'All rights reserved.',
    'footer.quickLinks': 'Quick Links',
    'footer.contact': 'Contact',
    'footer.contactText': 'Need help? We\'re here to assist you with your health journey.',
    
    // Symptom Checker
    'symptom.title': 'AI Symptom Checker',
    'symptom.subtitle': 'Describe your symptoms and get AI-powered health insights',
    'symptom.label': 'Describe your symptoms',
    'symptom.placeholder': 'Example: I have a headache, runny nose, and feel tired...',
    'symptom.analyze': 'Analyze Symptoms',
    'symptom.analyzing': 'Analyzing...',
    'symptom.disclaimer': 'This is an AI-powered preliminary assessment. Always consult with a healthcare professional for proper diagnosis and treatment.',
    'symptom.conditions': 'Possible Conditions',
    'symptom.recommendations': 'Recommendations',
    'symptom.traditional': 'Traditional Ethiopian Remedies',
    'symptom.error': 'Please describe your symptoms',
    'symptom.errorDesc': 'Enter at least a brief description of what you\'re experiencing.',
    
    // Remedies
    'remedies.title': 'Traditional Remedies Library',
    'remedies.subtitle': 'Explore Ethiopian indigenous plant-based treatments with detailed preparation methods',
    'remedies.search': 'Search remedies by name, condition, or category...',
    'remedies.usedFor': 'Used for:',
    'remedies.preparation': 'Preparation:',
    'remedies.noResults': 'No remedies found. Try a different search term.',
    'symptom.commonSymptoms': 'Select Common Symptoms',
    'education.title': 'Health Education',
    'education.subtitle': 'Learn about Ethiopian traditional medicine and health practices',
    'nutrition.title': 'Ethiopian Nutrition Guide',
    'nutrition.subtitle': 'Traditional Ethiopian foods and their health benefits',
    'nutrition.breakfast': 'Breakfast',
    'nutrition.lunch': 'Lunch',
    'nutrition.dinner': 'Dinner',
    'nutrition.snacks': 'Snacks',
    'nutrition.ingredients': 'Ingredients',
    'nutrition.benefits': 'Health Benefits',
    'emergency.title': 'Emergency Contacts',
    'emergency.subtitle': 'Important health and emergency contact numbers',
    'emergency.search': 'Search contacts...',
    'emergency.alert': 'Emergency Alert',
    'emergency.alertText': 'In case of life-threatening emergency, call 907 or 939 immediately',
    'emergency.noResults': 'No contacts found matching your search.',
    'about.title': 'About Us',
    'about.subtitle': 'Meet the team behind Med AI',
    'about.mission': 'Our Mission',
    'about.missionText': 'To make traditional Ethiopian medicine and modern healthcare accessible to everyone through innovative technology. We believe in preserving cultural heritage while embracing the future of digital health.',
    'about.team': 'Meet Our Team',
    'about.contributions': 'Key Contributions',
    'about.projectInfo': 'About This Project',
    'about.projectInfoText': 'Med AI is a comprehensive health platform that combines traditional Ethiopian remedies with modern health information, making it accessible in multiple Ethiopian languages.',
    
    // Login
    'login.title': 'Welcome Back',
    'login.subtitle': 'Sign in to your account to continue',
    'login.signupTitle': 'Create Account',
    'login.signupSubtitle': 'Join Med AI to get personalized health guidance',
    'login.email': 'Email',
    'login.emailPlaceholder': 'Enter your email',
    'login.password': 'Password',
    'login.passwordPlaceholder': 'Enter your password',
    'login.confirmPassword': 'Confirm Password',
    'login.confirmPasswordPlaceholder': 'Confirm your password',
    'login.name': 'Full Name',
    'login.namePlaceholder': 'Enter your full name',
    'login.loginButton': 'Sign In',
    'login.signupButton': 'Sign Up',
    'login.noAccount': "Don't have an account? Sign up",
    'login.hasAccount': 'Already have an account? Sign in',
    'login.success': 'Success',
    'login.error': 'Error',
    'login.welcomeBack': 'Welcome back!',
    'login.accountCreated': 'Account created successfully!',
    'login.passwordMismatch': 'Passwords do not match',
  },
  am: {
    // Navigation - Amharic
    'nav.home': 'ዋና ገጽ',
    'nav.symptomChecker': 'የምልክት መመርመሪያ',
    'nav.remedies': 'የባህላዊ መድኃኒቶች',
    'nav.resources': 'ጸብጻቦች',
    'nav.nutrition': 'የአመጋገብ መመሪያ',
    'nav.education': 'የጤና ትምህርት',
    'nav.emergency': 'የአደጋ ጊዜ',
    'nav.hospitals': 'ሆስፒታሎች',
    'nav.about': 'ስለ እኛ',
    'nav.getStarted': 'ይጀምሩ',
    'nav.logout': 'ውጣ',
    
    // Hero
    'hero.subtitle': 'በ AI የሚደገፍ የኢትዮጵያ ጤና መድረክ',
    'hero.description': 'ጥንታዊ የኢትዮጵያ የፈውስ ጥበብን ከዘመናዊ የ AI ቴክኖሎጂ ጋር በማገናኘት። በባህላዊ የሕክምና እውቀት የሚደገፍ ግላዊ የጤና ምክር በአማርኛ ያግኙ።',
    'hero.checkSymptoms': 'ምልክቶችን ይመርምሩ',
    'hero.exploreRemedies': 'መድኃኒቶችን ያስሱ',
    'hero.languages': 'ቋንቋዎች',
    'hero.remedies': 'መድኃኒቶች',
    'hero.powered': 'የሚሰራ',
    
    // Features
    'features.title': 'አጠቃላይ የጤና መድረክ',
    'features.subtitle': 'የ AI ቴክኖሎጂን ከኢትዮጵያ ባህላዊ ጥበብ ጋር በማዋሃድ ለአጠቃላይ ጤና እንክብካቤ የሚያስፈልግዎ ሁሉ',
    'features.aiChecker.title': 'የ AI ምልክት መመርመሪያ',
    'features.aiChecker.desc': 'በቋንቋዎ ምልክቶችን ይግለጹ እና በ AI የተጎለበተ የጤና ግንዛቤ በፍጥነት ያግኙ።',
    'features.remedies.title': 'ባህላዊ መድኃኒቶች',
    'features.remedies.desc': 'የኢትዮጵያ ተወላጅ በእጽዋት ላይ የተመሰረቱ ሕክምናዎችን ከዝርዝር የዝግጅት ዘዴዎች ጋር ይድረሱ።',
    'features.telemedicine.title': 'የቴሌሜዲሲን አገልግሎት',
    'features.telemedicine.desc': 'ለባለሙያ ምክክር ከሐኪሞች እና የእፅዋት ስፔሻሊስቶች ጋር ይገናኙ።',
    'features.chatbot.title': 'ባለብዙ ቋንቋ ቻትቦት',
    'features.chatbot.desc': 'ከ AI የጤና ረዳታችን ጋር በአማርኛ ወይም በእንግሊዝኛ ይወያዩ።',
    'features.nutrition.title': 'የኢትዮጵያ አመጋገብ',
    'features.nutrition.desc': 'በባህላዊ የኢትዮጵያ ምግቦች እና በአገር ውስጥ ንጥረ ነገሮች ላይ የተመሰረቱ የአመጋገብ እቅዶችን ያግኙ።',
    'features.centers.title': 'የጤና ማዕከላት',
    'features.centers.desc': 'በ GPS ውህደት በአቅራቢያ ያሉ ክሊኒኮችን እና ባህላዊ ፈዋሾችን ያግኙ።',
    'features.prescriptions.title': 'ዲጂታል የሕክምና ማዘዣዎች',
    'features.prescriptions.desc': 'ሕክምናዎችዎን በማስታወሻዎች እና በዲጂታል ማዘዣ ክትትል ያስተዳድሩ።',
    'features.voice.title': 'የድምጽ መስተጋብር',
    'features.voice.desc': 'ለቀላል መዳረሻ ከመተየብ ይልቅ በቋንቋዎ በተፈጥሮ ይናገሩ።',
    
    // Stats
    'stats.availability': 'ሁሌም ይገኛል',
    'stats.remedies': 'መድሃኒቶች',
    'stats.languages': 'ቋንቋዎች',
    'stats.powered': 'የሚንቀሳቀሰው',
    
    // How It Works
    'howItWorks.title': 'እንዴት ይሰራል',
    'howItWorks.subtitle': 'በሶስት ቀላል ደረጃዎች ግላዊ የጤና መመሪያ ያግኙ',
    'howItWorks.step1Title': 'ምልክቶችን ይግለጹ',
    'howItWorks.step1Desc': 'በራስዎ ቋንቋ ምን እየተሰማዎት እንዳለ ይንገሩን። AI አማርኛ እና እንግሊዝኛ ይረዳል።',
    'howItWorks.step2Title': 'የ AI ትንተና ያግኙ',
    'howItWorks.step2Desc': 'የላቀ AI ምልክቶችዎን ይመረምራል እና ከባህላዊ መድሃኒቶች እና ከዘመናዊ የሕክምና እውቀት ጋር ያዛምዳል።',
    'howItWorks.step3Title': 'መመሪያ ይቀበሉ',
    'howItWorks.step3Desc': 'ባህላዊ የኢትዮጵያ መድሃኒቶችን፣ የአመጋገብ ምክሮችን እና መቼ የሕክምና እርዳታ መፈለግ እንዳለብዎት ጨምሮ ግላዊ ምክሮችን ያግኙ።',
    
    // Mission
    'mission.title': 'ተልእኮአችን',
    'mission.tag': 'ለምን እንዳለን',
    'mission.p1': 'በባህላዊ የኢትዮጵያ ሕክምና እና በዘመናዊ ቴክኖሎጂ መካከል ያለውን ክፍተት እየተወልን ነው። በ AI የሚሰራ መድረካችን በየትኛውም ቋንቋ ፈጣን የጤና መመሪያ ይሰጣል።',
    'mission.p2': 'በሩቅ መንደር ወይም በተራራ ከተማ ውስጥ ቢሆኑም፣ Med AI ባህላዊ መድሃኒቶችን በዘመናዊ የሕክምና እውቀት በማጣመር ስለጤና ያውቃል።',
    
    // CTA
    'cta.title': 'የወደፊቱን የጤና እንክብካቤ ለመለማመድ ዝግጁ ነዎት?',
    'cta.subtitle': 'ከባህላዊ የኢትዮጵያ ሕክምና ጋር በተዋሃደ በ AI የተጎለበተ የጤና መመሪያ ተጠቃሚ ለሆኑ በሺዎች ለሚቆጠሩ ተቀላቀሉ',
    'cta.comingSoon': 'ወደ ሞባይል እና ድር መድረኮች በቅርቡ እየመጣ ነው',
    
    // Footer
    'footer.tagline': 'ባህላዊ እውቀትን ከዘመናዊ ጤና አጠባበቅ ቴክኖሎጂ ጋር በማገናኘት። ለሁሉም ኢትዮጵያውያን ተደራሽ የጤና መመሪያ።',
    'footer.copyright': 'መብቱ በህግ የተጠበቀ ነው።',
    'footer.quickLinks': 'ፈጣን አገናኞች',
    'footer.contact': 'ያግኙን',
    'footer.contactText': 'እርዳታ ያስፈልግዎታል? በጤና ጉዞዎ ላይ እንዲረዳዎ እዚህ ነን።',
    
    // Symptom Checker
    'symptom.title': 'የ AI ምልክት መመርመሪያ',
    'symptom.subtitle': 'ምልክቶችዎን ይግለጹ እና በ AI የተጎለበተ የጤና ግንዛቤ ያግኙ',
    'symptom.label': 'ምልክቶችዎን ይግለጹ',
    'symptom.placeholder': 'ምሳሌ፡ ራስ ምታት አለኝ፣ አፍንጫዬ ይፈስሳል፣ እና ድካም ይሰማኛል...',
    'symptom.analyze': 'ምልክቶችን ይመርምሩ',
    'symptom.analyzing': 'በመመርመር ላይ...',
    'symptom.disclaimer': 'ይህ በ AI የሚደገፍ የመጀመሪያ ደረጃ ግምገማ ነው። ለትክክለኛ ምርመራ እና ሕክምና ሁልጊዜ ከጤና ባለሙያ ጋር ይማከሩ።',
    'symptom.conditions': 'ሊሆኑ የሚችሉ ሁኔታዎች',
    'symptom.recommendations': 'ምክሮች',
    'symptom.traditional': 'ባህላዊ የኢትዮጵያ መድኃኒቶች',
    'symptom.error': 'እባክዎ ምልክቶችዎን ይግለጹ',
    'symptom.errorDesc': 'የሚሰማዎትን ቢያንስ አጭር መግለጫ ያስገቡ።',
    
    // Remedies
    'remedies.title': 'የባህላዊ መድኃኒቶች ቤተ-መጻሕፍት',
    'remedies.subtitle': 'የኢትዮጵያ ተወላጅ በእጽዋት ላይ የተመሰረቱ ሕክምናዎችን ከዝርዝር የዝግጅት ዘዴዎች ጋር ያስሱ',
    'remedies.search': 'መድኃኒቶችን በስም፣ በሁኔታ ወይም በምድብ ይፈልጉ...',
    'remedies.usedFor': 'ጥቅም ላይ የዋለው፡',
    'remedies.preparation': 'ዝግጅት፡',
    'remedies.noResults': 'ምንም መድኃኒት አልተገኘም። የተለየ የፍለጋ ቃል ይሞክሩ።',
    'symptom.commonSymptoms': 'የተለመዱ ምልክቶችን ይምረጡ',
    'education.title': 'የጤና ትምህርት',
    'education.subtitle': 'ስለ ኢትዮጵያ ባህላዊ ሕክምና እና የጤና ልምዶች ይማሩ',
    'nutrition.title': 'የኢትዮጵያ የአመጋገብ መመሪያ',
    'nutrition.subtitle': 'የኢትዮጵያ ባህላዊ ምግቦች እና የጤና ጥቅማቸው',
    'nutrition.breakfast': 'ቁርስ',
    'nutrition.lunch': 'ምሳ',
    'nutrition.dinner': 'እራት',
    'nutrition.snacks': 'መክሰስ',
    'nutrition.ingredients': 'ንጥረ ነገሮች',
    'nutrition.benefits': 'የጤና ጥቅሞች',
    'emergency.title': 'የአደጋ ጊዜ ግንኙነቶች',
    'emergency.subtitle': 'አስፈላጊ የጤና እና የአደጋ ጊዜ ስልክ ቁጥሮች',
    'emergency.search': 'እውቂያዎችን ይፈልጉ...',
    'emergency.alert': 'የአደጋ ማስጠንቀቂያ',
    'emergency.alertText': 'በህይወት አደገኛ ሁኔታ ውስጥ፣ 907 ወይም 939 በአስቸኳይ ይደውሉ',
    'emergency.noResults': 'ከፍለጋዎ ጋር የሚዛመድ እውቂያ አልተገኘም።',
    'about.title': 'ስለ እኛ',
    'about.subtitle': 'የ Med AI ቡድንን ይወቁ',
    'about.mission': 'የእኛ ተልዕኮ',
    'about.missionText': 'ባህላዊ የኢትዮጵያ ሕክምና እና ዘመናዊ የጤና አገልግሎትን በፈጠራ ቴክኖሎጂ በኩል ለሁሉም ተደራሽ ለማድረግ። የባህል ቅርሶችን በመጠበቅ የዲጂታል ጤና ወደፊትን በመቀበል እናምናለን።',
    'about.team': 'የእኛን ቡድን ይወቁ',
    'about.contributions': 'ዋና አስተዋጽዖዎች',
    'about.projectInfo': 'ስለዚህ ፕሮጀክት',
    'about.projectInfoText': 'Med AI ባህላዊ የኢትዮጵያ መድሃኒቶችን ከዘመናዊ የጤና መረጃ ጋር የሚያጣምር አጠቃላይ የጤና መድረክ ነው።',
    
    // Login
    'login.title': 'እንኳን ደህና መጡ',
    'login.subtitle': 'ለመቀጠል ወደ መለያዎ ይግቡ',
    'login.signupTitle': 'መለያ ይፍጠሩ',
    'login.signupSubtitle': 'ግላዊ የጤና መመሪያ ለማግኘት ወደ Med AI ይቀላቀሉ',
    'login.email': 'ኢሜይል',
    'login.emailPlaceholder': 'ኢሜይልዎን ያስገቡ',
    'login.password': 'የይለፍ ቃል',
    'login.passwordPlaceholder': 'የይለፍ ቃልዎን ያስገቡ',
    'login.confirmPassword': 'የይለፍ ቃል ያረጋግጡ',
    'login.confirmPasswordPlaceholder': 'የይለፍ ቃልዎን ያረጋግጡ',
    'login.name': 'ሙሉ ስም',
    'login.namePlaceholder': 'ሙሉ ስምዎን ያስገቡ',
    'login.loginButton': 'ግባ',
    'login.signupButton': 'ተመዝገብ',
    'login.noAccount': 'መለያ የለዎትም? ይመዝገቡ',
    'login.hasAccount': 'መለያ አለዎት? ይግቡ',
    'login.success': 'ተሳክቷል',
    'login.error': 'ስህተት',
    'login.welcomeBack': 'እንኳን በደህና መጡ!',
    'login.accountCreated': 'መለያ በተሳካ ሁኔታ ተፈጥሯል!',
    'login.passwordMismatch': 'የይለፍ ቃሎች አይዛመዱም',
  }
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
