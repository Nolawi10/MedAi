import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Navigation from "@/components/Navigation";
import { useLanguage } from "@/contexts/LanguageContext";
import { Apple, Utensils } from "lucide-react";

const nutritionData = {
  breakfast: [
    {
      name: "Genfo (Porridge)",
      amharic: "ገንፎ",
      benefits: ["High energy", "Easy digestion", "Rich in minerals"],
      ingredients: ["Barley flour", "Water", "Butter", "Berbere"],
      emoji: "🥣"
    },
    {
      name: "Kinche",
      amharic: "ቅንጬ",
      benefits: ["Protein rich", "Long-lasting energy", "Heart healthy"],
      ingredients: ["Cracked wheat", "Butter", "Salt"],
      emoji: "🌾"
    },
    {
      name: "Fir-fir with Injera",
      amharic: "ፍርፍር",
      benefits: ["Probiotic", "Filling", "Traditional"],
      ingredients: ["Injera", "Berbere", "Oil", "Onions"],
      emoji: "🫓"
    }
  ],
  lunch: [
    {
      name: "Misir Wot (Lentil Stew)",
      amharic: "ምስር ወጥ",
      benefits: ["High protein", "Iron rich", "Low fat"],
      ingredients: ["Red lentils", "Berbere", "Onions", "Garlic"],
      emoji: "🍲"
    },
    {
      name: "Gomen (Collard Greens)",
      amharic: "ጎመን",
      benefits: ["Vitamin K", "Antioxidants", "Fiber"],
      ingredients: ["Collard greens", "Garlic", "Ginger", "Oil"],
      emoji: "🥬"
    },
    {
      name: "Shiro Wot",
      amharic: "ሽሮ ወጥ",
      benefits: ["Protein", "Quick energy", "Digestive health"],
      ingredients: ["Chickpea powder", "Berbere", "Tomatoes"],
      emoji: "🫘"
    }
  ],
  dinner: [
    {
      name: "Kitfo",
      amharic: "ክትፎ",
      benefits: ["High protein", "Iron", "B vitamins"],
      ingredients: ["Minced beef", "Mitmita", "Butter", "Cardamom"],
      emoji: "🥩"
    },
    {
      name: "Tibs",
      amharic: "ጥብስ",
      benefits: ["Protein", "Energy", "Satisfying"],
      ingredients: ["Meat cubes", "Peppers", "Onions", "Spices"],
      emoji: "🍖"
    },
    {
      name: "Ful (Fava Beans)",
      amharic: "ፉል",
      benefits: ["Protein", "Fiber", "Low calorie"],
      ingredients: ["Fava beans", "Tomatoes", "Onions", "Cumin"],
      emoji: "🫘"
    }
  ],
  snacks: [
    {
      name: "Kolo (Roasted Barley)",
      amharic: "ቆሎ",
      benefits: ["Fiber", "Energy", "Portable"],
      ingredients: ["Barley", "Chickpeas", "Peanuts"],
      emoji: "🥜"
    },
    {
      name: "Fresh Avocado Juice",
      amharic: "የአቮካዶ ጭማቂ",
      benefits: ["Healthy fats", "Vitamins", "Hydration"],
      ingredients: ["Avocado", "Sugar", "Water"],
      emoji: "🥑"
    },
    {
      name: "Ambasha (Bread)",
      amharic: "አምባሻ",
      benefits: ["Energy", "Carbs", "Traditional"],
      ingredients: ["Wheat flour", "Cardamom", "Yeast"],
      emoji: "🍞"
    }
  ]
};

const NutritionGuide = () => {
  const { t } = useLanguage();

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
                  {foods.map((food, index) => (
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
