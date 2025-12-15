import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { Stethoscope, Brain, Languages, ArrowRight, Sparkles, Bot } from "lucide-react";
import tenaLogo from "@/assets/tena-logo.png";

const Hero = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { isAuthenticated } = useAuth();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Text Content */}
          <div className="animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              {t('hero.subtitle')}
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-tight">
              Med <span className="text-primary">AI</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-xl">
              {t('hero.description')}
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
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
            <div className="grid grid-cols-3 gap-4 max-w-md">
              <div className="text-center p-4 bg-card rounded-xl border border-border">
                <Languages className="w-5 h-5 text-primary mx-auto mb-2" />
                <div className="text-xl font-bold">3+</div>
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

          {/* Right - Logo/Visual */}
          <div className="hidden lg:flex justify-center items-center">
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur-3xl scale-110" />
              
              {/* Logo Container */}
              <div className="relative w-80 h-80 bg-card rounded-3xl border border-border shadow-elevated flex items-center justify-center">
                <img 
                  src={tenaLogo} 
                  alt="Med AI" 
                  className="w-48 h-48 object-contain"
                />
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 p-3 bg-primary text-primary-foreground rounded-xl shadow-lg animate-pulse">
                <Bot className="w-6 h-6" />
              </div>
              <div className="absolute -bottom-4 -left-4 p-3 bg-accent text-accent-foreground rounded-xl shadow-lg animate-pulse" style={{ animationDelay: '0.5s' }}>
                <Brain className="w-6 h-6" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;