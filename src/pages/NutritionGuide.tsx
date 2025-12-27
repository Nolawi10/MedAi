import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Navigation from "@/components/Navigation";
import { useLanguage } from "@/contexts/LanguageContext";
import { Apple, Utensils, Calculator, AlertCircle, Clock, Activity, Moon, Sun, Coffee, Salad } from "lucide-react";

const healthConditions = [
  { id: "diabetes", label: "Diabetes", labelAm: "የስኳር በሽታ" },
  { id: "hypertension", label: "Hypertension", labelAm: "የደም ግፊት" },
  { id: "heart-disease", label: "Heart Disease", labelAm: "የልብ በሽታ" },
  { id: "anemia", label: "Anemia", labelAm: "የደም ማነስ" },
  { id: "obesity", label: "Obesity", labelAm: "ውፍረት" },
  { id: "digestive-issues", label: "Digestive Issues", labelAm: "የምግብ መፍጫ ችግር" },
  { id: "kidney-disease", label: "Kidney Disease", labelAm: "የኩላሊት በሽታ" },
  { id: "none", label: "None", labelAm: "ምንም" }
];

const activityLevels = [
  { id: "sedentary", label: "Sedentary (Little or no exercise)", labelAm: "አነስተኛ እንቅስቃሴ" },
  { id: "light", label: "Light (Exercise 1-3 days/week)", labelAm: "ቀለል ያለ (1-3 ቀን በሳምንት)" },
  { id: "moderate", label: "Moderate (Exercise 3-5 days/week)", labelAm: "መካከለኛ (3-5 ቀን በሳምንት)" },
  { id: "active", label: "Active (Exercise 6-7 days/week)", labelAm: "ንቁ (6-7 ቀን በሳምንት)" },
  { id: "very-active", label: "Very Active (Physical job + exercise)", labelAm: "በጣም ንቁ (አካላዊ ሥራ + እንቅስቃሴ)" }
];

const mealTimings = [
  { id: "early", label: "Early (5-7 AM)", labelAm: "ቀድሞ (5-7 AM)" },
  { id: "normal", label: "Normal (7-9 AM)", labelAm: "መደበኛ (7-9 AM)" },
  { id: "late", label: "Late (After 9 AM)", labelAm: "ዘግይቶ (ከ9 AM በኋላ)" }
];

const dietaryRestrictions = [
  { id: "vegetarian", label: "Vegetarian", labelAm: "ቬጀቴሪያን" },
  { id: "vegan", label: "Vegan", labelAm: "ቪጋን" },
  { id: "halal", label: "Halal", labelAm: "ሐላል" },
  { id: "fasting", label: "Orthodox Fasting (No animal products)", labelAm: "ጾም (ኦርቶዶክስ)" },
  { id: "gluten-free", label: "Gluten-Free", labelAm: "ከግሉተን ነፃ" },
  { id: "lactose-free", label: "Lactose-Free", labelAm: "ከወተት ነፃ" }
];

