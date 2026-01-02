import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Activity,
  Calendar,
  TrendingUp,
  Heart,
  Thermometer,
  Clock,
  ChevronRight,
  Plus,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";

interface HealthRecord {
  id: number;
  date: string;
  symptoms: string[];
  condition: string;
  status: "improving" | "stable" | "attention";
}

const mockHistory: HealthRecord[] = [
  {
    id: 1,
    date: "Dec 28",
    symptoms: ["Headache", "Fatigue"],
    condition: "Common Cold",
    status: "improving",
  },
  {
    id: 2,
    date: "Dec 20",
    symptoms: ["Fever", "Cough"],
    condition: "Flu",
    status: "stable",
  },
  {
    id: 3,
    date: "Dec 15",
    symptoms: ["Stomach pain"],
    condition: "Indigestion",
    status: "improving",
  },
];

const SymptomHistoryCard = () => {
  const navigate = useNavigate();

  const getStatusColor = (status: string) => {
    switch (status) {
      case "improving":
        return "text-green-500 bg-green-500/10";
      case "stable":
        return "text-blue-500 bg-blue-500/10";
      case "attention":
        return "text-orange-500 bg-orange-500/10";
      default:
        return "text-muted-foreground bg-muted";
    }
  };

  return (
    <div className="space-y-4">
      {/* Quick Health Stats */}
      <div className="grid grid-cols-2 gap-3">
        <Card className="p-4 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/20 rounded-xl">
              <Activity className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-primary">Good</p>
              <p className="text-xs text-muted-foreground">Health Status</p>
            </div>
          </div>
        </Card>
        
        <Card className="p-4 bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-accent/20 rounded-xl">
              <TrendingUp className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-2xl font-bold text-accent">3</p>
              <p className="text-xs text-muted-foreground">Checks This Month</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Vital Signs (Demo) */}
      <Card className="p-4">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <Heart className="w-4 h-4 text-primary" />
          Vital Signs
        </h3>
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center p-3 bg-muted/50 rounded-xl">
            <Thermometer className="w-5 h-5 mx-auto text-orange-500 mb-1" />
            <p className="text-lg font-bold">36.5°C</p>
            <p className="text-xs text-muted-foreground">Temperature</p>
          </div>
          <div className="text-center p-3 bg-muted/50 rounded-xl">
            <Heart className="w-5 h-5 mx-auto text-red-500 mb-1" />
            <p className="text-lg font-bold">72 bpm</p>
            <p className="text-xs text-muted-foreground">Heart Rate</p>
          </div>
          <div className="text-center p-3 bg-muted/50 rounded-xl">
            <Activity className="w-5 h-5 mx-auto text-primary mb-1" />
            <p className="text-lg font-bold">120/80</p>
            <p className="text-xs text-muted-foreground">Blood Pressure</p>
          </div>
        </div>
        <p className="text-xs text-muted-foreground text-center mt-3">
          Demo data • Connect health devices to sync real data
        </p>
      </Card>

      {/* Symptom History */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary" />
            Recent Health Checks
          </h3>
          <Button
            variant="ghost"
            size="sm"
            className="text-xs gap-1"
            onClick={() => navigate("/symptom-checker")}
          >
            <Plus className="w-3 h-3" />
            New Check
          </Button>
        </div>
        
        <div className="space-y-2">
          {mockHistory.map((record) => (
            <div
              key={record.id}
              className="flex items-center gap-3 p-3 bg-muted/30 rounded-xl hover:bg-muted/50 transition-colors cursor-pointer group"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-medium text-sm truncate">{record.condition}</p>
                  <span className={cn("text-xs px-2 py-0.5 rounded-full capitalize", getStatusColor(record.status))}>
                    {record.status}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground truncate">
                  {record.symptoms.join(", ")}
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Clock className="w-3 h-3" />
                {record.date}
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
            </div>
          ))}
        </div>

        <p className="text-xs text-muted-foreground text-center mt-3">
          Demo data • Enable Cloud to save your health history
        </p>
      </Card>
    </div>
  );
};

export default SymptomHistoryCard;