import { Card } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import { useLanguage } from "@/contexts/LanguageContext";
import { BookOpen, Clock } from "lucide-react";

const articles = [
  {
    title: "Understanding Traditional Ethiopian Medicine",
    excerpt: "Explore the rich history of Ethiopian healing practices dating back thousands of years.",
    readTime: "5 min",
    category: "History",
    emoji: "📚"
  },
  {
    title: "The Power of Eucalyptus in Respiratory Health",
    excerpt: "Learn how Ethiopian communities have used eucalyptus for generations to treat respiratory conditions.",
    readTime: "4 min",
    category: "Remedies",
    emoji: "🌿"
  },
  {
    title: "Ethiopian Coffee Ceremony and Health Benefits",
    excerpt: "Discover the spiritual and health aspects of Ethiopia's famous coffee tradition.",
    readTime: "6 min",
    category: "Culture",
    emoji: "☕"
  },
  {
    title: "Fasting and Health in Ethiopian Tradition",
    excerpt: "Understanding the health benefits of traditional Ethiopian Orthodox fasting practices.",
    readTime: "7 min",
    category: "Nutrition",
    emoji: "🙏"
  },
  {
    title: "Moringa: Ethiopia's Superfood",
    excerpt: "The nutritional powerhouse that grows in Ethiopian highlands and its incredible benefits.",
    readTime: "5 min",
    category: "Nutrition",
    emoji: "🌱"
  },
  {
    title: "Traditional Bone Setting Practices",
    excerpt: "Ancient Ethiopian methods of treating fractures and joint problems.",
    readTime: "8 min",
    category: "Practices",
    emoji: "🦴"
  },
  {
    title: "Herbal Remedies for Children",
    excerpt: "Safe and effective traditional remedies for common childhood ailments.",
    readTime: "6 min",
    category: "Family Health",
    emoji: "👶"
  },
  {
    title: "The Role of Honey in Ethiopian Medicine",
    excerpt: "From wound healing to immunity - the medicinal uses of Ethiopian honey.",
    readTime: "5 min",
    category: "Remedies",
    emoji: "🍯"
  },
  {
    title: "Mental Health in Traditional Ethiopian Practice",
    excerpt: "How Ethiopian culture addresses mental wellness through community and spirituality.",
    readTime: "9 min",
    category: "Mental Health",
    emoji: "🧠"
  }
];

const HealthEducation = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12 animate-fade-in">
          <BookOpen className="w-16 h-16 text-primary mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {t('education.title')}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('education.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {articles.map((article, index) => (
            <Card 
              key={index}
              className="p-6 bg-gradient-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
              <div className="flex items-start gap-3 mb-4">
                <span className="text-4xl">{article.emoji}</span>
                <div className="flex-1">
                  <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full mb-2">
                    {article.category}
                  </span>
                  <h3 className="text-lg font-semibold mb-2">{article.title}</h3>
                </div>
              </div>

              <p className="text-sm text-muted-foreground mb-4">
                {article.excerpt}
              </p>

              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>{article.readTime} read</span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HealthEducation;
