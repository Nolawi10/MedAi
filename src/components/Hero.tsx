import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-medicine.jpg";
import { Stethoscope, Brain, Languages } from "lucide-react";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Ethiopian traditional medicine" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/70" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10">
        <div className="max-w-3xl animate-fade-in">
          <div className="flex items-center gap-2 mb-6">
            <div className="h-1 w-12 bg-gradient-hero rounded-full" />
            <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              AI-Powered Ethiopian Health Platform
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            MedAI<span className="text-primary">እርሻ</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
            Bridging ancient Ethiopian healing wisdom with modern AI technology. 
            Get personalized health guidance in your language, powered by traditional medicine knowledge.
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <Button 
              variant="hero" 
              size="lg"
              onClick={() => navigate('/symptom-checker')}
              className="text-lg"
            >
              <Brain className="w-5 h-5" />
              Check Symptoms
            </Button>
            <Button 
              variant="secondary" 
              size="lg"
              onClick={() => navigate('/remedies')}
              className="text-lg"
            >
              <Stethoscope className="w-5 h-5" />
              Explore Remedies
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-6 max-w-2xl">
            <div className="text-center p-4 bg-card/50 backdrop-blur rounded-lg border border-border/50">
              <Languages className="w-6 h-6 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">3+</div>
              <div className="text-sm text-muted-foreground">Languages</div>
            </div>
            <div className="text-center p-4 bg-card/50 backdrop-blur rounded-lg border border-border/50">
              <Stethoscope className="w-6 h-6 text-secondary mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">100+</div>
              <div className="text-sm text-muted-foreground">Remedies</div>
            </div>
            <div className="text-center p-4 bg-card/50 backdrop-blur rounded-lg border border-border/50">
              <Brain className="w-6 h-6 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">AI</div>
              <div className="text-sm text-muted-foreground">Powered</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
