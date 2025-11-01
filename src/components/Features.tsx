import { Card } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  Brain, 
  Leaf, 
  Stethoscope, 
  MessageCircle, 
  Apple, 
  MapPin,
  Pill,
  Mic
} from "lucide-react";

const Features = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: Brain,
      titleKey: 'features.aiChecker.title',
      descKey: 'features.aiChecker.desc',
      color: "text-primary"
    },
    {
      icon: Leaf,
      titleKey: 'features.remedies.title',
      descKey: 'features.remedies.desc',
      color: "text-secondary"
    },
    {
      icon: Stethoscope,
      titleKey: 'features.telemedicine.title',
      descKey: 'features.telemedicine.desc',
      color: "text-accent"
    },
    {
      icon: MessageCircle,
      titleKey: 'features.chatbot.title',
      descKey: 'features.chatbot.desc',
      color: "text-primary"
    },
    {
      icon: Apple,
      titleKey: 'features.nutrition.title',
      descKey: 'features.nutrition.desc',
      color: "text-secondary"
    },
    {
      icon: MapPin,
      titleKey: 'features.centers.title',
      descKey: 'features.centers.desc',
      color: "text-accent"
    },
    {
      icon: Pill,
      titleKey: 'features.prescriptions.title',
      descKey: 'features.prescriptions.desc',
      color: "text-primary"
    },
    {
      icon: Mic,
      titleKey: 'features.voice.title',
      descKey: 'features.voice.desc',
      color: "text-secondary"
    }
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            {t('features.title')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('features.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="p-6 bg-gradient-card border-border/50 hover:shadow-elevated transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <feature.icon className={`w-10 h-10 ${feature.color} mb-4`} />
              <h3 className="text-lg font-semibold mb-2">{t(feature.titleKey)}</h3>
              <p className="text-sm text-muted-foreground">{t(feature.descKey)}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
