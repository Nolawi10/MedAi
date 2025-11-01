import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import aiHealthImage from "@/assets/ai-health.jpg";

const Index = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <Features />
      
      {/* Mission Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="animate-fade-in">
              <h2 className="text-4xl font-bold mb-6">
                {t('mission.title')}
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                {t('mission.p1')}
              </p>
              <p className="text-lg text-muted-foreground">
                {t('mission.p2')}
              </p>
            </div>
            
            <div className="rounded-2xl overflow-hidden shadow-elevated">
              <img 
                src={aiHealthImage} 
                alt="AI health technology" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            {t('cta.title')}
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            {t('cta.subtitle')}
          </p>
          <div className="text-sm text-white/70">
            {t('cta.comingSoon')}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p className="mb-2">
            MedAIእርሻ - {t('footer.tagline')}
          </p>
          <p className="text-sm">
            © 2025 MedAIእርሻ. {t('footer.copyright')}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
