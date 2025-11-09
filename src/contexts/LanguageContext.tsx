import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'am' | 'om' | 'ti';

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
    'nav.nutrition': 'Nutrition',
    'nav.education': 'Education',
    'nav.emergency': 'Emergency',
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
    'features.chatbot.desc': 'Chat in Amharic, Tigrigna, or Afan Oromo with our AI health assistant.',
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
    'howItWorks.step1Desc': 'Tell us what you\'re experiencing in your own language. Our AI understands Amharic, Oromo, and Tigrigna.',
    'howItWorks.step2Title': 'Get AI Analysis',
    'howItWorks.step2Desc': 'Our advanced AI analyzes your symptoms and matches them with both traditional remedies and modern medical knowledge.',
    'howItWorks.step3Title': 'Receive Guidance',
    'howItWorks.step3Desc': 'Get personalized recommendations including traditional Ethiopian remedies, nutrition advice, and when to seek medical help.',
    
    // Mission
    'mission.title': 'Our Mission',
    'mission.tag': 'Why We Exist',
    'mission.p1': 'We\'re bridging the gap between traditional Ethiopian medicine and modern technology. Our AI-powered platform provides instant health guidance in your native language, making healthcare accessible to everyone.',
    'mission.p2': 'Whether you\'re in a remote village or a bustling city, HealthHub puts expert health knowledge at your fingertips, respecting and integrating time-tested traditional remedies with modern medical insights.',
    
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
    'about.subtitle': 'Meet the team behind Ethiopian Health Companion',
    'about.mission': 'Our Mission',
    'about.missionText': 'To make traditional Ethiopian medicine and modern healthcare accessible to everyone through innovative technology. We believe in preserving cultural heritage while embracing the future of digital health.',
    'about.team': 'Meet Our Team',
    'about.contributions': 'Key Contributions',
    'about.projectInfo': 'About This Project',
    'about.projectInfoText': 'Ethiopian Health Companion is a comprehensive health platform that combines traditional Ethiopian remedies with modern health information, making it accessible in multiple Ethiopian languages.',
    
    // Login
    'login.title': 'Welcome Back',
    'login.subtitle': 'Sign in to your account to continue',
    'login.signupTitle': 'Create Account',
    'login.signupSubtitle': 'Join MedAIእርሻ to get personalized health guidance',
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
    'nav.nutrition': 'የአመጋገብ መመሪያ',
    'nav.education': 'የጤና ትምህርት',
    'nav.emergency': 'የአደጋ ጊዜ',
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
    'features.chatbot.desc': 'ከ AI የጤና ረዳታችን ጋር በአማርኛ፣ ትግርኛ ወይም አፋን ኦሮሞ ይወያዩ።',
    'features.nutrition.title': 'የኢትዮጵያ አመጋገብ',
    'features.nutrition.desc': 'በባህላዊ የኢትዮጵያ ምግቦች እና በአገር ውስጥ ንጥረ ነገሮች ላይ የተመሰረቱ የአመጋገብ እቅዶችን ያግኙ।',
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
    'howItWorks.step1Desc': 'በራስዎ ቋንቋ ምን እየተሰማዎት እንዳለ ይንገሩን። AI ኣማርኛ፣ ኦሮምኛ እና ትግርኛ ይረዳል።',
    'howItWorks.step2Title': 'የ AI ትንተና ያግኙ',
    'howItWorks.step2Desc': 'የላቀ AI ምልክቶችዎን ይመረምራል እና ከባህላዊ መድሃኒቶች እና ከዘመናዊ የሕክምና እውቀት ጋር ያዛምዳል።',
    'howItWorks.step3Title': 'መመሪያ ይቀበሉ',
    'howItWorks.step3Desc': 'ባህላዊ የኢትዮጵያ መድሃኒቶችን፣ የአመጋገብ ምክሮችን እና መቼ የሕክምና እርዳታ መፈለግ እንዳለብዎት ጨምሮ ግላዊ ምክሮችን ያግኙ።',
    
    // Mission
    'mission.title': 'ተልእኮአችን',
    'mission.tag': 'ለምን እንዳለን',
    'mission.p1': 'በባህላዊ የኢትዮጵያ ሕክምና እና በዘመናዊ ቴክኖሎጂ መካከል ያለውን ክፍተት እየተወልን ነው። በ AI የሚሰራ መድረካችን በየትኛውም ቋንቋ ፈጣን የጤና መመሪያ ይሰጣል።',
    'mission.p2': 'በሩቅ መንደር ወይም በተራራ ከተማ ውስጥ ቢሆኑም፣ HealthHub ባህላዊ መድሃኒቶችን በዘመናዊ የሕክምና እውቀት በማጣመር ስለጤና ያውቃል።',
    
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
    'about.subtitle': 'የኢትዮጵያ ጤና ባልደረባን ከስራው ጀርባ ያለውን ቡድን ይወቁ',
    'about.mission': 'የእኛ ተልዕኮ',
    'about.missionText': 'ባህላዊ የኢትዮጵያ ሕክምና እና ዘመናዊ የጤና አገልግሎትን በፈጠራ ቴክኖሎጂ በኩል ለሁሉም ተደራሽ ለማድረግ። የባህል ቅርሶችን በመጠበቅ የዲጂታል ጤና ወደፊትን በመቀበል እናምናለን።',
    'about.team': 'የእኛን ቡድን ይወቁ',
    'about.contributions': 'ዋና አስተዋጽዖዎች',
    'about.projectInfo': 'ስለዚህ ፕሮጀክት',
    'about.projectInfoText': 'የኢትዮጵያ ጤና ባልደረባ ባህላዊ የኢትዮጵያ መድሃኒቶችን ከዘመናዊ የጤና መረጃ ጋር የሚያጣምር አጠቃላይ የጤና መድረክ ሲሆን በብዙ የኢትዮጵያ ቋንቋዎች ተደራሽ ያደርገዋል።',
    
    // Login
    'login.title': 'እንኳን ደህና መጡ',
    'login.subtitle': 'ለመቀጠል ወደ መለያዎ ይግቡ',
    'login.signupTitle': 'መለያ ይፍጠሩ',
    'login.signupSubtitle': 'ግላዊ የጤና መመሪያ ለማግኘት ወደ MedAIእርሻ ይቀላቀሉ',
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
  },
  om: {
    // Navigation - Oromo
    'nav.home': 'Mana',
    'nav.symptomChecker': 'Mallattoo Sakatta\'aa',
    'nav.remedies': 'Qoricha Aadaa',
    'nav.nutrition': 'Qajeelfama Nyaata',
    'nav.education': 'Barnoota Fayyaa',
    'nav.emergency': 'Yeroo Balaa',
    'nav.about': 'Waa\'ee Keenya',
    'nav.getStarted': 'JALQABI',
    'nav.logout': 'Ba\'i',
    
    // Hero
    'hero.subtitle': 'Waltajjii Fayyaa Itoophiyaa AI tiin Deeggaramu',
    'hero.description': 'Ogummaa fayyaa durii Itoophiyaa teekinooloojii AI ammayyaa waliin walitti fiduun. Gorsa fayyaa dhuunfaa afaan keessan keessatti, beekumsa qoricha aadaatiin deeggaru argadhaa.',
    'hero.checkSymptoms': 'Mallattoo Sakatta\'i',
    'hero.exploreRemedies': 'Qoricha Qoradhu',
    'hero.languages': 'Afaanota',
    'hero.remedies': 'Qoricha',
    'hero.powered': 'Hojjatu',
    
    // Features
    'features.title': 'Waltajjii Fayyaa Guutuu',
    'features.subtitle': 'Teekinooloojii AI ogummaa aadaa Itoophiyaa waliin makuun kunuunsa fayyaa guutuu waan barbaachisu hunda',
    'features.aiChecker.title': 'Sakatta\'aa Mallattoo AI',
    'features.aiChecker.desc': 'Mallattoo afaan keessaniin ibsaa fi hubannoo fayyaa AI tiin humnaan kenname battalumatti argadhaa.',
    'features.remedies.title': 'Qoricha Aadaa',
    'remedies.desc': 'Wal\'aanoo Itoophiyaa dhalootaa biqiltuuwwan irratti hundaa\'e mala qopheessuu bal\'inaan argadhaa.',
    'features.telemedicine.title': 'Tajaajila Telemedicine',
    'features.telemedicine.desc': 'Gorsa ogeessummaa argachuuf ogeessaa fayyaa fi biqiltuuwwan waliin wal qunnamaa.',
    'features.chatbot.title': 'Chatbot Afaan Hedduu',
    'features.chatbot.desc': 'Gargaaraa fayyaa AI keenya waliin Afaan Amaaraa, Tigrigna ykn Afaan Oromoo tiin haasa\'aa.',
    'features.nutrition.title': 'Nyaata Itoophiyaa',
    'features.nutrition.desc': 'Karoora nyaataa nyaata aadaa Itoophiyaa fi wantoota biyyattii irratti hundaa\'e argadhaa.',
    'features.centers.title': 'Gidduugaleewwan Fayyaa',
    'features.centers.desc': 'Walitti makamuu GPS tiin kilinikaa fi wal\'aaltota aadaa dhiyoo argadhaa.',
    'features.prescriptions.title': 'Qorichaa Digital',
    'features.prescriptions.desc': 'Wal\'aanoo keessan yaadachiisa fi hordoffii qoricha digital tiin bulchaa.',
    'features.voice.title': 'Wal-qunnamtii Sagalee',
    'features.voice.desc': 'Argannoo salphaa argachuuf maxxansuu caalaa afaan keessaniin uumamaan dubbachuu.',
    
    // Stats
    'stats.availability': 'Yeroo hunda ni argama',
    'stats.remedies': 'Qoricha',
    'stats.languages': 'Afaanota',
    'stats.powered': 'Kan socho\'u',
    
    // How It Works
    'howItWorks.title': 'Akkamitti Hojjeta',
    'howItWorks.subtitle': 'Tarkaanfii sadi salphaa keessatti qajeelfama fayyaa dhuunfaa argadhu',
    'howItWorks.step1Title': 'Mallattoolee Ibsi',
    'howItWorks.step1Desc': 'Afaan keessaniin maal akka isin mudatu nutti himaa. AI keenya Afaan Amaaraa, Afaan Oromoo fi Afaan Tigrinya ni hubata.',
    'howItWorks.step2Title': 'Xiinxala AI Argadhu',
    'howItWorks.step2Desc': 'AI keenya olaanaan mallattoolee keessan xiinxalee qoricha aadaa fi beekumsa fayyaa ammayyaa waliin ni wal-qabsiisa.',
    'howItWorks.step3Title': 'Qajeelfama Fudhaa',
    'howItWorks.step3Desc': 'Qoricha aadaa Itoophiyaa, gorsa nyaata fi yoom gargaarsa fayyaa barbaaduu akka qabdan dabalatee yaada dhuunfaa argadhaa.',
    
    // Mission
    'mission.title': 'Ergama Keenya',
    'mission.tag': 'Maaliif Akka Jirru',
    'mission.p1': 'Qormaata aadaa Itoophiyaa fi teeknooloojii ammayyaa gidduu jiru xumuruuf hojjechaa jirra. Waltajjiin keenya AI\'n hojjetu afaan keessan sagantaa fayyaa saffisaa ni kenna.',
    'mission.p2': 'Gandaa fagoo yookaan magaalaa guddaa keessa ta\'us, HealthHub qoricha aadaa fi beekumsa fayyaa ammayyaa walitti makuun beekumsa fayyaa ni kenna.',
    
    // CTA
    'cta.title': 'Egeree Kunuunsa Fayyaa Muuxannoo Qopheessiteettaa?',
    'cta.subtitle': 'Qoricha aadaa Itoophiyaa waliin walitti makame gorsa fayyaa AI tiin humna argatu irraa faayidaa argachaa jiran kumaatamaan dabalaa',
    'cta.comingSoon': 'Waltajjii mobaayilaa fi web irratti dhiyoo ni dhufa',
    
    // Footer
    'footer.tagline': 'Beekumsa aadaa fi teeknooloojii kunuunsa fayyaa ammayyaa walitti fiduu. Qajeelfama fayyaa Itoophiyoota hundaaf dhaqqabamuu danda\'u.',
    'footer.copyright': 'Mirga hunduu ni eegama.',
    'footer.quickLinks': 'Geessituu Saffisaa',
    'footer.contact': 'Nu Qunnamaa',
    'footer.contactText': 'Gargaarsi ni barbaachisa? Imala fayyaa keessanitti isin gargaaruuf as jirra.',
    
    // Symptom Checker
    'symptom.title': 'Sakatta\'aa Mallattoo AI',
    'symptom.subtitle': 'Mallattoo keessan ibsaa fi hubannoo fayyaa AI tiin humnaan kenname argadhaa',
    'symptom.label': 'Mallattoo keessan ibsaa',
    'symptom.placeholder': 'Fakkeenya: Mataan na dhukkuba, funyaan na yaa\'a, fi dadhabbiin na qaba...',
    'symptom.analyze': 'Mallattoo Sakatta\'i',
    'symptom.analyzing': 'Sakatta\'aa jiru...',
    'symptom.disclaimer': 'Kun madaallii jalqabaa AI tiin deeggaru. Yeroo hunda qorannoo fi wal\'aanoo sirrii ta\'eef ogeessa fayyaa waliin mariisi.',
    'symptom.conditions': 'Ha\'aloota Ta\'uu Danda\'an',
    'symptom.recommendations': 'Gorsa',
    'symptom.traditional': 'Qoricha Aadaa Itoophiyaa',
    'symptom.error': 'Maaloo mallattoo keessan ibsaa',
    'symptom.errorDesc': 'Yoo xiqqaate ibsa gabaabaa waan isin mudatu galchaa.',
    
    // Remedies
    'remedies.title': 'Mana Kitaabaa Qoricha Aadaa',
    'remedies.subtitle': 'Wal\'aanoo Itoophiyaa dhalootaa biqiltuuwwan irratti hundaa\'e mala qopheessuu bal\'inaan qoradhaa',
    'remedies.search': 'Qoricha maqaa, ha\'ala ykn ramaddii tiin barbaadaa...',
    'remedies.usedFor': 'Fayyadama:',
    'remedies.preparation': 'Qopheessuu:',
    'remedies.noResults': 'Qorichi hin argamne. Jecha barbaachaa adda ta\'e yaali.',
    'symptom.commonSymptoms': 'Mallattoo Baratamoo Filadhu',
    'education.title': 'Barnoota Fayyaa',
    'education.subtitle': 'Waa\'ee qoricha aadaa Itoophiyaa fi gochaalee fayyaa baradhu',
    'nutrition.title': 'Qajeelfama Nyaata Itoophiyaa',
    'nutrition.subtitle': 'Nyaata aadaa Itoophiyaa fi faayidaa fayyaa isaanii',
    'nutrition.breakfast': 'Ciree',
    'nutrition.lunch': 'Laaqana',
    'nutrition.dinner': 'Irbaata',
    'nutrition.snacks': 'Ciruu',
    'nutrition.ingredients': 'Wantoota Barbaachisan',
    'nutrition.benefits': 'Faayidaa Fayyaa',
    'emergency.title': 'Bilbila Yeroo Balaa',
    'emergency.subtitle': 'Lakkoofsota bilbila fayyaa fi yeroo balaa barbaachisoo',
    'emergency.search': 'Quunnama barbaadi...',
    'emergency.alert': 'Akeekkachiisa Balaa',
    'emergency.alertText': 'Yoo balaan lubbuu namaa balleessu mudatee, 907 ykn 939 dafanii bilbilaa',
    'emergency.noResults': 'Quunnamaan barbaacha keessaniin walmadu hin argamne.',
    'about.title': 'Waa\'ee Keenya',
    'about.subtitle': 'Garee Ethiopian Health Companion jedhamuun beekamaa ta\'e waliin beektaa',
    'about.mission': 'Ergama Keenya',
    'about.missionText': 'Qoricha aadaa Itoophiyaatii fi tajaajila fayyaa ammayyaa teknooloojii kalaqaan karaa hundumaa dhaqqabsiisuu. Aadaa kunuunsuu fi egeree fayyaa dijitaalaa fudhachuu amanna.',
    'about.team': 'Garee Keenya Beektaa',
    'about.contributions': 'Gumaacha Ijoo',
    'about.projectInfo': 'Waa\'ee Pirojektii Kanaa',
    'about.projectInfoText': 'Ethiopian Health Companion waltajjii fayyaa guutuu qoricha aadaa Itoophiyaa fi odeeffannoo fayyaa ammayyaa waliin makuun afaan Itoophiyaa hedduudhaan dhaqqabsiisu dha.',
    
    // Login
    'login.title': 'Baga Dhuftan',
    'login.subtitle': 'Itti fufuuf akkaawuntii keetti seeni',
    'login.signupTitle': 'Akkaawuntii Uumi',
    'login.signupSubtitle': 'Qajeelfama fayyaa dhuunfaa argachuuf MedAIእርሻ waliin makamaa',
    'login.email': 'Imeelii',
    'login.emailPlaceholder': 'Imeelii kee galchi',
    'login.password': 'Jecha Icciitii',
    'login.passwordPlaceholder': 'Jecha icciitii kee galchi',
    'login.confirmPassword': 'Jecha Icciitii Mirkaneessi',
    'login.confirmPasswordPlaceholder': 'Jecha icciitii kee mirkaneessi',
    'login.name': 'Maqaa Guutuu',
    'login.namePlaceholder': 'Maqaa guutuu kee galchi',
    'login.loginButton': 'Seeni',
    'login.signupButton': 'Galmaa\'i',
    'login.noAccount': 'Akkaawuntii hin qabdu? Galmaa\'aa',
    'login.hasAccount': 'Akkaawuntii qabdaa? Seeni',
    'login.success': 'Milkaa\'ina',
    'login.error': 'Dogoggora',
    'login.welcomeBack': 'Baga deebitanii dhuftan!',
    'login.accountCreated': 'Akkaawuntiin milkaa\'inaan uumameera!',
    'login.passwordMismatch': 'Jecha icciitiin wal hin simne',
  },
  ti: {
    // Navigation - Tigrigna
    'nav.home': 'ገጽ ህይወት',
    'nav.symptomChecker': 'መርመራ ምልክታት',
    'nav.remedies': 'ባህላዊ መድሃኒታት',
    'nav.nutrition': 'መምርሒ መግቢ',
    'nav.education': 'ትምህርቲ ጥዕና',
    'nav.emergency': 'ህጹጽ',
    'nav.about': 'ብዛዕባና',
    'nav.getStarted': 'ጀምር',
    'nav.logout': 'ውጻእ',
    
    // Hero
    'hero.subtitle': 'ብ AI ዝድገፍ መድረኽ ጥዕና ኢትዮጵያ',
    'hero.description': 'ቀደም ዝበለ ሓገዝ ኢትዮጵያዊ ሕክምና ምስ ዘመናዊ AI ቴክኖሎጂ ብምውህሃድ። ብባህላዊ ፍልጠት ሕክምና ዝድገፍ ውልቃዊ መምርሒ ጥዕና ብቋንቋኻ ተቐበል።',
    'hero.checkSymptoms': 'ምልክታት መርምር',
    'hero.exploreRemedies': 'መድሃኒታት ዳህስስ',
    'hero.languages': 'ቋንቋታት',
    'hero.remedies': 'መድሃኒታት',
    'hero.powered': 'ዝሰርሕ',
    
    // Features
    'features.title': 'ምሉእ መድረኽ ጥዕና',
    'features.subtitle': 'ቴክኖሎጂ AI ምስ ባህላዊ ሓበሬታ ኢትዮጵያ ብምውህሃድ ንምሉእ ክንክን ጥዕና ዘድሊ ኩሉ',
    'features.aiChecker.title': 'መርመራ ምልክታት AI',
    'features.aiChecker.desc': 'ምልክታት ብቋንቋኻ ግለጽን ብ AI ዝተኻእለ ርድኢት ጥዕና ብቕልጡፍ ተቐበልን።',
    'features.remedies.title': 'ባህላዊ መድሃኒታት',
    'features.remedies.desc': 'ኢትዮጵያዊ ወላዲ ኣብ ተኽሊ ዝተመርኮሰ ሕክምናታት ምስ ዝርዝር ኣገባብ ምድላው ርክብ።',
    'features.telemedicine.title': 'ኣገልግሎት ቴለሜዲሲን',
    'features.telemedicine.desc': 'ንሞያዊ ምክክር ምስ ሓኪማትን ስፔሻሊስታት ተኽልን ተራኸብ።',
    'features.chatbot.title': 'ብዙሕ ቋንቋ ዘለዎ ቻትቦት',
    'features.chatbot.desc': 'ምስ AI ሓጋዚ ጥዕናና ብኣማርኛ፡ ትግርኛ ወይ ኣፋን ኦሮሞ ተዘራረብ።',
    'features.nutrition.title': 'ኢትዮጵያዊ ምግቢ',
    'features.nutrition.desc': 'ኣብ ባህላዊ መግብታት ኢትዮጵያን ኣብያተኛ ንጥረነገራትን ዝተመርኮሰ ውጥን መግቢ ተቐበል።',
    'features.centers.title': 'ማእከላት ጥዕና',
    'features.centers.desc': 'ምስ GPS ውህደት ኣብ ዝኽረባ ዝርከቡ ክሊኒክታትን ባህላዊ ፈውስትን ርኸብ።',
    'features.prescriptions.title': 'ዲጂታላዊ መድሃኒት',
    'features.prescriptions.desc': 'ሕክምናታትካ ብመዘኻኸሪታትን ዲጂታላዊ መከታተሊ መድሃኒትን ኣመሓድር።',
    'features.voice.title': 'ርክብ ድምጺ',
    'features.voice.desc': 'ንቐሊል መእተዊ ካብ ምጽሓፍ ዝኸፍአ ብቋንቋኻ ብተፈጥሮ ተዛረብ።',
    
    // Stats
    'stats.availability': 'ኩሉ ግዜ ይርከብ',
    'stats.remedies': 'መድሃኒታት',
    'stats.languages': 'ቋንቋታት',
    'stats.powered': 'ዝንቀሳቐስ',
    
    // How It Works
    'howItWorks.title': 'ከመይ ይሰርሕ',
    'howItWorks.subtitle': 'ብሰለስተ ቀሊል ደረጃታት ውልቃዊ መምርሒ ጥዕና ረኽቡ',
    'howItWorks.step1Title': 'ምልክታት ግለጹ',
    'howItWorks.step1Desc': 'ብቋንቋኹም እንታይ ከም ዝስምዓኩም ንገሩና። AI ታና ኣምሓርኛ፡ ኦሮምኛን ትግርኛን ይርዳእ።',
    'howItWorks.step2Title': 'ትንተና AI ረኽቡ',
    'howItWorks.step2Desc': 'ዝለዓለ AI ምልክታትኩም ይመርምርን ምስ ባህላዊ መድሃኒታትን ዘመናዊ ፍልጠት ሕክምናን የራኽቦ।',
    'howItWorks.step3Title': 'መምርሒ ተቐበሉ',
    'howItWorks.step3Desc': 'ባህላዊ መድሃኒታት ኢትዮጵያ፡ ምኽሪ መግቢን መኣዝ ሕክምና ክትደልዩ ከም ዘለኩምን ዝርዝር ውልቃዊ ምኽርታት ረኽቡ።',
    
    // Mission
    'mission.title': 'ተልእኮና',
    'mission.tag': 'ስለምንታይ ንነብር',
    'mission.p1': 'ኣብ መንጎ ባህላዊ ሕክምና ኢትዮጵያን ዘመናዊ ቴክኖሎጂን ዘሎ ክፍተት እነጽርን ኣሎና። ብ AI ዝሰርሕ መድረኽና ብቋንቋኹም ቅልጡፍ መምርሒ ጥዕና ይህብ።',
    'mission.p2': 'ኣብ ርሑቕ ዓዲ ወይ ከተማ ኮይንኩም፡ HealthHub ባህላዊ መድሃኒታትን ዘመናዊ ፍልጠት ሕክምናን ብምውህሃድ ፍልጠት ጥዕና ይህብ።',
    
    // CTA
    'mission.title': 'ሓበሬታ ምዕቃብ፣ ጥዕና ምሕያል',
    'mission.p1': 'MedAIእርሻ ኣብ መንጎ ቀደም ዝበለ ፍልጠት ሕክምና ኢትዮጵያን ዘመናዊ ቴክኖሎጂ ስሉጥ ምኽርን ዝሃልወ ሕቝፍ የሙልእ። ንትውልድታት ንማሕበረሰባት ኣገልጊሉ ዘሎ ባህላዊ ልምድታት ሕክምና እናኣኽበርና ክንክን ጥዕና ንዅሉ ሰብ ብቋንቋኦም ተበጻሒ ንኸኸውን ቁሩጽ ሓሳብ ኣለና።',
    'mission.p2': 'መድረኽና ንማሕበረሰባት ኢትዮጵያ ዝተበጀ ምሉእ መፍትሒታት ክንክን ጥዕና ንምሃብ መርመራ AI፣ ባህላዊ መድሃኒታት፣ ኣገልግሎታት ቴለሄልዝን ባህላዊ ስምዒታዊነትን የወሃህድ።',
    
    // CTA
    'cta.title': 'መጻኢ ክንክን ጥዕና ንምምካር ድሉው ዲኻ?',
    'cta.subtitle': 'ምስ ባህላዊ ሕክምና ኢትዮጵያ ዝተዋሃሃደ ብ AI ዝተኻእለ መምርሒ ጥዕና ዝተጠቕሙ ኣብ ዝበዝሑ ሽሕ ተጸምበር',
    'cta.comingSoon': 'ናብ መድረኻት ሞባይልን ወብን ብቕልጡፍ የምጽእ',
    
    // Footer
    'footer.tagline': 'ባህላዊ ፍልጠትን ዘመናዊ ቴክኖሎጂ ክንክን ጥዕናን ብምውህሃድ። ንኹሎም ኢትዮጵያውያን ተበጻሒ መምርሒ ጥዕና።',
    'footer.copyright': 'መሰሉ ብሕጊ ዝተሓለወ እዩ።',
    'footer.quickLinks': 'ቅልጡፍ ኣገናኢታት',
    'footer.contact': 'ርኸቡና',
    'footer.contactText': 'ሓገዝ የድልየኩም ድዩ? ኣብ ጉዕዞ ጥዕናኹም ክንሕግዘኩም ኣሎና።',
    'footer.tagline': 'ባህላዊ ሓበሬታ ምስ ዘመናዊ ቴክኖሎጂ ምውህሃድ',
    'footer.copyright': 'ክንክን ጥዕና ኢትዮጵያ ብ AI ን ባህልን ምሕያል።',
    
    // Symptom Checker
    'symptom.title': 'መርመራ ምልክታት AI',
    'symptom.subtitle': 'ምልክታትካ ግለጽን ብ AI ዝተኻእለ ርድኢት ጥዕና ተቐበልን',
    'symptom.label': 'ምልክታትካ ግለጽ',
    'symptom.placeholder': 'ኣብነት: ርእሰይ የምህር፣ ኣፍንጫይ የፍስስ፣ ደኺመ እስማዕ...',
    'symptom.analyze': 'ምልክታት መርምር',
    'symptom.analyzing': 'ኣብ መርመራ...',
    'symptom.disclaimer': 'እዚ ብ AI ዝድገፍ ናይ መጀመርታ ደረጃ ምግማት እዩ። ንቅኑዕ መርመራን ሕክምናን ኩሉ ግዜ ምስ ሞያዊ ጥዕና ተማኸር።',
    'symptom.conditions': 'ክኾኑ ዝኽእሉ ኩነታት',
    'symptom.recommendations': 'ምኽርታት',
    'symptom.traditional': 'ባህላዊ መድሃኒታት ኢትዮጵያ',
    'symptom.error': 'በጃኻ ምልክታትካ ግለጽ',
    'symptom.errorDesc': 'እንታይ ከም ዝስምዓካ ዝኸውን እኳ ሓጺር መግለጺ ኣእቱ።',
    
    // Remedies
    'remedies.title': 'መኽዘን መጽሓፍቲ ባህላዊ መድሃኒታት',
    'remedies.subtitle': 'ኢትዮጵያዊ ወላዲ ኣብ ተኽሊ ዝተመርኮሰ ሕክምናታት ምስ ዝርዝር ኣገባብ ምድላው ዳህስስ',
    'remedies.search': 'መድሃኒታት ብስም፣ ኩነታት ወይ ምድብ ደልይ...',
    'remedies.usedFor': 'ጥቕሚ:',
    'remedies.preparation': 'ምድላው:',
    'remedies.noResults': 'ዝኾነ መድሃኒት ኣይተረኽበን። ዝተፈልየ ቃል ምድላይ ፈትን።',
    'symptom.commonSymptoms': 'ልሙዳት ምልክታት ምረጽ',
    'education.title': 'ትምህርቲ ጥዕና',
    'education.subtitle': 'ብዛዕባ ባህላዊ ሕክምና ኢትዮጵያን ልምድታት ጥዕናን ተማሃር',
    'nutrition.title': 'መምርሒ መግቢ ኢትዮጵያ',
    'nutrition.subtitle': 'ባህላዊ መግብታት ኢትዮጵያን ረብሓታት ጥዕናታቶምን',
    'nutrition.breakfast': 'ቁርሲ',
    'nutrition.lunch': 'ምሳሕ',
    'nutrition.dinner': 'ምሸት',
    'nutrition.snacks': 'መክሰስ',
    'nutrition.ingredients': 'ንጥረ ነገራት',
    'nutrition.benefits': 'ረብሓታት ጥዕና',
    'emergency.title': 'ርክባት ህጹጽ',
    'emergency.subtitle': 'ኣገደስቲ ቁጽሪ ተሌፎን ጥዕናን ህጹጽን',
    'emergency.search': 'ርክባት ድለ...',
    'emergency.alert': 'መጠንቀቕታ ህጹጽ',
    'emergency.alertText': 'ህይወት ዝሓትር ህጹጽ ኩነታት እንተሃልዩ፡ 907 ወይ 939 ብቕልጡፍ ደውል',
    'emergency.noResults': 'ምስ መድለይኻ ዝሰማማዕ ርክብ የለን።',
    'about.title': 'ብዛዕባና',
    'about.subtitle': 'ካብ ሓላፍነት Ethiopian Health Companion ዘሎ ጉጅለ ተዓዘብ',
    'about.mission': 'ተልእኾና',
    'about.missionText': 'ባህላዊ ናይ ኢትዮጵያ ሕክምና ከምኡውን ዘመናዊ ናይ ጥዕና ኣገልግሎት ብፈጠራ ቴክኖሎጂ ንኹሉ ሰብ ክትረኽቦ ምግባር። ባህላዊ ውርሻ እናሓለንና ወደፊት ናይ ዲጂታል ጥዕና ንቕበል።',
    'about.team': 'ጉጅለና ተዓዘብ',
    'about.contributions': 'ቁልፊ ኣበርክቶታት',
    'about.projectInfo': 'ብዛዕባ እዚ ፕሮጀክት',
    'about.projectInfoText': 'Ethiopian Health Companion ኩለመዳይ መድረኽ ጥዕና እዩ ባህላዊ ናይ ኢትዮጵያ መድሃኒታት ምስ ዘመናዊ ሓበሬታ ጥዕና ብምውህሃድ ብብዙሓት ናይ ኢትዮጵያ ቋንቋታት ክትረኽቦ ዝገብር።',
    
    // Login
    'login.title': 'እንቋዕ ደሓን መፃእካ',
    'login.subtitle': 'ንምቕፃል ናብ መለለዪካ ኣትው',
    'login.signupTitle': 'መለለዪ ፍጠር',
    'login.signupSubtitle': 'ውልቃዊ መምርሒ ጥዕና ንምርካብ ናብ MedAIእርሻ ተጸምበር',
    'login.email': 'ኢመይል',
    'login.emailPlaceholder': 'ኢመይልካ ኣእቱው',
    'login.password': 'መሕለፊ ቃል',
    'login.passwordPlaceholder': 'መሕለፊ ቃልካ ኣእቱው',
    'login.confirmPassword': 'መሕለፊ ቃል ኣረጋግፅ',
    'login.confirmPasswordPlaceholder': 'መሕለፊ ቃልካ ኣረጋግፅ',
    'login.name': 'ምሉእ ስም',
    'login.namePlaceholder': 'ምሉእ ስምካ ኣእቱው',
    'login.loginButton': 'ኣትው',
    'login.signupButton': 'ተመዝገብ',
    'login.noAccount': 'መለለዪ የብልካን? ተመዝገብ',
    'login.hasAccount': 'መለለዪ ኣሎካ? ኣትው',
    'login.success': 'ዓወት',
    'login.error': 'ጌጋ',
    'login.welcomeBack': 'እንቋዕ ተመለስካ!',
    'login.accountCreated': 'መለለዪ ብዓወት ተፈጢሩ!',
    'login.passwordMismatch': 'መሕለፊ ቃላት ኣይተዳለዉን',
  }
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key] || translations.en[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};
