import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import Navigation from "@/components/Navigation";
import { useLanguage } from "@/contexts/LanguageContext";
import { Brain, Loader2, AlertCircle, Apple, Building2, ChevronRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useNavigate } from "react-router-dom";
import SymptomHistoryCard from "@/components/SymptomHistoryCard";

const symptomCategories = [
  {
    category: "General",
    categoryAmharic: "አጠቃዋይ",
    symptoms: [
      { name: "Fever", nameAmharic: "ትኩሳት" },
      { name: "Fatigue", nameAmharic: "ድካም" },
      { name: "Headache", nameAmharic: "የራስ ምታት" },
      { name: "Dizziness", nameAmharic: "ማዞር" },
      { name: "Body aches", nameAmharic: "የሰፍነት ቁርጥማት" },
      { name: "Chills", nameAmharic: "ማንቀጥቀጥ" },
      { name: "Sweating", nameAmharic: "ላብ" },
      { name: "Weakness", nameAmharic: "ዝለት / አቅም ማጣት" },
      { name: "Loss of appetite", nameAmharic: "የምግብ ፍዌᎉት መቀነስ" }
    ]
  },
  {
    category: "Respiratory",
    categoryAmharic: "የመተንፈሻ አካላት",
    symptoms: [
      { name: "Cough", nameAmharic: "ሳል" },
      { name: "Shortness of breath", nameAmharic: "የትንፋሽ ማጠር" },
      { name: "Chest pain", nameAmharic: "የደረት ህመም" },
      { name: "Sore throat", nameAmharic: "የጉሮሮ ህመም" },
      { name: "Runny nose", nameAmharic: "የንፍጥ መውረድ" },
      { name: "Wet cough", nameAmharic: "አክታ ያለው ሳል" },
      { name: "Dry cough", nameAmharic: "ደረቅ ሳል" },
      { name: "Breathing difficulty", nameAmharic: "የመተንፈስ ችግር" },
      { name: "Chest tightness", nameAmharic: "የደረት መጥበቅ" }
    ]
  },
  {
    category: "Digestive",
    categoryAmharic: "የምግብ መፍጨት",
    symptoms: [
      { name: "Nausea", nameAmharic: "ማቅለሽለሽ" },
      { name: "Vomiting", nameAmharic: "ማስመለስ" },
      { name: "Diarrhea", nameAmharic: "ተቅማጥ" },
      { name: "Stomach pain", nameAmharic: "የሆድ ህመም" },
      { name: "Abdominal cramps", nameAmharic: "የሆድ ቁርጠት" },
      { name: "Constipation", nameAmharic: "ድርቀት (የሆድ)" },
      { name: "Bloating", nameAmharic: "የሆድ መንፋት" },
      { name: "Indigestion", nameAmharic: "የምግብ አለመፈት" },
      { name: "Rice water stools", nameAmharic: "እንደ ሩዝ ውሃ ያለ ተቅማጥ" }
    ]
  },
  {
    category: "Skin",
    categoryAmharic: "የቆዳ",
    symptoms: [
      { name: "Rash", nameAmharic: "ሽፍታ" },
      { name: "Itching", nameAmharic: "ማሳከክ" },
      { name: "Swelling", nameAmharic: "እብጠት" },
      { name: "Redness", nameAmharic: "መቅላት" },
      { name: "Dry skin", nameAmharic: "የቆዳ መድረቅ" },
      { name: "Blisters", nameAmharic: "አረፋ (ቁስል)" },
      { name: "Skin infestation", nameAmharic: "የቆዳ ጥገኛ ትል ወረራ" }
    ]
  },
  {
    category: "Neurological",
    categoryAmharic: "የነርቭ",
    symptoms: [
      { name: "Neck stiffness", nameAmharic: "የአንገት መገተር" },
      { name: "Confusion", nameAmharic: "መደናለር" },
      { name: "Light sensitivity (Photophobia)", nameAmharic: "ብርሃን መጥዉት" },
      { name: "Drowsiness", nameAmharic: "ማንቀላፋት / ግልብጥብጥ ማለት" },
      { name: "Altered mental status", nameAmharic: "የአእምሮ ሁኔታ መለወጥ" }
    ]
  },
  {
    category: "Joint & Musculoskeletal",
    categoryAmharic: "የመገጣጠሚያ ህመም",
    symptoms: [
      { name: "Joint pain", nameAmharic: "የመገጣጠሚ ህመም" },
      { name: "Muscle pain", nameAmharic: "የጡንቻ ህመም" },
      { name: "Eye pain", nameAmharic: "የአይን ህመም" },
      { name: "Retro-orbital pain", nameAmharic: "ከዓይን በስተጀርባ ያለ ህመም" },
      { name: "Bleeding gums", nameAmharic: "የድድ መድማት" },
      { name: "Palpitations", nameAmharic: "የልብ ትርታ መጨመር" },
      { name: "Excessive hunger", nameAmharic: "ከፍተኛ የራብ ስሜት" },
      { name: "Increased thirst (Polydipsia)", nameAmharic: "ከፍተኛ የውሃ ጥም" },
      { name: "Frequent urination (Polyuria)", nameAmharic: "ተደጋጋሚ ሽንት" },
      { name: "Blurred vision", nameAmharic: "የእይታ ብዥታ" },
      { name: "Loss of taste/smell", nameAmharic: "ጣዕም/ሽታ ማጣት" },
      { name: "Swollen glands", nameAmharic: "የዕጢዎች እብጠት" },
      { name: "Difficulty swallowing", nameAmharic: "ለመዋጥ መቸገር" },
      { name: "Night sweats", nameAmharic: "የሌሊት ላብ" },
      { name: "Weight loss", nameAmharic: "የክብደት መቀነስ" },
      { name: "Dehydration", nameAmharic: "የሰውነት ፈሳሽ ማነስ" }
    ]
  }
];

