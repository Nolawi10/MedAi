import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import Navigation from "@/components/Navigation";
import { useLanguage } from "@/contexts/LanguageContext";
import { Apple, Utensils, Calculator, AlertCircle } from "lucide-react";

const healthConditions = [
  "Diabetes", "Hypertension", "Heart Disease", "Anemia", "Obesity", 
  "Digestive Issues", "Kidney Disease", "None"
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
      avoidIf: ["diabetes", "obesity"]
    },
    {
      name: "Kinche",
      amharic: "ቅንጬ",
      benefits: ["Protein rich", "Long-lasting energy", "Heart healthy"],
      ingredients: ["Cracked wheat", "Butter", "Salt"],
      emoji: "🌾",
      goodFor: ["normal", "weight-gain", "heart-disease"],
      avoidIf: []
    },
    {
      name: "Fir-fir with Injera",
      amharic: "ፍርፍር",
      benefits: ["Probiotic", "Filling", "Traditional"],
      ingredients: ["Injera", "Berbere", "Oil", "Onions"],
      emoji: "🫓",
      goodFor: ["normal", "digestive-issues"],
      avoidIf: ["obesity"]
    },
    {
      name: "Oatmeal with Fruits",
      amharic: "ኦትሜል",
      benefits: ["Fiber rich", "Heart healthy", "Controls blood sugar"],
      ingredients: ["Oats", "Banana", "Honey", "Cinnamon"],
      emoji: "🥣",
      goodFor: ["diabetes", "heart-disease", "weight-loss"],
      avoidIf: []
    },
    {
      name: "Ethiopian Scrambled Eggs",
      amharic: "እንቁላል",
      benefits: ["High protein", "Vitamins", "Quick energy"],
      ingredients: ["Eggs", "Tomatoes", "Onions", "Berbere"],
      emoji: "🍳",
      goodFor: ["normal", "weight-loss", "anemia"],
      avoidIf: ["high-cholesterol"]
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
      avoidIf: []
    },
    {
      name: "Gomen (Collard Greens)",
      amharic: "ጎመን",
      benefits: ["Vitamin K", "Antioxidants", "Fiber"],
      ingredients: ["Collard greens", "Garlic", "Ginger", "Oil"],
      emoji: "🥬",
      goodFor: ["diabetes", "hypertension", "weight-loss"],
      avoidIf: []
    },
    {
      name: "Shiro Wot",
      amharic: "ሽሮ ወጥ",
      benefits: ["Protein", "Quick energy", "Digestive health"],
      ingredients: ["Chickpea powder", "Berbere", "Tomatoes"],
      emoji: "🫘",
      goodFor: ["normal", "weight-gain"],
      avoidIf: ["kidney-disease"]
    },
    {
      name: "Grilled Fish with Vegetables",
      amharic: "የተጠበሰ ዓሳ",
      benefits: ["Omega-3", "Low calories", "Heart healthy"],
      ingredients: ["Fish", "Vegetables", "Olive oil", "Lemon"],
      emoji: "🐟",
      goodFor: ["diabetes", "heart-disease", "weight-loss"],
      avoidIf: []
    },
    {
      name: "Kik Alicha (Yellow Split Peas)",
      amharic: "ክክ አልጫ",
      benefits: ["Protein", "Mild flavor", "Easy digestion"],
      ingredients: ["Split peas", "Turmeric", "Onions", "Garlic"],
      emoji: "🫘",
      goodFor: ["digestive-issues", "normal"],
      avoidIf: []
    },
    {
      name: "Yetsom Beyaynetu (Vegan Platter)",
      amharic: "የፆም በያይነቱ",
      benefits: ["Varied nutrients", "High fiber", "Plant-based"],
      ingredients: ["Mixed vegetables", "Lentils", "Chickpeas"],
      emoji: "🥙",
      goodFor: ["diabetes", "heart-disease", "weight-loss"],
      avoidIf: []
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
      avoidIf: ["heart-disease", "hypertension", "obesity"]
    },
    {
      name: "Tibs",
      amharic: "ጥብስ",
      benefits: ["Protein", "Energy", "Satisfying"],
      ingredients: ["Meat cubes", "Peppers", "Onions", "Spices"],
      emoji: "🍖",
      goodFor: ["normal", "weight-gain"],
      avoidIf: ["heart-disease", "obesity"]
    },
    {
      name: "Ful (Fava Beans)",
      amharic: "ፉል",
      benefits: ["Protein", "Fiber", "Low calorie"],
      ingredients: ["Fava beans", "Tomatoes", "Onions", "Cumin"],
      emoji: "🫘",
      goodFor: ["diabetes", "weight-loss", "heart-disease"],
      avoidIf: []
    },
    {
      name: "Doro Wot (Chicken Stew)",
      amharic: "ዶሮ ወጥ",
      benefits: ["Protein", "Traditional", "Satisfying"],
      ingredients: ["Chicken", "Berbere", "Eggs", "Onions"],
      emoji: "🍗",
      goodFor: ["normal", "anemia"],
      avoidIf: ["obesity"]
    },
    {
      name: "Vegetable Soup",
      amharic: "የአትክልት ሾርባ",
      benefits: ["Low calorie", "Hydrating", "Nutrient rich"],
      ingredients: ["Mixed vegetables", "Broth", "Herbs"],
      emoji: "🥘",
      goodFor: ["diabetes", "weight-loss", "hypertension"],
      avoidIf: []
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
      avoidIf: []
    },
    {
      name: "Fresh Avocado Juice",
      amharic: "የአቮካዶ ጭማቂ",
      benefits: ["Healthy fats", "Vitamins", "Hydration"],
      ingredients: ["Avocado", "Sugar", "Water"],
      emoji: "🥑",
      goodFor: ["normal", "heart-disease"],
      avoidIf: ["diabetes", "obesity"]
    },
    {
      name: "Ambasha (Bread)",
      amharic: "አምባሻ",
      benefits: ["Energy", "Carbs", "Traditional"],
      ingredients: ["Wheat flour", "Cardamom", "Yeast"],
      emoji: "🍞",
      goodFor: ["normal", "weight-gain"],
      avoidIf: ["diabetes", "obesity"]
    },
    {
      name: "Roasted Chickpeas",
      amharic: "የተጠበሰ ሽምብራ",
      benefits: ["Protein", "Crunchy", "Fiber"],
      ingredients: ["Chickpeas", "Salt", "Spices"],
      emoji: "🫘",
      goodFor: ["diabetes", "weight-loss"],
      avoidIf: []
    },
    {
      name: "Fresh Fruit Salad",
      amharic: "የፍራፍሬ ሰላጣ",
      benefits: ["Vitamins", "Antioxidants", "Refreshing"],
      ingredients: ["Papaya", "Mango", "Banana", "Orange"],
      emoji: "🍓",
      goodFor: ["diabetes", "hypertension", "weight-loss"],
      avoidIf: []
    },
    {
      name: "Yogurt with Honey",
      amharic: "እርጎ ከማር ጋር",
      benefits: ["Probiotics", "Calcium", "Digestive health"],
      ingredients: ["Plain yogurt", "Honey"],
      emoji: "🍯",
      goodFor: ["digestive-issues", "normal"],
      avoidIf: ["diabetes"]
    }
  ]
};

