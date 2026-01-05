import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Card3D } from "./Card3D";
import { TrendingUp, TrendingDown, DollarSign, Activity, BarChart3, Wrench, Paintbrush } from "lucide-react";
import { Badge } from "./ui/badge";

export function MechanicStatisticsManager() {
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
      title: "Interventions réalisées",
      value: "2,847",
      change: "+12.3%",
      trend: "up",
      color: "from-blue-500 to-cyan-600",
      icon: Activity,
    },
    {
      title: "Véhicules traités",
      value: "1,234",
      change: "+8.7%",
      trend: "up",
      color: "from-purple-500 to-pink-600",
      icon: BarChart3,
    },
    {
      title: "Prix moyen/intervention",
      value: "438 €",
      change: "+5.2%",
      trend: "up",
      color: "from-orange-500 to-amber-600",
      icon: TrendingUp,
    },
  ];

  const topBodywork = [
    { vehicule: "ABC-123-FR", type: "Réparation aile avant", revenue: "850 €" },
    { vehicule: "XYZ-789-FR", type: "Débosselage + peinture", revenue: "620 €" },
    { vehicule: "DEF-456-FR", type: "Pare-chocs arrière", revenue: "380 €" },
  ];

  const topMechanic = [
    { vehicule: "GHI-321-FR", type: "Courroie distribution", revenue: "520 €" },
    { vehicule: "JKL-654-FR", type: "Changement embrayage", revenue: "890 €" },
    { vehicule: "MNO-987-FR", type: "Freins + disques", revenue: "420 €" },
  ];

  // Calcul des totaux
  const totalBodywork = "1 850 €";
  const totalMechanic = "1 830 €";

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
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow-3d">
                  <Paintbrush className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-xl">Carrosserie</h3>
              </div>
              <div className="space-y-3">
                {topBodywork.map((work, index) => (
                  <div
                    key={work.vehicule}
                    className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-medium">{work.vehicule}</p>
                        <p className="text-sm text-muted-foreground">{work.type}</p>
                      </div>
                    </div>
                    <p className="font-medium text-green-600">{work.revenue}</p>
                  </div>
                ))}
                <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-5 w-5 text-white">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium">Total</p>
                    </div>
                  </div>
                  <p className="font-medium text-green-600">{totalBodywork}</p>
                </div>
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
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg shadow-3d">
                  <Wrench className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-xl">Mécanique</h3>
              </div>
              <div className="space-y-3">
                {topMechanic.map((work, index) => (
                  <div
                    key={work.vehicule}
                    className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-medium">{work.vehicule}</p>
                        <p className="text-sm text-muted-foreground">{work.type}</p>
                      </div>
                    </div>
                    <p className="font-medium text-green-600">{work.revenue}</p>
                  </div>
                ))}
                <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-5 w-5 text-white">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium">Total</p>
                    </div>
                  </div>
                  <p className="font-medium text-green-600">{totalMechanic}</p>
                </div>
              </div>
            </Card>
          </Card3D>
        </motion.div>
      </div>
    </div>
  );
}