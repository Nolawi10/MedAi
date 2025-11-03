import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import Navigation from "@/components/Navigation";
import { useLanguage } from "@/contexts/LanguageContext";
import { Brain, Loader2, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const symptomCategories = [
  {
    category: "Respiratory",
    symptoms: ["Cough", "Shortness of breath", "Chest pain", "Sore throat", "Runny nose"]
  },
  {
    category: "Digestive",
    symptoms: ["Nausea", "Vomiting", "Diarrhea", "Stomach pain", "Loss of appetite"]
  },
  {
    category: "General",
    symptoms: ["Fever", "Fatigue", "Headache", "Dizziness", "Body aches"]
  },
  {
    category: "Skin",
    symptoms: ["Rash", "Itching", "Swelling", "Redness", "Dry skin"]
  }
];

const SymptomChecker = () => {
  const [symptoms, setSymptoms] = useState("");
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const { toast } = useToast();
  const { t } = useLanguage();

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms(prev =>
      prev.includes(symptom)
        ? prev.filter(s => s !== symptom)
        : [...prev, symptom]
    );
  };

  const analyzeSymptoms = async () => {
    if (!symptoms.trim() && selectedSymptoms.length === 0) {
      toast({
        title: t('symptom.error'),
        description: t('symptom.errorDesc'),
        variant: "destructive"
      });
      return;
    }

    setIsAnalyzing(true);
    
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
        ]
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
              <div>
                <label className="block text-sm font-medium mb-2">
                  {t('symptom.label')}
                </label>
                <Textarea
                  placeholder={t('symptom.placeholder')}
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  rows={4}
                  className="resize-none"
                />
              </div>

              {/* Multiple Choice Symptoms */}
              <div>
                <label className="block text-sm font-medium mb-4">
                  {t('symptom.commonSymptoms')}
                </label>
                <div className="space-y-4">
                  {symptomCategories.map((category) => (
                    <div key={category.category} className="space-y-2">
                      <h4 className="text-sm font-semibold text-muted-foreground">
                        {category.category}
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {category.symptoms.map((symptom) => (
                          <div key={symptom} className="flex items-center space-x-2">
                            <Checkbox
                              id={symptom}
                              checked={selectedSymptoms.includes(symptom)}
                              onCheckedChange={() => toggleSymptom(symptom)}
                            />
                            <label
                              htmlFor={symptom}
                              className="text-sm cursor-pointer"
                            >
                              {symptom}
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
                <h2 className="text-2xl font-bold mb-4">{t('symptom.conditions')}</h2>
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
                <h2 className="text-2xl font-bold mb-4">{t('symptom.recommendations')}</h2>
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
                  Recommended Foods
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
                  Foods to Avoid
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
                  {t('symptom.traditional')}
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
                  Lifestyle Tips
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

              {/* When to Seek Medical Help */}
              <Card className="p-6 bg-destructive/10 border-destructive/30">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-destructive">
                  When to Seek Medical Help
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
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SymptomChecker;
