import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import aiHealthImage from "@/assets/ai-health.jpg";

const Index = () => {
  const { t } = useLanguage();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <Features />
      
      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <div className="text-center p-6 bg-card rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">24/7</div>
              <div className="text-sm md:text-base text-muted-foreground">{t('stats.availability')}</div>
            </div>
            <div className="text-center p-6 bg-card rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">100+</div>
              <div className="text-sm md:text-base text-muted-foreground">{t('stats.remedies')}</div>
            </div>
            <div className="text-center p-6 bg-card rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">3+</div>
              <div className="text-sm md:text-base text-muted-foreground">{t('stats.languages')}</div>
            </div>
            <div className="text-center p-6 bg-card rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">AI</div>
              <div className="text-sm md:text-base text-muted-foreground">{t('stats.powered')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="animate-fade-in">
              <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
                {t('mission.tag')}
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                {t('mission.title')}
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                {t('mission.p1')}
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t('mission.p2')}
              </p>
            </div>
            
            <div className="rounded-2xl overflow-hidden shadow-elevated hover:shadow-2xl transition-shadow">
              <img 
                src={aiHealthImage} 
                alt="AI health technology" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">{t('howItWorks.title')}</h2>
            <p className="text-xl text-muted-foreground">{t('howItWorks.subtitle')}</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="p-8 bg-gradient-card text-center hover:shadow-elevated transition-all hover:-translate-y-2">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl font-bold text-primary">1</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">{t('howItWorks.step1Title')}</h3>
              <p className="text-muted-foreground leading-relaxed">{t('howItWorks.step1Desc')}</p>
            </Card>
            
            <Card className="p-8 bg-gradient-card text-center hover:shadow-elevated transition-all hover:-translate-y-2">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl font-bold text-primary">2</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">{t('howItWorks.step2Title')}</h3>
              <p className="text-muted-foreground leading-relaxed">{t('howItWorks.step2Desc')}</p>
            </Card>
            
            <Card className="p-8 bg-gradient-card text-center hover:shadow-elevated transition-all hover:-translate-y-2">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl font-bold text-primary">3</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">{t('howItWorks.step3Title')}</h3>
              <p className="text-muted-foreground leading-relaxed">{t('howItWorks.step3Desc')}</p>
            </Card>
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
      <footer className="py-16 border-t border-border bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-4 gap-8 mb-12">
              <div className="md:col-span-2">
                <h3 className="text-2xl font-bold mb-4">HealthHub</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {t('footer.tagline')}
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">{t('footer.quickLinks')}</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li><button onClick={() => navigate('/')} className="hover:text-primary transition-colors">{t('nav.home')}</button></li>
                  <li><button onClick={() => navigate('/about')} className="hover:text-primary transition-colors">{t('nav.about')}</button></li>
                  {isAuthenticated && (
                    <>
                      <li><button onClick={() => navigate('/symptom-checker')} className="hover:text-primary transition-colors">{t('nav.symptomChecker')}</button></li>
                      <li><button onClick={() => navigate('/remedies')} className="hover:text-primary transition-colors">{t('nav.remedies')}</button></li>
                    </>
                  )}
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">{t('footer.contact')}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {t('footer.contactText')}
                </p>
              </div>
            </div>
            
            <div className="pt-8 border-t border-border text-center text-muted-foreground">
              <p>© 2025 HealthHub. {t('footer.copyright')}</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