const nutritionData = {
  breakfast: [
    {
      name: "Genfo (Porridge)",
      amharic: "ገንፎ",
      benefits: ["High energy", "Easy digestion", "Rich in minerals"],
      ingredients: ["Barley flour", "Water", "Butter", "Berbere"],
      emoji: "🥣",
      goodFor: ["weight-gain", "normal"],
      avoidIf: ["diabetes", "obesity"],
      restrictions: [],
      timing: ["early", "normal"],
      isVegan: false
    },
    {
      name: "Kinche",
      amharic: "ቅንጬ",
      benefits: ["Protein rich", "Long-lasting energy", "Heart healthy"],
      ingredients: ["Cracked wheat", "Butter", "Salt"],
      emoji: "🌾",
      goodFor: ["normal", "weight-gain", "heart-disease"],
      avoidIf: ["gluten-free"],
      restrictions: [],
      timing: ["normal", "late"],
      isVegan: false
    },
    {
      name: "Fir-fir with Injera",
      amharic: "ፍርፍር",
      benefits: ["Probiotic", "Filling", "Traditional"],
      ingredients: ["Injera", "Berbere", "Oil", "Onions"],
      emoji: "🫓",
      goodFor: ["normal", "digestive-issues"],
      avoidIf: ["obesity"],
      restrictions: ["fasting"],
      timing: ["normal", "late"],
      isVegan: true
    },
    {
      name: "Oatmeal with Fruits",
      amharic: "ኦትሜል ከፍራፍሬ ጋር",
      benefits: ["Fiber rich", "Heart healthy", "Controls blood sugar"],
      ingredients: ["Oats", "Banana", "Honey", "Cinnamon"],
      emoji: "🥣",
      goodFor: ["diabetes", "heart-disease", "weight-loss"],
      avoidIf: [],
      restrictions: ["fasting", "vegan", "vegetarian"],
      timing: ["early", "normal"],
      isVegan: true
    },
    {
      name: "Ethiopian Scrambled Eggs",
      amharic: "እንቁላል ፍርፍር",
      benefits: ["High protein", "Vitamins", "Quick energy"],
      ingredients: ["Eggs", "Tomatoes", "Onions", "Berbere"],
      emoji: "🍳",
      goodFor: ["normal", "weight-loss", "anemia"],
      avoidIf: ["high-cholesterol"],
      restrictions: [],
      timing: ["normal", "late"],
      isVegan: false
    },
    {
      name: "Fasting Fir-fir (Yetsom)",
      amharic: "የጾም ፍርፍር",
      benefits: ["Light", "Plant-based", "Traditional"],
      ingredients: ["Injera", "Tomato sauce", "Onions", "Oil"],
      emoji: "🫓",
      goodFor: ["diabetes", "weight-loss", "heart-disease"],
      avoidIf: [],
      restrictions: ["fasting", "vegan", "vegetarian"],
      timing: ["normal", "late"],
      isVegan: true
    },
    {
      name: "Smoothie Bowl",
      amharic: "ስሙዚ ቦውል",
      benefits: ["Vitamins", "Antioxidants", "Hydrating"],
      ingredients: ["Banana", "Mango", "Papaya", "Seeds"],
      emoji: "🥤",
      goodFor: ["diabetes", "weight-loss", "hypertension"],
      avoidIf: [],
      restrictions: ["fasting", "vegan", "vegetarian"],
      timing: ["early", "normal"],
      isVegan: true
    }
  ],
  lunch: [
    {
      name: "Misir Wot (Lentil Stew)",
      amharic: "ምስር ወጥ",
      benefits: ["High protein", "Iron rich", "Low fat"],
      ingredients: ["Red lentils", "Berbere", "Onions", "Garlic"],
      emoji: "🍲",
      goodFor: ["diabetes", "anemia", "weight-loss", "heart-disease"],
      avoidIf: [],
      restrictions: ["fasting", "vegan", "vegetarian", "halal"],
      timing: ["normal", "late"],
      isVegan: true
    },
    {
      name: "Gomen (Collard Greens)",
      amharic: "ጎመን",
      benefits: ["Vitamin K", "Antioxidants", "Fiber"],
      ingredients: ["Collard greens", "Garlic", "Ginger", "Oil"],
      emoji: "🥬",
      goodFor: ["diabetes", "hypertension", "weight-loss"],
      avoidIf: [],
      restrictions: ["fasting", "vegan", "vegetarian", "halal"],
      timing: ["normal", "late"],
      isVegan: true
    },
    {
      name: "Shiro Wot",
      amharic: "ሽሮ ወጥ",
      benefits: ["Protein", "Quick energy", "Digestive health"],
      ingredients: ["Chickpea powder", "Berbere", "Tomatoes"],
      emoji: "🫘",
      goodFor: ["normal", "weight-gain"],
      avoidIf: ["kidney-disease"],
      restrictions: ["fasting", "vegan", "vegetarian", "halal"],
      timing: ["normal", "late"],
      isVegan: true
    },
    {
      name: "Grilled Fish with Vegetables",
      amharic: "የተጠበሰ ዓሳ",
      benefits: ["Omega-3", "Low calories", "Heart healthy"],
      ingredients: ["Fish", "Vegetables", "Olive oil", "Lemon"],
      emoji: "🐟",
      goodFor: ["diabetes", "heart-disease", "weight-loss"],
      avoidIf: [],
      restrictions: ["halal"],
      timing: ["normal", "late"],
      isVegan: false
    },
    {
      name: "Kik Alicha (Yellow Split Peas)",
      amharic: "ክክ አልጫ",
      benefits: ["Protein", "Mild flavor", "Easy digestion"],
      ingredients: ["Split peas", "Turmeric", "Onions", "Garlic"],
      emoji: "🫘",
      goodFor: ["digestive-issues", "normal"],
      avoidIf: [],
      restrictions: ["fasting", "vegan", "vegetarian", "halal"],
      timing: ["normal", "late"],
      isVegan: true
    },
    {
      name: "Yetsom Beyaynetu (Vegan Platter)",
      amharic: "የፆም በያይነቱ",
      benefits: ["Varied nutrients", "High fiber", "Plant-based"],
      ingredients: ["Mixed vegetables", "Lentils", "Chickpeas"],
      emoji: "🥙",
      goodFor: ["diabetes", "heart-disease", "weight-loss"],
      avoidIf: [],
      restrictions: ["fasting", "vegan", "vegetarian", "halal"],
      timing: ["normal", "late"],
      isVegan: true
    }
  ],
  dinner: [
    {
      name: "Kitfo (Minced Beef)",
      amharic: "ክትፎ",
      benefits: ["High protein", "Iron", "B vitamins"],
      ingredients: ["Minced beef", "Mitmita", "Butter", "Cardamom"],
      emoji: "🥩",
      goodFor: ["anemia", "weight-gain"],
      avoidIf: ["heart-disease", "hypertension", "obesity"],
      restrictions: [],
      timing: ["normal", "late"],
      isVegan: false
    },
    {
      name: "Tibs",
      amharic: "ጥብስ",
      benefits: ["Protein", "Energy", "Satisfying"],
      ingredients: ["Meat cubes", "Peppers", "Onions", "Spices"],
      emoji: "🍖",
      goodFor: ["normal", "weight-gain"],
      avoidIf: ["heart-disease", "obesity"],
      restrictions: [],
      timing: ["normal", "late"],
      isVegan: false
    },
    {
      name: "Ful (Fava Beans)",
      amharic: "ፉል",
      benefits: ["Protein", "Fiber", "Low calorie"],
      ingredients: ["Fava beans", "Tomatoes", "Onions", "Cumin"],
      emoji: "🫘",
      goodFor: ["diabetes", "weight-loss", "heart-disease"],
      avoidIf: [],
      restrictions: ["fasting", "vegan", "vegetarian", "halal"],
      timing: ["normal", "late"],
      isVegan: true
    },
    {
      name: "Doro Wot (Chicken Stew)",
      amharic: "ዶሮ ወጥ",
      benefits: ["Protein", "Traditional", "Satisfying"],
      ingredients: ["Chicken", "Berbere", "Eggs", "Onions"],
      emoji: "🍗",
      goodFor: ["normal", "anemia"],
      avoidIf: ["obesity"],
      restrictions: ["halal"],
      timing: ["normal", "late"],
      isVegan: false
    },
    {
      name: "Vegetable Soup",
      amharic: "የአትክልት ሾርባ",
      benefits: ["Low calorie", "Hydrating", "Nutrient rich"],
      ingredients: ["Mixed vegetables", "Broth", "Herbs"],
      emoji: "🥘",
      goodFor: ["diabetes", "weight-loss", "hypertension"],
      avoidIf: [],
      restrictions: ["fasting", "vegan", "vegetarian", "halal"],
      timing: ["early", "normal", "late"],
      isVegan: true
    },
    {
      name: "Atakilt Wot (Cabbage & Potatoes)",
      amharic: "አታክልት ወጥ",
      benefits: ["Vitamins", "Filling", "Budget-friendly"],
      ingredients: ["Cabbage", "Potatoes", "Carrots", "Turmeric"],
      emoji: "🥬",
      goodFor: ["normal", "digestive-issues"],
      avoidIf: ["diabetes"],
      restrictions: ["fasting", "vegan", "vegetarian", "halal"],
      timing: ["normal", "late"],
      isVegan: true
    }
  ],
  snacks: [
    {
      name: "Kolo (Roasted Barley)",
      amharic: "ቆሎ",
      benefits: ["Fiber", "Energy", "Portable"],
      ingredients: ["Barley", "Chickpeas", "Peanuts"],
      emoji: "🥜",
      goodFor: ["normal", "weight-loss"],
      avoidIf: [],
      restrictions: ["fasting", "vegan", "vegetarian", "halal"],
      timing: ["early", "normal", "late"],
      isVegan: true
    },
    {
      name: "Fresh Avocado Juice",
      amharic: "የአቮካዶ ጭማቂ",
      benefits: ["Healthy fats", "Vitamins", "Hydration"],
      ingredients: ["Avocado", "Sugar", "Water"],
      emoji: "🥑",
      goodFor: ["normal", "heart-disease"],
      avoidIf: ["diabetes", "obesity"],
      restrictions: ["fasting", "vegan", "vegetarian", "halal"],
      timing: ["normal", "late"],
      isVegan: true
    },
    {
      name: "Ambasha (Bread)",
      amharic: "አምባሻ",
      benefits: ["Energy", "Carbs", "Traditional"],
      ingredients: ["Wheat flour", "Cardamom", "Yeast"],
      emoji: "🍞",
      goodFor: ["normal", "weight-gain"],
      avoidIf: ["diabetes", "obesity"],
      restrictions: ["fasting", "vegan", "vegetarian"],
      timing: ["early", "normal"],
      isVegan: true
    },
    {
      name: "Roasted Chickpeas",
      amharic: "የተጠበሰ ሽምብራ",
      benefits: ["Protein", "Crunchy", "Fiber"],
      ingredients: ["Chickpeas", "Salt", "Spices"],
      emoji: "🫘",
      goodFor: ["diabetes", "weight-loss"],
      avoidIf: [],
      restrictions: ["fasting", "vegan", "vegetarian", "halal"],
      timing: ["early", "normal", "late"],
      isVegan: true
    },
    {
      name: "Fresh Fruit Salad",
      amharic: "የፍራፍሬ ሰላጣ",
      benefits: ["Vitamins", "Antioxidants", "Refreshing"],
      ingredients: ["Papaya", "Mango", "Banana", "Orange"],
      emoji: "🍓",
      goodFor: ["diabetes", "hypertension", "weight-loss"],
      avoidIf: [],
      restrictions: ["fasting", "vegan", "vegetarian", "halal"],
      timing: ["early", "normal", "late"],
      isVegan: true
    },
    {
      name: "Yogurt with Honey",
      amharic: "እርጎ ከማር ጋር",
      benefits: ["Probiotics", "Calcium", "Digestive health"],
      ingredients: ["Plain yogurt", "Honey"],
      emoji: "🍯",
      goodFor: ["digestive-issues", "normal"],
      avoidIf: ["diabetes"],
      restrictions: ["vegetarian"],
      timing: ["normal", "late"],
      isVegan: false
    },
    {
      name: "Dates with Nuts",
      amharic: "ተምር ከለውዝ ጋር",
      benefits: ["Energy boost", "Iron", "Natural sweetness"],
      ingredients: ["Dates", "Almonds", "Walnuts"],
      emoji: "🌴",
      goodFor: ["anemia", "weight-gain"],
      avoidIf: ["diabetes"],
      restrictions: ["fasting", "vegan", "vegetarian", "halal"],
      timing: ["early", "normal"],
      isVegan: true
    }
  ]
};

