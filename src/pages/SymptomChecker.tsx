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
          { name: "Common Cold", probability: "High", icon: "🤧" },
          { name: "Seasonal Allergies", probability: "Medium", icon: "🌸" },
        ],
        recommendations: [
          "Rest and stay hydrated",
          "Consider traditional Ethiopian remedies like ginger tea",
          "Monitor symptoms for 2-3 days"
        ],
        traditionalRemedies: [
          "Eucalyptus steam inhalation",
          "Fenugreek tea with honey",
          "Garlic and ginger mixture"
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

              {/* Recommendations */}
              <Card className="p-6 bg-gradient-card">
                <h2 className="text-2xl font-bold mb-4">{t('symptom.recommendations')}</h2>
                <ul className="space-y-2">
                  {result.recommendations.map((rec: string, index: number) => (
                    <li key={index} className="flex gap-3">
                      <span className="text-primary">•</span>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              {/* Traditional Remedies */}
              <Card className="p-6 bg-gradient-card">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  {t('symptom.traditional')}
                  <span className="text-secondary">🌿</span>
                </h2>
                <div className="space-y-3">
                  {result.traditionalRemedies.map((remedy: string, index: number) => (
                    <div 
                      key={index}
                      className="p-4 bg-background rounded-lg border border-border"
                    >
                      {remedy}
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SymptomChecker;
