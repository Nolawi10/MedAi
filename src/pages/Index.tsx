import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { Bot, Brain, Sparkles, Shield, Globe, Zap } from "lucide-react";
import tenaLogo from "@/assets/tena-logo.png";

const Index = () => {
  const { t } = useLanguage();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <Features />
      
      {/* AI Features Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              AI-Powered Features
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Smart Health Assistant</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Powered by advanced AI to provide personalized health insights
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Card className="p-6 bg-card border-border hover:shadow-elevated transition-all hover:-translate-y-1">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <Brain className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Symptom Analysis</h3>
              <p className="text-muted-foreground">AI analyzes your symptoms to suggest possible conditions and remedies</p>
            </Card>
            
            <Card className="p-6 bg-card border-border hover:shadow-elevated transition-all hover:-translate-y-1">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                <Bot className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-2">Personalized Plans</h3>
              <p className="text-muted-foreground">Get customized nutrition and wellness plans based on your health profile</p>
            </Card>
            
            <Card className="p-6 bg-card border-border hover:shadow-elevated transition-all hover:-translate-y-1">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <Globe className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Multi-Language</h3>
              <p className="text-muted-foreground">Access health information in Amharic, Oromo, Tigrinya, and English</p>
            </Card>
            
            <Card className="p-6 bg-card border-border hover:shadow-elevated transition-all hover:-translate-y-1">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-2">Traditional Remedies</h3>
              <p className="text-muted-foreground">Curated database of Ethiopian traditional medicine and natural remedies</p>
            </Card>
            
            <Card className="p-6 bg-card border-border hover:shadow-elevated transition-all hover:-translate-y-1">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Instant Results</h3>
              <p className="text-muted-foreground">Get immediate health insights with our fast AI processing</p>
            </Card>
            
            <Card className="p-6 bg-card border-border hover:shadow-elevated transition-all hover:-translate-y-1">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-2">Smart Recommendations</h3>
              <p className="text-muted-foreground">AI learns from your health data to provide better suggestions over time</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="text-center p-6 bg-card rounded-xl border border-border">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-1">24/7</div>
              <div className="text-sm text-muted-foreground">{t('stats.availability')}</div>
            </div>
            <div className="text-center p-6 bg-card rounded-xl border border-border">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-1">100+</div>
              <div className="text-sm text-muted-foreground">{t('stats.remedies')}</div>
            </div>
            <div className="text-center p-6 bg-card rounded-xl border border-border">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-1">4</div>
              <div className="text-sm text-muted-foreground">{t('stats.languages')}</div>
            </div>
            <div className="text-center p-6 bg-card rounded-xl border border-border">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-1">AI</div>
              <div className="text-sm text-muted-foreground">{t('stats.powered')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">{t('howItWorks.title')}</h2>
            <p className="text-xl text-muted-foreground">{t('howItWorks.subtitle')}</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="p-8 bg-card border-border text-center hover:shadow-elevated transition-all">
              <div className="w-14 h-14 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold">1</span>
              </div>
              <h3 className="text-xl font-bold mb-3">{t('howItWorks.step1Title')}</h3>
              <p className="text-muted-foreground">{t('howItWorks.step1Desc')}</p>
            </Card>
            
            <Card className="p-8 bg-card border-border text-center hover:shadow-elevated transition-all">
              <div className="w-14 h-14 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold">2</span>
              </div>
              <h3 className="text-xl font-bold mb-3">{t('howItWorks.step2Title')}</h3>
              <p className="text-muted-foreground">{t('howItWorks.step2Desc')}</p>
            </Card>
            
            <Card className="p-8 bg-card border-border text-center hover:shadow-elevated transition-all">
              <div className="w-14 h-14 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold">3</span>
              </div>
              <h3 className="text-xl font-bold mb-3">{t('howItWorks.step3Title')}</h3>
              <p className="text-muted-foreground">{t('howItWorks.step3Desc')}</p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t('cta.title')}
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            {t('cta.subtitle')}
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-4 gap-8 mb-8">
              <div className="md:col-span-2">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg overflow-hidden bg-primary/10 p-1">
                    <img src={tenaLogo} alt="Med AI" className="w-full h-full object-contain" />
                  </div>
                  <span className="text-xl font-bold">Med AI</span>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {t('footer.tagline')}
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold mb-3 text-sm">{t('footer.quickLinks')}</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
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
                <h4 className="font-semibold mb-3 text-sm">{t('footer.contact')}</h4>
                <p className="text-muted-foreground text-sm">
                  {t('footer.contactText')}
                </p>
              </div>
            </div>
            
            <div className="pt-6 border-t border-border text-center text-sm text-muted-foreground">
              <p>© 2025 Med AI. {t('footer.copyright')}</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;