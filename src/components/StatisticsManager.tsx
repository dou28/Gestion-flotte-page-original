import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Card3D } from "./Card3D";
import { TrendingUp, TrendingDown, DollarSign, Activity, BarChart3 } from "lucide-react";
import { Badge } from "./ui/badge";

export function StatisticsManager() {
  const stats = [
    {
      title: "Chiffre d'affaires",
      value: "124 580 €",
      change: "+18.5%",
      trend: "up",
      color: "from-green-500 to-emerald-600",
      icon: DollarSign,
    },
    {
      title: "Courses réalisées",
      value: "2,847",
      change: "+12.3%",
      trend: "up",
      color: "from-blue-500 to-cyan-600",
      icon: Activity,
    },
    {
      title: "Km parcourus",
      value: "45,320 km",
      change: "+8.7%",
      trend: "up",
      color: "from-purple-500 to-pink-600",
      icon: BarChart3,
    },
    {
      title: "Coût moyen/course",
      value: "43.80 €",
      change: "-2.1%",
      trend: "down",
      color: "from-orange-500 to-red-600",
      icon: TrendingDown,
    },
  ];

  const topVehicles = [
    { immat: "ABC-123-FR", courses: 342, revenue: "14,980 €" },
    { immat: "XYZ-789-FR", courses: 298, revenue: "13,050 €" },
    { immat: "DEF-456-FR", courses: 276, revenue: "12,100 €" },
  ];

  const topDrivers = [
    { name: "Jean Dupont", courses: 156, revenue: "6,840 €" },
    { name: "Marie Martin", courses: 142, revenue: "6,230 €" },
    { name: "Pierre Durand", courses: 138, revenue: "6,050 €" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl tracking-tight">Statistiques</h2>
          <p className="text-muted-foreground">Analyse de vos performances</p>
        </div>
      </div>

      {/* Stats principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card3D>
              <Card className="p-6 shadow-3d-strong border-2 hover:glow-effect-strong transition-all glass-morphism">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="text-3xl tracking-tight">{stat.value}</p>
                    <Badge
                      className={`${
                        stat.trend === "up"
                          ? "bg-green-500/10 text-green-600 border-green-500/20"
                          : "bg-red-500/10 text-red-600 border-red-500/20"
                      }`}
                    >
                      {stat.trend === "up" ? (
                        <TrendingUp className="h-3 w-3 mr-1" />
                      ) : (
                        <TrendingDown className="h-3 w-3 mr-1" />
                      )}
                      {stat.change}
                    </Badge>
                  </div>
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color}`}>
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
              </Card>
            </Card3D>
          </motion.div>
        ))}
      </div>

      {/* Top performers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card3D>
            <Card className="p-6 shadow-3d-strong border-2 glass-morphism">
              <h3 className="text-xl mb-4">Top véhicules</h3>
              <div className="space-y-3">
                {topVehicles.map((vehicle, index) => (
                  <div
                    key={vehicle.immat}
                    className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-medium">{vehicle.immat}</p>
                        <p className="text-sm text-muted-foreground">{vehicle.courses} courses</p>
                      </div>
                    </div>
                    <p className="font-medium text-green-600">{vehicle.revenue}</p>
                  </div>
                ))}
              </div>
            </Card>
          </Card3D>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card3D>
            <Card className="p-6 shadow-3d-strong border-2 glass-morphism">
              <h3 className="text-xl mb-4">Top chauffeurs</h3>
              <div className="space-y-3">
                {topDrivers.map((driver, index) => (
                  <div
                    key={driver.name}
                    className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-medium">{driver.name}</p>
                        <p className="text-sm text-muted-foreground">{driver.courses} courses</p>
                      </div>
                    </div>
                    <p className="font-medium text-green-600">{driver.revenue}</p>
                  </div>
                ))}
              </div>
            </Card>
          </Card3D>
        </motion.div>
      </div>
    </div>
  );
}
