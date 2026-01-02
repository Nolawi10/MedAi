import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import {
  Stethoscope,
  Leaf,
  BookOpen,
  Phone,
  Building2,
  Apple,
  Activity,
  ChevronRight,
  Sparkles,
  Heart,
  Calendar,
  TrendingUp,
  Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";
import medAiLogo from "@/assets/med-ai-logo.png";

interface QuickAction {
  icon: React.ReactNode;
  label: string;
  sublabel: string;
  path: string;
  color: string;
  bgColor: string;
}

const MobileHealthDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const quickActions: QuickAction[] = [
    {
      icon: <Stethoscope className="w-6 h-6" />,
      label: "Symptom Check",
      sublabel: "AI Analysis",
      path: "/symptom-checker",
      color: "text-blue-600",
      bgColor: "bg-blue-500/10",
    },
    {
      icon: <Building2 className="w-6 h-6" />,
      label: "Hospitals",
      sublabel: "Book Appointment",
      path: "/hospitals",
      color: "text-purple-600",
      bgColor: "bg-purple-500/10",
    },
    {
      icon: <Leaf className="w-6 h-6" />,
      label: "Remedies",
      sublabel: "Natural Healing",
      path: "/remedies",
      color: "text-green-600",
      bgColor: "bg-green-500/10",
    },
    {
      icon: <Phone className="w-6 h-6" />,
      label: "Emergency",
      sublabel: "Quick Help",
      path: "/emergency",
      color: "text-red-600",
      bgColor: "bg-red-500/10",
    },
  ];

  const healthCards = [
    {
      icon: <Activity className="w-5 h-5" />,
      title: "Health Score",
      value: "Good",
      trend: "+5%",
      color: "text-green-500",
      bgGradient: "from-green-500/20 to-green-500/5",
    },
    {
      icon: <Heart className="w-5 h-5" />,
      title: "Heart Rate",
      value: "72 bpm",
      trend: "Normal",
      color: "text-red-500",
      bgGradient: "from-red-500/20 to-red-500/5",
    },
    {
      icon: <Calendar className="w-5 h-5" />,
      title: "Last Check",
      value: "2 days",
      trend: "ago",
      color: "text-blue-500",
      bgGradient: "from-blue-500/20 to-blue-500/5",
    },
  ];

  return (
    <div className="space-y-6 px-4 pb-24">
      {/* Welcome Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-muted-foreground text-sm">Welcome back,</p>
          <h1 className="text-2xl font-bold">{user?.name || "User"}</h1>
        </div>
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 p-0.5">
          <img
            src={medAiLogo}
            alt="Profile"
            className="w-full h-full rounded-full object-cover"
          />
        </div>
      </div>

      {/* Health Overview Cards */}
      <div className="grid grid-cols-3 gap-3">
        {healthCards.map((card, index) => (
          <Card
            key={index}
            className={cn(
              "p-3 bg-gradient-to-br border-0",
              card.bgGradient
            )}
          >
            <div className={cn("mb-2", card.color)}>{card.icon}</div>
            <p className="text-lg font-bold">{card.value}</p>
            <p className="text-xs text-muted-foreground">{card.title}</p>
            <p className={cn("text-xs font-medium mt-1", card.color)}>{card.trend}</p>
          </Card>
        ))}
      </div>

      {/* AI Health Assistant Banner */}
      <Card className="p-4 bg-gradient-to-r from-primary to-accent text-primary-foreground overflow-hidden relative">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5" />
            <span className="font-semibold">AI Health Assistant</span>
          </div>
          <p className="text-sm opacity-90 mb-3">
            Get personalized health insights and recommendations
          </p>
          <Button
            variant="secondary"
            size="sm"
            className="rounded-full"
            onClick={() => navigate("/symptom-checker")}
          >
            Start Analysis
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
        <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute right-4 top-4 w-16 h-16 bg-white/10 rounded-full blur-xl" />
      </Card>

      {/* Quick Actions Grid */}
      <div>
        <h2 className="font-semibold mb-3 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-primary" />
          Quick Actions
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {quickActions.map((action, index) => (
            <Card
              key={index}
              className="p-4 hover:shadow-elevated transition-all cursor-pointer group border-border/50"
              onClick={() => navigate(action.path)}
            >
              <div className={cn("p-3 rounded-xl mb-3 w-fit", action.bgColor)}>
                <span className={action.color}>{action.icon}</span>
              </div>
              <h3 className="font-medium group-hover:text-primary transition-colors">
                {action.label}
              </h3>
              <p className="text-xs text-muted-foreground">{action.sublabel}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* More Services */}
      <div>
        <h2 className="font-semibold mb-3">More Services</h2>
        <div className="space-y-2">
          {[
            { icon: <BookOpen className="w-5 h-5" />, label: "Health Education", path: "/education" },
            { icon: <Apple className="w-5 h-5" />, label: "Nutrition Guide", path: "/nutrition" },
          ].map((item, index) => (
            <Card
              key={index}
              className="p-4 flex items-center gap-4 hover:shadow-md transition-all cursor-pointer group"
              onClick={() => navigate(item.path)}
            >
              <div className="p-2 bg-muted rounded-xl text-primary">
                {item.icon}
              </div>
              <span className="font-medium flex-1 group-hover:text-primary transition-colors">
                {item.label}
              </span>
              <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Activity (Demo) */}
      <Card className="p-4">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <Clock className="w-4 h-4 text-primary" />
          Recent Activity
        </h3>
        <div className="space-y-3">
          {[
            { action: "Symptom check completed", time: "2 hours ago", icon: <Stethoscope className="w-4 h-4" /> },
            { action: "Viewed natural remedies", time: "Yesterday", icon: <Leaf className="w-4 h-4" /> },
            { action: "Read health article", time: "2 days ago", icon: <BookOpen className="w-4 h-4" /> },
          ].map((activity, index) => (
            <div key={index} className="flex items-center gap-3 text-sm">
              <div className="p-2 bg-muted rounded-lg text-muted-foreground">
                {activity.icon}
              </div>
              <div className="flex-1">
                <p className="font-medium">{activity.action}</p>
                <p className="text-xs text-muted-foreground">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-muted-foreground text-center mt-4">
          Demo data • Enable Cloud to track your activity
        </p>
      </Card>
    </div>
  );
};

export default MobileHealthDashboard;