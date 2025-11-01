import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import { Card } from "@/components/ui/card";
import aiHealthImage from "@/assets/ai-health.jpg";

const Index = () => {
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
                Preserving Wisdom,<br />Empowering Health
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                MedAIእርሻ bridges the gap between ancient Ethiopian healing knowledge 
                and cutting-edge artificial intelligence technology. We're committed to 
                making healthcare accessible to everyone, in their own language, while 
                honoring traditional medical practices that have served communities for generations.
              </p>
              <p className="text-lg text-muted-foreground">
                Our platform combines AI diagnosis, traditional remedies, telehealth services, 
                and cultural sensitivity to provide holistic healthcare solutions tailored 
                for Ethiopian communities.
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
            Ready to Experience the Future of Healthcare?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands who are already benefiting from AI-powered health guidance 
            combined with traditional Ethiopian medicine
          </p>
          <div className="text-sm text-white/70">
            Coming soon to mobile and web platforms
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p className="mb-2">
            MedAIእርሻ - Bridging Traditional Wisdom with Modern Technology
          </p>
          <p className="text-sm">
            © 2025 MedAIእርሻ. Empowering Ethiopian healthcare through AI and tradition.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