const NutritionGuide = () => {
  const { t } = useLanguage();
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState<number | null>(null);
  const [selectedConditions, setSelectedConditions] = useState<string[]>([]);
  const [showPersonalized, setShowPersonalized] = useState(false);

  const calculateBmi = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height) / 100; // convert cm to m
    if (w > 0 && h > 0) {
      const calculatedBmi = w / (h * h);
      setBmi(calculatedBmi);
      setShowPersonalized(true);
    }
  };

  const getBmiCategory = (bmiValue: number) => {
    if (bmiValue < 18.5) return { category: "underweight", label: "Underweight", recommendation: "weight-gain" };
    if (bmiValue < 25) return { category: "normal", label: "Normal Weight", recommendation: "normal" };
    if (bmiValue < 30) return { category: "overweight", label: "Overweight", recommendation: "weight-loss" };
    return { category: "obese", label: "Obese", recommendation: "weight-loss" };
  };

  const toggleCondition = (condition: string) => {
    setSelectedConditions(prev =>
      prev.includes(condition)
        ? prev.filter(c => c !== condition)
        : [...prev, condition]
    );
  };

  const filterFoods = (foods: any[]) => {
    if (!showPersonalized) return foods;

    const bmiCategory = bmi ? getBmiCategory(bmi) : null;
    const conditionsLower = selectedConditions.map(c => c.toLowerCase().replace(/ /g, '-'));

    return foods.filter(food => {
      // Check if food should be avoided based on conditions
      const shouldAvoid = food.avoidIf.some((condition: string) => 
        conditionsLower.includes(condition)
      );
      if (shouldAvoid) return false;

      // Check if food is good for BMI category or conditions
      const isGoodForBmi = bmiCategory ? food.goodFor.includes(bmiCategory.recommendation) : true;
      const isGoodForConditions = conditionsLower.length === 0 || 
        food.goodFor.some((benefit: string) => conditionsLower.includes(benefit));

      return isGoodForBmi || isGoodForConditions;
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12 animate-fade-in">
          <Apple className="w-16 h-16 text-primary mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {t('nutrition.title')}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('nutrition.subtitle')}
          </p>
        </div>

        {/* Personalization Form */}
        <Card className="p-6 mb-8 max-w-4xl mx-auto bg-gradient-card">
          <div className="space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <Calculator className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-bold">Personalize Your Nutrition Plan</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="weight">Weight (kg)</Label>
                <Input
                  id="weight"
                  type="number"
                  placeholder="Enter your weight"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="height">Height (cm)</Label>
                <Input
                  id="height"
                  type="number"
                  placeholder="Enter your height"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                />
              </div>
            </div>

            {bmi && (
              <Card className="p-4 bg-primary/10 border-primary">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Your BMI</p>
                    <p className="text-3xl font-bold text-primary">{bmi.toFixed(1)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Category</p>
                    <p className="text-xl font-semibold">{getBmiCategory(bmi).label}</p>
                  </div>
                </div>
              </Card>
            )}

            <div>
              <Label className="mb-3 block">Health Conditions (Select all that apply)</Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {healthConditions.map((condition) => (
                  <div key={condition} className="flex items-center space-x-2">
                    <Checkbox
                      id={condition}
                      checked={selectedConditions.includes(condition)}
                      onCheckedChange={() => toggleCondition(condition)}
                    />
                    <label htmlFor={condition} className="text-sm cursor-pointer">
                      {condition}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <Button onClick={calculateBmi} size="lg" className="w-full">
              <Calculator className="w-5 h-5 mr-2" />
              Get Personalized Recommendations
            </Button>
          </div>
        </Card>

        {showPersonalized && (
          <Card className="p-4 mb-8 max-w-4xl mx-auto bg-accent/10 border-accent">
            <div className="flex gap-3">
              <AlertCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <p className="text-sm">
                <strong>Personalized View Active:</strong> Food recommendations are now filtered based on your BMI and health conditions. 
                {selectedConditions.length > 0 && ` Managing: ${selectedConditions.join(', ')}.`}
              </p>
            </div>
          </Card>
        )}

        <div className="max-w-5xl mx-auto">
          <Tabs defaultValue="breakfast" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-8">
              <TabsTrigger value="breakfast">{t('nutrition.breakfast')}</TabsTrigger>
              <TabsTrigger value="lunch">{t('nutrition.lunch')}</TabsTrigger>
              <TabsTrigger value="dinner">{t('nutrition.dinner')}</TabsTrigger>
              <TabsTrigger value="snacks">{t('nutrition.snacks')}</TabsTrigger>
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

                      <div className="space-y-3">
                        <div>
                          <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                            <Utensils className="w-4 h-4" />
                            {t('nutrition.ingredients')}
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {food.ingredients.map((ingredient, i) => (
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
                          <h4 className="text-sm font-semibold mb-2">{t('nutrition.benefits')}</h4>
                          <div className="flex flex-wrap gap-2">
                            {food.benefits.map((benefit, i) => (
                              <span 
                                key={i}
                                className="text-xs px-2 py-1 bg-primary/10 text-primary rounded"
                              >
                                {benefit}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default NutritionGuide;
