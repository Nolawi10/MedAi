import { Card } from "@/components/ui/card";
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

const features = [
  {
    icon: Brain,
    title: "AI Symptom Checker",
    description: "Describe symptoms in your language and get AI-powered health insights instantly.",
    color: "text-primary"
  },
  {
    icon: Leaf,
    title: "Traditional Remedies",
    description: "Access Ethiopian indigenous plant-based treatments with detailed preparation methods.",
    color: "text-secondary"
  },
  {
    icon: Stethoscope,
    title: "Telemedicine",
    description: "Connect with doctors and herbal specialists for professional consultation.",
    color: "text-accent"
  },
  {
    icon: MessageCircle,
    title: "Multilingual Chatbot",
    description: "Chat in Amharic, Tigrigna, or Afan Oromo with our AI health assistant.",
    color: "text-primary"
  },
  {
    icon: Apple,
    title: "Ethiopian Nutrition",
    description: "Get diet plans based on traditional Ethiopian foods and local ingredients.",
    color: "text-secondary"
  },
  {
    icon: MapPin,
    title: "Health Centers",
    description: "Find nearby clinics and traditional healers with GPS integration.",
    color: "text-accent"
  },
  {
    icon: Pill,
    title: "Digital Prescriptions",
    description: "Manage your treatments with reminders and digital prescription tracking.",
    color: "text-primary"
  },
  {
    icon: Mic,
    title: "Voice Interaction",
    description: "Speak naturally in your language instead of typing for easier access.",
    color: "text-secondary"
  }
];

const Features = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Comprehensive Health Platform
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need for holistic healthcare, combining AI technology with Ethiopian traditional wisdom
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
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
