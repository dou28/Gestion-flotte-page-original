import { motion } from "motion/react";
import { LucideIcon } from "lucide-react";
import { Card } from "./ui/card";
import { Card3D } from "./Card3D";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: number;
  color: string;
  delay?: number;
}

export function StatsCard({ title, value, icon: Icon, trend, color, delay = 0 }: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
    >
      <Card3D>
        <Card className="p-6 shadow-3d border-2 hover:glow-effect transition-all duration-300 bg-card/50 backdrop-blur-sm">
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">{title}</p>
              <p className="text-3xl tracking-tight">{value}</p>
              {trend !== undefined && (
                <p className={`text-sm ${trend >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}% ce mois
                </p>
              )}
            </div>
            <div 
              className={`p-3 rounded-xl ${color} shadow-lg`}
              style={{ transform: 'translateZ(20px)' }}
            >
              <Icon className="h-6 w-6 text-white" />
            </div>
          </div>
        </Card>
      </Card3D>
    </motion.div>
  );
}
