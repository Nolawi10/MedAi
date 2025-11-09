import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import heroImage from "@/assets/green-leaves-bg.jpg";
import { Stethoscope, Brain, Languages, ArrowRight } from "lucide-react";

const Hero = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { isAuthenticated } = useAuth();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-24">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Green plant leaves background" 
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
              {t('hero.subtitle')}
            </span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight tracking-tight">
            Tena <span className="text-primary">Care</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
            {t('hero.description')}
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            {isAuthenticated ? (
              <>
                <Button 
                  variant="hero" 
                  size="lg"
                  onClick={() => navigate('/symptom-checker')}
                  className="text-lg"
                >
                  <Brain className="w-5 h-5" />
                  {t('hero.checkSymptoms')}
                </Button>
                <Button 
                  variant="secondary" 
                  size="lg"
                  onClick={() => navigate('/remedies')}
                  className="text-lg"
                >
                  <Stethoscope className="w-5 h-5" />
                  {t('hero.exploreRemedies')}
                </Button>
              </>
            ) : (
              <Button 
                variant="hero" 
                size="lg"
                onClick={() => navigate('/login')}
                className="text-lg px-8"
              >
                {t('nav.getStarted')}
                <ArrowRight className="w-5 h-5" />
              </Button>
            )}
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-6 max-w-2xl">
            <div className="text-center p-4 bg-card/50 backdrop-blur rounded-lg border border-border/50">
              <Languages className="w-6 h-6 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">3+</div>
              <div className="text-sm text-muted-foreground">{t('hero.languages')}</div>
            </div>
            <div className="text-center p-4 bg-card/50 backdrop-blur rounded-lg border border-border/50">
              <Stethoscope className="w-6 h-6 text-secondary mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">100+</div>
              <div className="text-sm text-muted-foreground">{t('hero.remedies')}</div>
            </div>
            <div className="text-center p-4 bg-card/50 backdrop-blur rounded-lg border border-border/50">
              <Brain className="w-6 h-6 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">AI</div>
              <div className="text-sm text-muted-foreground">{t('hero.powered')}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