const SymptomChecker = () => {
  const [symptoms, setSymptoms] = useState("");
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [selectedDisease, setSelectedDisease] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const { toast } = useToast();
  const { t, language } = useLanguage();
  const navigate = useNavigate();

  const calculateBMI = (): string => {
    if (!weight || !height) return "0";
    const weightNum = parseFloat(weight);
    const heightNum = parseFloat(height) / 100;
    return (weightNum / (heightNum * heightNum)).toFixed(1);
  };

  const getBMICategory = (bmiStr: string) => {
    const bmi = parseFloat(bmiStr);
    if (bmi < 18.5) return "Underweight";
    if (bmi < 25) return "Normal weight";
    if (bmi < 30) return "Overweight";
    return "Obese";
  };

  const getNutritionalPlan = () => {
    const bmi = parseFloat(calculateBMI());
    const plan: any = {
      breakfast: [],
      lunch: [],
      dinner: [],
      snacks: []
    };

    // Base plan based on BMI
    if (bmi < 18.5) {
      plan.breakfast = ["Fir-fir with extra butter", "Full fat milk", "Scrambled eggs", "Whole grain bread"];
      plan.lunch = ["Doro wat with injera", "Red lentil stew (Misir wat)", "Rice with meat"];
      plan.dinner = ["Tibs with injera", "Shiro with oil", "Pasta with meat sauce"];
      plan.snacks = ["Nuts and dried fruits", "Avocado", "Full fat yogurt", "Peanut butter"];
    } else if (bmi < 25) {
      plan.breakfast = ["Oatmeal with fruits", "Boiled eggs", "Genfo", "Whole grain bread"];
      plan.lunch = ["Injera with split peas", "Gomen with lean meat", "Chickpea stew"];
      plan.dinner = ["Grilled fish or chicken", "Vegetable stew", "Teff injera"];
      plan.snacks = ["Fresh fruits", "Popcorn", "Low-fat yogurt", "Carrots"];
    } else {
      plan.breakfast = ["Oatmeal with water", "Boiled egg whites", "Fresh fruits"];
      plan.lunch = ["Salad with grilled chicken", "Vegetable soup", "Steamed vegetables"];
      plan.dinner = ["Grilled fish", "Gomen (collard greens)", "Small portion injera"];
      plan.snacks = ["Cucumber", "Tomatoes", "Green tea", "Watermelon"];
    }

    // Adjust based on disease
    if (selectedDisease === "diabetes") {
      plan.avoid = ["White bread", "Sugary drinks", "Processed foods", "White rice"];
      plan.focus = ["High fiber foods", "Whole grains", "Lean proteins", "Green vegetables"];
    } else if (selectedDisease === "hypertension") {
      plan.avoid = ["Salty foods", "Processed meats", "Canned foods", "Fast food"];
      plan.focus = ["Fresh fruits", "Vegetables", "Low-fat dairy", "Whole grains"];
    } else if (selectedDisease === "heart") {
      plan.avoid = ["Fried foods", "Red meat", "Full-fat dairy", "Trans fats"];
      plan.focus = ["Fish", "Olive oil", "Nuts", "Legumes", "Fruits and vegetables"];
    }

    return plan;
  };

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms(prev =>
      prev.includes(symptom)
        ? prev.filter(s => s !== symptom)
        : [...prev, symptom]
    );
  };

  const getSymptomTranslation = useCallback((symptom: string, language: string) => {
    const symptomData = symptomCategories
      .flatMap(cat => cat.symptoms)
      .find(s => s.name === symptom);
    
    if (language === 'am' && symptomData) {
      return symptomData.nameAmharic || symptomData.name;
    }
    return symptomData?.name || symptom;
  }, []);

  const getCategoryTranslation = useCallback((category: string, language: string) => {
    const categoryData = symptomCategories.find(cat => cat.category === category);
    
    if (language === 'am' && categoryData) {
      return categoryData.categoryAmharic || categoryData.category;
    }
    return categoryData?.category || category;
  }, []);

  const analyzeSymptoms = async () => {
    if (!symptoms.trim() && selectedSymptoms.length === 0) {
      toast({
        title: t('symptom.error'),
        description: t('symptom.errorDesc'),
        variant: "destructive"
      });
      return;
    }

    if (!weight || !height) {
      toast({
        title: "Missing Information",
        description: "Please enter your weight and height for personalized recommendations",
        variant: "destructive"
      });
      return;
    }

    setIsAnalyzing(true);
    
    const bmiStr = calculateBMI();
    const bmiCategory = getBMICategory(bmiStr);
    const nutritionPlan = getNutritionalPlan();
    
    // Simulate AI analysis (will be connected to real AI later)
    setTimeout(() => {
      setResult({
        conditions: [
          { name: "Common Cold", probability: "High", icon: "🤧", description: "Viral infection affecting nose and throat" },
          { name: "Seasonal Allergies", probability: "Medium", icon: "🌸", description: "Immune response to environmental allergens" },
          { name: "Flu", probability: "Low", icon: "🦠", description: "Respiratory illness caused by influenza virus" },
        ],
        recommendations: [
          "Get plenty of rest (7-9 hours of sleep)",
          "Stay well hydrated (drink 8-10 glasses of water daily)",
          "Monitor your temperature regularly",
          "Avoid contact with others to prevent spread",
          "Use a humidifier to ease breathing",
          "Wash hands frequently with soap and water"
        ],
        foodsToEat: [
          { name: "Ginger tea", benefit: "Reduces inflammation and soothes throat", icon: "🫖" },
          { name: "Chicken soup with vegetables", benefit: "Provides hydration and nutrients", icon: "🍲" },
          { name: "Citrus fruits (oranges, lemons)", benefit: "High in Vitamin C, boosts immunity", icon: "🍊" },
          { name: "Honey", benefit: "Natural antibacterial, soothes cough", icon: "🍯" },
          { name: "Garlic", benefit: "Antimicrobial properties", icon: "🧄" },
          { name: "Fresh vegetables (especially greens)", benefit: "Rich in vitamins and minerals", icon: "🥬" }
        ],
        foodsToAvoid: [
          { name: "Dairy products", reason: "May increase mucus production", icon: "🥛" },
          { name: "Fried and oily foods", reason: "Harder to digest, may worsen symptoms", icon: "🍟" },
          { name: "Sugary foods and drinks", reason: "Can suppress immune system", icon: "🍭" },
          { name: "Cold beverages", reason: "May irritate throat", icon: "🧊" },
          { name: "Alcohol", reason: "Dehydrates body, weakens immunity", icon: "🍺" }
        ],
        traditionalRemedies: [
          { name: "Eucalyptus steam inhalation", method: "Add leaves to hot water, inhale for 10 minutes" },
          { name: "Fenugreek tea with honey", method: "Steep 1 tsp seeds in hot water, add honey" },
          { name: "Garlic and ginger mixture", method: "Crush and mix with honey, take 1 tsp twice daily" },
          { name: "Lemon and honey in warm water", method: "Mix juice of half lemon with honey in warm water" }
        ],
        lifestyleRecommendations: [
          "Practice gentle yoga or light stretching",
          "Use saline nasal drops for congestion",
          "Keep room temperature comfortable (not too hot or cold)",
          "Avoid smoking and secondhand smoke",
          "Take warm showers to ease congestion"
        ],
        whenToSeek: [
          "Fever above 39°C (102°F) lasting more than 3 days",
          "Difficulty breathing or chest pain",
          "Symptoms persist beyond 10 days",
          "Severe headache or stiff neck",
          "Confusion or difficulty staying awake"
        ],
        bmiInfo: {
          bmi: bmiStr,
          category: bmiCategory,
          weight: weight,
          height: height
        },
        nutritionPlan: nutritionPlan,
        disease: selectedDisease
      });
      setIsAnalyzing(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <Brain className="w-16 h-16 text-primary mx-auto mb-4" />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {t('symptom.title')}
            </h1>
            <p className="text-xl text-muted-foreground">
              {t('symptom.subtitle')}
            </p>
          </div>

          <Card className="p-8 mb-8 bg-gradient-card shadow-elevated">
            <div className="space-y-6">
              {/* Personal Information */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-muted/30 rounded-lg border border-border">
                <div className="space-y-2">
                  <Label htmlFor="weight">Weight (kg)</Label>
                  <Input
                    id="weight"
                    type="number"
                    placeholder="70"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="height">Height (cm)</Label>
                  <Input
                    id="height"
                    type="number"
                    placeholder="170"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="disease">Existing Condition (Optional)</Label>
                  <Select value={selectedDisease} onValueChange={setSelectedDisease}>
                    <SelectTrigger id="disease">
                      <SelectValue placeholder="Select..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">None</SelectItem>
                      <SelectItem value="diabetes">Diabetes</SelectItem>
                      <SelectItem value="hypertension">Hypertension</SelectItem>
                      <SelectItem value="heart">Heart Disease</SelectItem>
                      <SelectItem value="asthma">Asthma</SelectItem>
                      <SelectItem value="kidney">Kidney Disease</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {weight && height && parseFloat(calculateBMI()) > 0 && (
                <div className="p-4 bg-primary/10 rounded-lg border border-primary/30">
                  <p className="text-sm font-medium">
                    Your BMI: <span className="text-lg font-bold text-primary">{calculateBMI()}</span> - {getBMICategory(calculateBMI())}
                  </p>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium mb-4">
                  {language === 'am' ? 'ተለልች ምክት' : t('symptom.label')}
                </label>
                <Textarea
                  placeholder={language === 'am' ? 'የምግብ የሚል ተልልች እዝ...' : t('symptom.placeholder')}
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  rows={4}
                  className="resize-none"
                />
              </div>

              {/* Multiple Choice Symptoms */}
              <div>
                <label className="block text-sm font-medium mb-4">
                  {language === 'am' ? 'ተልልልች ምክት' : t('symptom.commonSymptoms')}
                </label>
                <div className="space-y-4">
                  {symptomCategories.map((category) => (
                    <div key={category.category} className="space-y-2">
                      <h4 className="text-sm font-semibold text-muted-foreground">
                        {getCategoryTranslation(category.category, language)}
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {category.symptoms.map((symptom) => (
                          <div key={symptom.name} className="flex items-center space-x-2">
                            <Checkbox
                              id={symptom.name}
                              checked={selectedSymptoms.includes(symptom.name)}
                              onCheckedChange={() => toggleSymptom(symptom.name)}
                            />
                            <label
                              htmlFor={symptom.name}
                              className="text-sm cursor-pointer decoration-none"
                            >
                              {getSymptomTranslation(symptom.name, language)}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Button 
                onClick={analyzeSymptoms}
                disabled={isAnalyzing}
                variant="hero"
                size="lg"
                className="w-full"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    {t('symptom.analyzing')}
                  </>
                ) : (
                  <>
                    <Brain className="w-5 h-5" />
                    {t('symptom.analyze')}
                  </>
                )}
              </Button>
            </div>
          </Card>

          {result && (
            <div className="space-y-6 animate-fade-in">
              {/* Disclaimer */}
              <Card className="p-4 bg-accent/10 border-accent">
                <div className="flex gap-3">
                  <AlertCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <strong>{t('symptom.disclaimer').split('.')[0]}:</strong> {t('symptom.disclaimer').split('.').slice(1).join('.')}
                  </div>
                </div>
              </Card>

              {/* Possible Conditions */}
              <Card className="p-6 bg-gradient-card">
                <h2 className="text-2xl font-bold mb-4">
                  {language === 'am' ? 'የሚል ሁኔታ' : t('symptom.conditions')}
                </h2>
                <div className="space-y-3">
                  {result.conditions.map((condition: any, index: number) => (
                    <div 
                      key={index}
                      className="flex items-center justify-between p-4 bg-background rounded-lg border border-border"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{condition.icon}</span>
                        <span className="font-medium">{condition.name}</span>
                      </div>
                      <span className="text-sm font-medium text-primary">
                        {condition.probability} probability
                      </span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* General Recommendations */}
              <Card className="p-6 bg-gradient-card">
                <h2 className="text-2xl font-bold mb-4">
                  {language === 'am' ? 'አለልልች' : t('symptom.recommendations')}
                </h2>
                <ul className="space-y-3">
                  {result.recommendations.map((rec: string, index: number) => (
                    <li key={index} className="flex gap-3 p-3 bg-background rounded-lg border border-border">
                      <span className="text-primary font-bold">✓</span>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              {/* Foods to Eat */}
              <Card className="p-6 bg-gradient-card">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  {language === 'am' ? 'መረልልች' : 'Recommended Foods'}
                  <span className="text-2xl">🥗</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {result.foodsToEat.map((food: any, index: number) => (
                    <div 
                      key={index}
                      className="p-4 bg-background rounded-lg border border-border hover:border-primary transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-2xl">{food.icon}</span>
                        <div>
                          <h4 className="font-semibold mb-1">{food.name}</h4>
                          <p className="text-sm text-muted-foreground">{food.benefit}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Foods to Avoid */}
              <Card className="p-6 bg-gradient-card">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  {language === 'am' ? 'ከሚልልች' : 'Foods to Avoid'}
                  <span className="text-2xl">⚠️</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {result.foodsToAvoid.map((food: any, index: number) => (
                    <div 
                      key={index}
                      className="p-4 bg-destructive/5 rounded-lg border border-destructive/20"
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-2xl">{food.icon}</span>
                        <div>
                          <h4 className="font-semibold mb-1">{food.name}</h4>
                          <p className="text-sm text-muted-foreground">{food.reason}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Traditional Remedies */}
              <Card className="p-6 bg-gradient-card">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  {language === 'am' ? 'ባልልልች' : t('symptom.traditional')}
                  <span className="text-secondary">🌿</span>
                </h2>
                <div className="space-y-3">
                  {result.traditionalRemedies.map((remedy: any, index: number) => (
                    <div 
                      key={index}
                      className="p-4 bg-background rounded-lg border border-border"
                    >
                      <h4 className="font-semibold mb-2">{remedy.name}</h4>
                      <p className="text-sm text-muted-foreground italic">{remedy.method}</p>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Lifestyle Recommendations */}
              <Card className="p-6 bg-gradient-card">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  {language === 'am' ? 'የልርምክት መጥር' : 'Lifestyle Tips'}
                  <span className="text-2xl">💪</span>
                </h2>
                <ul className="space-y-2">
                  {result.lifestyleRecommendations.map((tip: string, index: number) => (
                    <li key={index} className="flex gap-3 p-3 bg-background rounded-lg border border-border">
                      <span className="text-primary">→</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              {/* Personalized Nutrition Plan */}
              {result.nutritionPlan && (
                <Card className="p-6 bg-gradient-card">
                  <div className="flex items-center gap-3 mb-1">
                    <Apple className="w-8 h-8 text-primary" />
                    <h2 className="text-xl font-bold">
                      {language === 'am' ? 'ለልተ የለልልች ለል ምል' : 'Your Personalized Nutrition Plan'}
                    </h2>
                  </div>

                  <div className="mb-4 p-4 bg-primary/10 rounded-lg border border-primary/30">
                    <p className="text-sm">
                      {language === 'am' ? 
                        `በBMIህዎይ <strong className="text-primary">{result.bmiInfo.bmi}</strong> ({result.bmiInfo.category})` :
                        `Your BMI of <strong className="text-primary">{result.bmiInfo.bmi}</strong> ({result.bmiInfo.category})`
                      } 
                      {result.disease && result.disease !== "none" && (
                        <span>
                          {language === 'am' ? 
                            `እና <strong className="text-primary">{result.disease}</strong> ሁኔታ` :
                            `and your <strong className="text-primary">{result.disease}</strong> condition`
                          } 
                        </span>
                      )}
                    </p>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <h3 className="font-semibold text-lg mb-3 text-primary">
                        {language === 'am' ? '🌅 ምልልች' : 'Breakfast'}
                      </h3>
                      <ul className="space-y-2">
                        {result.nutritionPlan.breakfast.map((food: string, i: number) => (
                          <li key={i} className="flex items-start gap-2 text-sm p-2 bg-background rounded border border-border">
                            <span className="text-green-600 flex-shrink-0 mt-0.5">✓</span>
                            <span>{food}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-semibold text-lg mb-3 text-primary">
                        {language === 'am' ? '☀️ ምልልች' : 'Lunch'}
                      </h3>
                      <ul className="space-y-2">
                        {result.nutritionPlan.lunch.map((food: string, i: number) => (
                          <li key={i} className="flex items-start gap-2 text-sm p-2 bg-background rounded border border-border">
                            <span className="text-green-600 flex-shrink-0 mt-0.5">✓</span>
                            <span>{food}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-semibold text-lg mb-3 text-primary">
                        {language === 'am' ? '🌙 ምልልች' : 'Dinner'}
                      </h3>
                      <ul className="space-y-2">
                        {result.nutritionPlan.dinner.map((food: string, i: number) => (
                          <li key={i} className="flex items-start gap-2 text-sm p-2 bg-background rounded border border-border">
                            <span className="text-green-600 flex-shrink-0 mt-0.5">✓</span>
                            <span>{food}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-semibold text-lg mb-3 text-primary">
                        {language === 'am' ? '🍎 ምልልች' : 'Snacks'}
                      </h3>
                      <ul className="space-y-2">
                        {result.nutritionPlan.snacks.map((food: string, i: number) => (
                          <li key={i} className="flex items-start gap-2 text-sm p-2 bg-background rounded border border-border">
                            <span className="text-green-600 flex-shrink-0 mt-0.5">✓</span>
                            <span>{food}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {result.nutritionPlan.focus && (
                    <div className="mt-6 p-4 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg">
                      <h4 className="font-semibold mb-2 text-green-900 dark:text-green-100">
                        ✅ {language === 'am' ? 'ተልልልች' : 'Focus On'}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {result.nutritionPlan.focus.map((item: string, i: number) => (
                          <span key={i} className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100 rounded-full text-sm">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {result.nutritionPlan.avoid && (
                    <div className="mt-4 p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg">
                      <h4 className="font-semibold mb-2 text-red-900 dark:text-red-100">
                        ❌ {language === 'am' ? 'ማስው' : 'Avoid'}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {result.nutritionPlan.avoid.map((item: string, i: number) => (
                          <span key={i} className="px-3 py-1 bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-100 rounded-full text-sm">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </Card>
              )}

              {/* When to Seek Medical Help */}
              <Card className="p-6 bg-destructive/10 border-destructive/30">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-destructive">
                  {language === 'am' ? 'መዲ ህልልች ልልምል' : 'When to Seek Medical Help'}
                  <span className="text-2xl">🏥</span>
                </h2>
                <ul className="space-y-2">
                  {result.whenToSeek.map((warning: string, index: number) => (
                    <li key={index} className="flex gap-3 p-3 bg-background rounded-lg border border-destructive/20">
                      <span className="text-destructive font-bold">!</span>
                      <span className="font-medium">{warning}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              {/* Find Hospital CTA */}
              <Card className="p-6 bg-gradient-to-r from-primary to-accent text-primary-foreground">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold mb-1 flex items-center gap-2">
                      {language === 'am' ? 'ዶልልች ህልልች?' : 'Need to see a doctor?'}
                    </h3>
                    <p className="text-sm opacity-90">
                      {language === 'am' ? 'አለል ልልች ማለልል እን እይብል' : 'Find nearby hospitals and book appointments'}
                    </p>
                  </div>
                  <Button
                    variant="secondary"
                    className="rounded-full"
                    onClick={() => navigate("/hospitals")}
                  >
                    Find Hospitals
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </Card>

              {/* Health History Section */}
              <div className="mt-8">
                <h2 className="text-2xl font-bold mb-4">
                  {language === 'am' ? 'የለልልል ምል' : 'Your Health History'}
                </h2>
                <SymptomHistoryCard />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SymptomChecker;
