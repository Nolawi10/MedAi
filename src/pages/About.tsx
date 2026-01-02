import { Card } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import { useLanguage } from "@/contexts/LanguageContext";
import { Users, Heart, Code, Lightbulb, Sparkles, Brain, Database, Cpu, Leaf, FlaskConical, BarChart3 } from "lucide-react";
import medAiLogo from "@/assets/med-ai-logo.png";

const teamMembers = [
  {
    name: "Nolawi Hailu",
    role: "Lead Developer, AI/ML Engineer & UI/UX Designer",
    contributions: [
      "AI & Machine Learning model development",
      "Data research and algorithm design",
      "Frontend architecture and UI/UX design",
      "Traditional medicine data curation",
      "Multilingual support implementation"
    ],
    motto: "Innovation begins where tradition meets technology.",
    color: "from-primary/20 to-accent/20"
  },
  {
    name: "Zakir Nuredin",
    role: "Backend Developer",
    contributions: [
      "Database architecture and optimization",
      "Server-side API development",
      "Backend infrastructure setup"
    ],
    motto: "Code is like humor. When you have to explain it, it's bad.",
    color: "from-accent/20 to-primary/20"
  }
];

const technologies = [
  {
    icon: Brain,
    title: "Machine Learning",
    description: "Advanced ML algorithms trained on medical datasets for accurate symptom analysis and health predictions"
  },
  {
    icon: FlaskConical,
    title: "AI-Powered Diagnosis",
    description: "Neural network models that analyze symptom patterns and provide personalized health recommendations"
  },
  {
    icon: BarChart3,
    title: "Data Analytics",
    description: "Comprehensive data research combining clinical studies with traditional Ethiopian medicine knowledge"
  },
  {
    icon: Database,
    title: "Traditional Medicine Database",
    description: "Curated database of 100+ Ethiopian traditional remedies backed by scientific research"
  },
  {
    icon: Cpu,
    title: "Smart Algorithms",
    description: "Pattern recognition algorithms matching symptoms with conditions using decision trees and clustering"
  },
  {
    icon: Leaf,
    title: "Ethiopian Remedies Integration",
    description: "Indigenous plant-based treatments validated through generations of traditional healing practices"
  }
];

const About = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-24">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            About Us
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {t('about.title')}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('about.subtitle')}
          </p>
        </div>

        {/* Mission Statement */}
        <Card className="p-8 mb-16 max-w-4xl mx-auto bg-card border-border text-center">
          <Heart className="w-12 h-12 text-primary mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-4">{t('about.mission')}</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {t('about.missionText')}
          </p>
        </Card>

        {/* Technology Section */}
        <div className="max-w-5xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-center mb-4 flex items-center justify-center gap-3">
            <Cpu className="w-8 h-8 text-primary" />
            How It's Built
          </h2>
          <p className="text-center text-muted-foreground mb-8 max-w-3xl mx-auto">
            Med AI is built with cutting-edge Machine Learning algorithms, extensive data research, and smart diagnostic systems 
            combined with centuries-old Ethiopian traditional medicine knowledge.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technologies.map((tech, index) => (
              <Card 
                key={index} 
                className="p-6 bg-card border-border hover:shadow-elevated transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <tech.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-2">{tech.title}</h3>
                    <p className="text-muted-foreground text-sm">{tech.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Team Members */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8 flex items-center justify-center gap-3">
            <Code className="w-8 h-8 text-primary" />
            {t('about.team')}
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {teamMembers.map((member, index) => (
              <Card 
                key={index} 
                className="p-8 bg-card border-border hover:shadow-elevated transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Photo Circle */}
                <div className="flex justify-center mb-6">
                  <div className={`w-28 h-28 rounded-2xl bg-gradient-to-br ${member.color} flex items-center justify-center border border-border shadow-soft`}>
                    <span className="text-3xl font-bold text-foreground">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                </div>

                {/* Name and Role */}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2">{member.name}</h3>
                  <p className="text-primary font-medium">{member.role}</p>
                </div>

                {/* Contributions */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-primary" />
                    {t('about.contributions')}
                  </h4>
                  <ul className="space-y-2">
                    {member.contributions.map((contribution, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex gap-2">
                        <span className="text-primary">•</span>
                        <span>{contribution}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Motto */}
                <div className="pt-4 border-t border-border">
                  <p className="text-sm italic text-muted-foreground text-center">
                    "{member.motto}"
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Project Info */}
        <Card className="p-8 mt-16 max-w-4xl mx-auto bg-card border-border text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-2xl overflow-hidden bg-primary/10 p-2">
              <img src={medAiLogo} alt="Med AI" className="w-full h-full object-contain" />
            </div>
          </div>
          <h2 className="text-2xl font-bold mb-4">{t('about.projectInfo')}</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Med AI is a comprehensive AI-powered health platform that combines advanced Machine Learning algorithms, 
            neural network diagnosis systems, and extensive data research with centuries-old Ethiopian traditional medicine knowledge. 
            Our platform uses pattern recognition, decision tree algorithms, and clustering techniques to analyze symptoms 
            and provide personalized health guidance alongside scientifically-validated indigenous remedies. 
            Built with modern technology stack including React, TypeScript, and Python-based ML models.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <div className="flex items-center gap-2 px-4 py-2 bg-muted rounded-full">
              <Brain className="w-4 h-4 text-primary" />
              <span>Machine Learning</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-muted rounded-full">
              <FlaskConical className="w-4 h-4 text-primary" />
              <span>AI Diagnosis</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-muted rounded-full">
              <BarChart3 className="w-4 h-4 text-primary" />
              <span>Data Analytics</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-muted rounded-full">
              <Code className="w-4 h-4 text-primary" />
              <span>React & TypeScript</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-muted rounded-full">
              <Leaf className="w-4 h-4 text-primary" />
              <span>Traditional Remedies</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-muted rounded-full">
              <Heart className="w-4 h-4 text-primary" />
              <span>Made in Ethiopia</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default About;