const NutritionGuide = () => {
  const { t, language } = useLanguage();
  const [currentStep, setCurrentStep] = useState(1);
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [bmi, setBmi] = useState<number | null>(null);
  const [selectedConditions, setSelectedConditions] = useState<string[]>([]);
  const [activityLevel, setActivityLevel] = useState("");
  const [breakfastTime, setBreakfastTime] = useState("");
  const [isFasting, setIsFasting] = useState(false);
  const [selectedRestrictions, setSelectedRestrictions] = useState<string[]>([]);
  const [mealsPerDay, setMealsPerDay] = useState("3");
  const [sleepTime, setSleepTime] = useState("");
  const [wakeTime, setWakeTime] = useState("");
  const [showPersonalized, setShowPersonalized] = useState(false);

  const calculateBmi = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height) / 100;
    if (w > 0 && h > 0) {
      const calculatedBmi = w / (h * h);
      setBmi(calculatedBmi);
    }
  };

  const getBmiCategory = (bmiValue: number) => {
    if (bmiValue < 18.5) return { category: "underweight", label: "Underweight", labelAm: "ክብደት ያነሰ", recommendation: "weight-gain", color: "text-yellow-600" };
    if (bmiValue < 25) return { category: "normal", label: "Normal Weight", labelAm: "መደበኛ ክብደት", recommendation: "normal", color: "text-green-600" };
    if (bmiValue < 30) return { category: "overweight", label: "Overweight", labelAm: "ከመጠን በላይ ክብደት", recommendation: "weight-loss", color: "text-orange-600" };
    return { category: "obese", label: "Obese", labelAm: "ውፍረት", recommendation: "weight-loss", color: "text-red-600" };
  };

  const getDailyCalories = () => {
    if (!weight || !height || !age || !gender || !activityLevel) return null;
    
    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseFloat(age);
    
    // Mifflin-St Jeor Equation
    let bmr = gender === "male" 
      ? 10 * w + 6.25 * h - 5 * a + 5
      : 10 * w + 6.25 * h - 5 * a - 161;
    
    const multipliers: { [key: string]: number } = {
      "sedentary": 1.2,
      "light": 1.375,
      "moderate": 1.55,
      "active": 1.725,
      "very-active": 1.9
    };
    
    return Math.round(bmr * (multipliers[activityLevel] || 1.2));
  };

  const toggleCondition = (conditionId: string) => {
    if (conditionId === "none") {
      setSelectedConditions(["none"]);
    } else {
      setSelectedConditions(prev => {
        const filtered = prev.filter(c => c !== "none");
        return filtered.includes(conditionId)
          ? filtered.filter(c => c !== conditionId)
          : [...filtered, conditionId];
      });
    }
  };

  const toggleRestriction = (restrictionId: string) => {
    setSelectedRestrictions(prev =>
      prev.includes(restrictionId)
        ? prev.filter(r => r !== restrictionId)
        : [...prev, restrictionId]
    );
  };

  const filterFoods = (foods: any[]) => {
    if (!showPersonalized) return foods;

    const bmiCategory = bmi ? getBmiCategory(bmi) : null;
    const conditionsLower = selectedConditions.filter(c => c !== "none");

    return foods.filter(food => {
      // Check if food should be avoided based on conditions
      const shouldAvoidCondition = food.avoidIf.some((condition: string) => 
        conditionsLower.includes(condition.toLowerCase())
      );
      if (shouldAvoidCondition) return false;

      // Check dietary restrictions
      if (selectedRestrictions.length > 0) {
        if (selectedRestrictions.includes("fasting") && !food.restrictions.includes("fasting")) {
          return false;
        }
        if (selectedRestrictions.includes("vegan") && !food.isVegan) {
          return false;
        }
        if (selectedRestrictions.includes("vegetarian") && !food.isVegan && !food.restrictions.includes("vegetarian")) {
          return false;
        }
      }

      // Check meal timing
      if (breakfastTime && !food.timing.includes(breakfastTime)) {
        return false;
      }

      // Check if food is good for BMI category
      const isGoodForBmi = bmiCategory ? food.goodFor.includes(bmiCategory.recommendation) : true;
      const isGoodForConditions = conditionsLower.length === 0 || 
        food.goodFor.some((benefit: string) => conditionsLower.includes(benefit));

      return isGoodForBmi || isGoodForConditions || food.goodFor.includes("normal");
    });
  };

  const handleNext = () => {
    if (currentStep === 1) {
      calculateBmi();
    }
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowPersonalized(true);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const dailyCalories = getDailyCalories();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12 animate-fade-in">
          <Apple className="w-16 h-16 text-primary mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {language === "am" ? "የአመጋገብ መመሪያ" : "Nutrition Guide"}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {language === "am" 
              ? "ለእርስዎ ተስማሚ የሆኑ የምግብ ምክሮችን ያግኙ"
              : "Get personalized food recommendations based on your health profile"
            }
          </p>
        </div>

        {!showPersonalized ? (
          <Card className="p-6 md:p-8 mb-8 max-w-4xl mx-auto bg-gradient-card">
            {/* Progress indicator */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                {[1, 2, 3, 4].map((step) => (
                  <div 
                    key={step}
                    className={`flex-1 h-2 rounded-full mx-1 transition-colors ${
                      step <= currentStep ? "bg-primary" : "bg-muted"
                    }`}
                  />
                ))}
              </div>
              <p className="text-sm text-muted-foreground text-center">
                {language === "am" ? `ደረጃ ${currentStep} ከ 4` : `Step ${currentStep} of 4`}
              </p>
            </div>

            {/* Step 1: Basic Info */}
            {currentStep === 1 && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex items-center gap-2 mb-4">
                  <Calculator className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl font-bold">
                    {language === "am" ? "መሠረታዊ መረጃ" : "Basic Information"}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="weight">{language === "am" ? "ክብደት (ኪሎ ግራም)" : "Weight (kg)"}</Label>
                    <Input
                      id="weight"
                      type="number"
                      placeholder={language === "am" ? "ክብደትዎን ያስገቡ" : "Enter your weight"}
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="height">{language === "am" ? "ቁመት (ሴንቲሜትር)" : "Height (cm)"}</Label>
                    <Input
                      id="height"
                      type="number"
                      placeholder={language === "am" ? "ቁመትዎን ያስገቡ" : "Enter your height"}
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="age">{language === "am" ? "ዕድሜ" : "Age"}</Label>
                    <Input
                      id="age"
                      type="number"
                      placeholder={language === "am" ? "ዕድሜዎን ያስገቡ" : "Enter your age"}
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label>{language === "am" ? "ጾታ" : "Gender"}</Label>
                    <Select value={gender} onValueChange={setGender}>
                      <SelectTrigger>
                        <SelectValue placeholder={language === "am" ? "ጾታ ይምረጡ" : "Select gender"} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">{language === "am" ? "ወንድ" : "Male"}</SelectItem>
                        <SelectItem value="female">{language === "am" ? "ሴት" : "Female"}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Lifestyle */}
            {currentStep === 2 && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex items-center gap-2 mb-4">
                  <Activity className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl font-bold">
                    {language === "am" ? "የአኗኗር ዘይቤ" : "Lifestyle & Activity"}
                  </h2>
                </div>

                <div>
                  <Label className="mb-3 block">
                    {language === "am" ? "የእንቅስቃሴ ደረጃ" : "Activity Level"}
                  </Label>
                  <RadioGroup value={activityLevel} onValueChange={setActivityLevel}>
                    {activityLevels.map((level) => (
                      <div key={level.id} className="flex items-center space-x-3 py-2">
                        <RadioGroupItem value={level.id} id={level.id} />
                        <label htmlFor={level.id} className="text-sm cursor-pointer flex-1">
                          {language === "am" ? level.labelAm : level.label}
                        </label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="flex items-center gap-2">
                      <Sun className="w-4 h-4" />
                      {language === "am" ? "የመነሳት ሰዓት" : "Wake Time"}
                    </Label>
                    <Select value={wakeTime} onValueChange={setWakeTime}>
                      <SelectTrigger>
                        <SelectValue placeholder={language === "am" ? "ሰዓት ይምረጡ" : "Select time"} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="5am">5:00 AM</SelectItem>
                        <SelectItem value="6am">6:00 AM</SelectItem>
                        <SelectItem value="7am">7:00 AM</SelectItem>
                        <SelectItem value="8am">8:00 AM</SelectItem>
                        <SelectItem value="9am">9:00 AM</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="flex items-center gap-2">
                      <Moon className="w-4 h-4" />
                      {language === "am" ? "የመተኛት ሰዓት" : "Sleep Time"}
                    </Label>
                    <Select value={sleepTime} onValueChange={setSleepTime}>
                      <SelectTrigger>
                        <SelectValue placeholder={language === "am" ? "ሰዓት ይምረጡ" : "Select time"} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="9pm">9:00 PM</SelectItem>
                        <SelectItem value="10pm">10:00 PM</SelectItem>
                        <SelectItem value="11pm">11:00 PM</SelectItem>
                        <SelectItem value="12am">12:00 AM</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Eating Habits */}
            {currentStep === 3 && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex items-center gap-2 mb-4">
                  <Coffee className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl font-bold">
                    {language === "am" ? "የመመገብ ልምዶች" : "Eating Habits"}
                  </h2>
                </div>

                <div>
                  <Label className="mb-3 block">
                    {language === "am" ? "የቁርስ ሰዓት" : "Breakfast Time"}
                  </Label>
                  <RadioGroup value={breakfastTime} onValueChange={setBreakfastTime}>
                    {mealTimings.map((timing) => (
                      <div key={timing.id} className="flex items-center space-x-3 py-2">
                        <RadioGroupItem value={timing.id} id={`breakfast-${timing.id}`} />
                        <label htmlFor={`breakfast-${timing.id}`} className="text-sm cursor-pointer">
                          {language === "am" ? timing.labelAm : timing.label}
                        </label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                <div>
                  <Label className="mb-3 block">
                    {language === "am" ? "በቀን የምግብ ብዛት" : "Meals Per Day"}
                  </Label>
                  <Select value={mealsPerDay} onValueChange={setMealsPerDay}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2">{language === "am" ? "2 ምግቦች" : "2 meals"}</SelectItem>
                      <SelectItem value="3">{language === "am" ? "3 ምግቦች" : "3 meals"}</SelectItem>
                      <SelectItem value="4">{language === "am" ? "4 ምግቦች" : "4 meals"}</SelectItem>
                      <SelectItem value="5">{language === "am" ? "5+ ምግቦች" : "5+ meals"}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="mb-3 block">
                    {language === "am" ? "የአመጋገብ ገደቦች" : "Dietary Restrictions"}
                  </Label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {dietaryRestrictions.map((restriction) => (
                      <div key={restriction.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={restriction.id}
                          checked={selectedRestrictions.includes(restriction.id)}
                          onCheckedChange={() => toggleRestriction(restriction.id)}
                        />
                        <label htmlFor={restriction.id} className="text-sm cursor-pointer">
                          {language === "am" ? restriction.labelAm : restriction.label}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <Card className={`p-4 border-2 transition-colors ${isFasting ? "border-primary bg-primary/10" : "border-muted"}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Salad className="w-6 h-6 text-primary" />
                      <div>
                        <p className="font-semibold">
                          {language === "am" ? "በአሁኑ ጊዜ ጾም እየጾሙ ነው?" : "Are you currently fasting?"}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {language === "am" ? "የኦርቶዶክስ ጾም ወይም ሌላ" : "Orthodox fasting or other"}
                        </p>
                      </div>
                    </div>
                    <Checkbox
                      checked={isFasting}
                      onCheckedChange={(checked) => {
                        setIsFasting(checked as boolean);
                        if (checked && !selectedRestrictions.includes("fasting")) {
                          setSelectedRestrictions([...selectedRestrictions, "fasting"]);
                        }
                      }}
                    />
                  </div>
                </Card>
              </div>
            )}

            {/* Step 4: Health Conditions */}
            {currentStep === 4 && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex items-center gap-2 mb-4">
                  <AlertCircle className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl font-bold">
                    {language === "am" ? "የጤና ሁኔታዎች" : "Health Conditions"}
                  </h2>
                </div>

                <p className="text-muted-foreground">
                  {language === "am" 
                    ? "የሚመለከቱትን ሁሉ ይምረጡ። ይህ የምግብ ምክሮችዎን ለማስማማት ይረዳናል።"
                    : "Select all that apply. This helps us tailor your food recommendations."
                  }
                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {healthConditions.map((condition) => (
                    <Card 
                      key={condition.id}
                      className={`p-4 cursor-pointer transition-all ${
                        selectedConditions.includes(condition.id)
                          ? "border-primary bg-primary/10"
                          : "hover:border-primary/50"
                      }`}
                      onClick={() => toggleCondition(condition.id)}
                    >
                      <div className="flex items-center gap-2">
                        <Checkbox
                          checked={selectedConditions.includes(condition.id)}
                          onCheckedChange={() => toggleCondition(condition.id)}
                        />
                        <div>
                          <p className="font-medium text-sm">{condition.label}</p>
                          <p className="text-xs text-muted-foreground">{condition.labelAm}</p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8">
              <Button 
                variant="outline" 
                onClick={handleBack}
                disabled={currentStep === 1}
              >
                {language === "am" ? "ተመለስ" : "Back"}
              </Button>
              <Button onClick={handleNext}>
                {currentStep === 4 
                  ? (language === "am" ? "ምክሮችን አሳይ" : "Get Recommendations")
                  : (language === "am" ? "ቀጣይ" : "Next")
                }
              </Button>
            </div>
          </Card>
        ) : (
          <>
            {/* Results Summary */}
            <Card className="p-6 mb-8 max-w-4xl mx-auto bg-gradient-card">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {bmi && (
                  <div className="text-center p-4 bg-background rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">BMI</p>
                    <p className="text-3xl font-bold text-primary">{bmi.toFixed(1)}</p>
                    <p className={`text-sm font-medium ${getBmiCategory(bmi).color}`}>
                      {language === "am" ? getBmiCategory(bmi).labelAm : getBmiCategory(bmi).label}
                    </p>
                  </div>
                )}
                {dailyCalories && (
                  <div className="text-center p-4 bg-background rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">
                      {language === "am" ? "ዕለታዊ ካሎሪ" : "Daily Calories"}
                    </p>
                    <p className="text-3xl font-bold text-primary">{dailyCalories}</p>
                    <p className="text-sm text-muted-foreground">kcal</p>
                  </div>
                )}
                <div className="text-center p-4 bg-background rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">
                    {language === "am" ? "ምግቦች በቀን" : "Meals/Day"}
                  </p>
                  <p className="text-3xl font-bold text-primary">{mealsPerDay}</p>
                  <p className="text-sm text-muted-foreground">
                    {language === "am" ? "የሚመከር" : "recommended"}
                  </p>
                </div>
              </div>

              {(selectedConditions.length > 0 && !selectedConditions.includes("none")) && (
                <div className="mt-4 pt-4 border-t">
                  <p className="text-sm text-muted-foreground mb-2">
                    {language === "am" ? "ለእነዚህ ሁኔታዎች ተስማሚ:" : "Optimized for:"}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedConditions.map(cond => (
                      <span key={cond} className="px-2 py-1 bg-primary/10 text-primary rounded text-sm">
                        {healthConditions.find(c => c.id === cond)?.label}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <Button 
                variant="outline" 
                className="mt-4"
                onClick={() => {
                  setShowPersonalized(false);
                  setCurrentStep(1);
                }}
              >
                {language === "am" ? "መረጃ አስተካክል" : "Edit Profile"}
              </Button>
            </Card>

            <div className="max-w-5xl mx-auto">
              <Tabs defaultValue="breakfast" className="w-full">
                <TabsList className="grid w-full grid-cols-4 mb-8">
                  <TabsTrigger value="breakfast">{language === "am" ? "ቁርስ" : "Breakfast"}</TabsTrigger>
                  <TabsTrigger value="lunch">{language === "am" ? "ምሳ" : "Lunch"}</TabsTrigger>
                  <TabsTrigger value="dinner">{language === "am" ? "እራት" : "Dinner"}</TabsTrigger>
                  <TabsTrigger value="snacks">{language === "am" ? "መክሰስ" : "Snacks"}</TabsTrigger>
                </TabsList>

                {Object.entries(nutritionData).map(([mealType, foods]) => (
                  <TabsContent key={mealType} value={mealType}>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {filterFoods(foods).map((food, index) => (
                        <Card key={index} className="p-6 bg-gradient-card">
                          <div className="flex items-start gap-3 mb-4">
                            <span className="text-4xl">{food.emoji}</span>
                            <div>
                              <h3 className="text-lg font-semibold">{food.name}</h3>
                              <p className="text-xl text-muted-foreground">{food.amharic}</p>
                            </div>
                          </div>

                          {food.isVegan && (
                            <span className="inline-block px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded mb-3">
                              {language === "am" ? "ለጾም ተስማሚ" : "Fasting-friendly"}
                            </span>
                          )}

                          <div className="space-y-3">
                            <div>
                              <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                                <Utensils className="w-4 h-4" />
                                {language === "am" ? "ንጥረ ነገሮች" : "Ingredients"}
                              </h4>
                              <div className="flex flex-wrap gap-2">
                                {food.ingredients.map((ingredient: string, i: number) => (
                                  <span 
                                    key={i}
                                    className="text-xs px-2 py-1 bg-secondary/20 rounded"
                                  >
                                    {ingredient}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div>
                              <h4 className="text-sm font-semibold mb-2">
                                {language === "am" ? "ጥቅሞች" : "Benefits"}
                              </h4>
                              <div className="flex flex-wrap gap-2">
                                {food.benefits.map((benefit: string, i: number) => (
                                  <span 
                                    key={i}
                                    className="text-xs px-2 py-1 bg-primary/10 text-primary rounded"
                                  >
                                    {benefit}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <Clock className="w-3 h-3" />
                              {food.timing.map((t: string) => 
                                mealTimings.find(m => m.id === t)?.label.split(" ")[0]
                              ).join(", ")}
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                    {filterFoods(foods).length === 0 && (
                      <Card className="p-8 text-center">
                        <p className="text-muted-foreground">
                          {language === "am" 
                            ? "ለእርስዎ ምርጫዎች ተስማሚ ምግቦች አልተገኙም። እባክዎ ምርጫዎችዎን ያስተካክሉ።"
                            : "No foods match your current preferences. Try adjusting your filters."
                          }
                        </p>
                      </Card>
                    )}
                  </TabsContent>
                ))}
              </Tabs>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default NutritionGuide;