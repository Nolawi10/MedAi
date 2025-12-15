import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { Stethoscope, Brain, Languages, ArrowRight, Sparkles, Bot } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { isAuthenticated } = useAuth();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Medical background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/85" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            {t('hero.subtitle')}
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-tight">
            Med <span className="text-primary">AI</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto">
            {t('hero.description')}
          </p>

          <div className="flex flex-wrap gap-4 mb-12 justify-center">
            {isAuthenticated ? (
              <>
                <Button 
                  size="lg"
                  onClick={() => navigate('/symptom-checker')}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  <Brain className="w-5 h-5 mr-2" />
                  {t('hero.checkSymptoms')}
                </Button>
                <Button 
                  variant="outline"
                  size="lg"
                  onClick={() => navigate('/remedies')}
                >
                  <Stethoscope className="w-5 h-5 mr-2" />
                  {t('hero.exploreRemedies')}
                </Button>
              </>
            ) : (
              <Button 
                size="lg"
                onClick={() => navigate('/login')}
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8"
              >
                {t('nav.getStarted')}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            )}
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
            <div className="text-center p-4 bg-card rounded-xl border border-border">
              <Languages className="w-5 h-5 text-primary mx-auto mb-2" />
              <div className="text-xl font-bold">2</div>
              <div className="text-xs text-muted-foreground">{t('hero.languages')}</div>
            </div>
            <div className="text-center p-4 bg-card rounded-xl border border-border">
              <Stethoscope className="w-5 h-5 text-accent mx-auto mb-2" />
              <div className="text-xl font-bold">100+</div>
              <div className="text-xs text-muted-foreground">{t('hero.remedies')}</div>
            </div>
            <div className="text-center p-4 bg-card rounded-xl border border-border">
              <Bot className="w-5 h-5 text-primary mx-auto mb-2" />
              <div className="text-xl font-bold">AI</div>
              <div className="text-xs text-muted-foreground">{t('hero.powered')}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
