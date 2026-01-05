import { useState } from "react";
import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Card3D } from "./Card3D";
import { Wrench, AlertTriangle, CheckCircle, Calendar, Plus } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { toast } from "sonner@2.0.3";

export function MaintenanceManager() {
  const maintenances = [
    {
      id: 1,
      vehicle: "ABC-123-FR",
      type: "Révision complète",
      date: "2026-01-15",
      status: "scheduled",
      priority: "high",
      description: "Révision annuelle + vidange",
    },
    {
      id: 2,
      vehicle: "XYZ-789-FR",
      type: "Changement pneus",
      date: "2026-01-08",
      status: "urgent",
      priority: "urgent",
      description: "Usure importante des pneus avant",
    },
    {
      id: 3,
      vehicle: "DEF-456-FR",
      type: "Contrôle technique",
      date: "2026-02-01",
      status: "scheduled",
      priority: "medium",
      description: "Contrôle technique obligatoire",
    },
    {
      id: 4,
      vehicle: "GHI-789-FR",
      type: "Réparation freins",
      date: "2026-01-05",
      status: "in_progress",
      priority: "high",
      description: "Remplacement plaquettes et disques",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "urgent":
        return "bg-red-500/10 text-red-600 border-red-500/20";
      case "in_progress":
        return "bg-blue-500/10 text-blue-600 border-blue-500/20";
      case "scheduled":
        return "bg-orange-500/10 text-orange-600 border-orange-500/20";
      case "completed":
        return "bg-green-500/10 text-green-600 border-green-500/20";
      default:
        return "";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "urgent":
        return "Urgent";
      case "in_progress":
        return "En cours";
      case "scheduled":
        return "Planifié";
      case "completed":
        return "Terminé";
      default:
        return status;
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case "urgent":
        return <AlertTriangle className="h-5 w-5 text-red-600" />;
      case "high":
        return <AlertTriangle className="h-5 w-5 text-orange-600" />;
      case "medium":
        return <Wrench className="h-5 w-5 text-blue-600" />;
      case "low":
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      default:
        return <Wrench className="h-5 w-5" />;
    }
  };

  const stats = [
    { label: "En attente", value: "5", color: "from-orange-500 to-orange-600" },
    { label: "En cours", value: "3", color: "from-blue-500 to-blue-600" },
    { label: "Urgent", value: "2", color: "from-red-500 to-red-600" },
    { label: "Terminées (mois)", value: "12", color: "from-green-500 to-green-600" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl tracking-tight">Maintenance</h2>
          <p className="text-muted-foreground">Gérez les maintenances de votre flotte</p>
        </div>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            className="shadow-3d-strong hover:glow-effect-strong"
            onClick={() => toast.success("Planifier une maintenance")}
          >
            <Plus className="mr-2 h-4 w-4" />
            Planifier
          </Button>
        </motion.div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card3D>
              <Card className="p-6 shadow-3d-strong border-2 hover:glow-effect-strong transition-all glass-morphism">
                <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
                <p className="text-3xl tracking-tight">{stat.value}</p>
              </Card>
            </Card3D>
          </motion.div>
        ))}
      </div>

      {/* Liste des maintenances */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card3D>
          <Card className="p-6 shadow-3d-strong border-2 glass-morphism">
            <h3 className="text-xl mb-4">Maintenances planifiées</h3>
            <div className="space-y-3">
              {maintenances.map((maintenance, index) => (
                <motion.div
                  key={maintenance.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <Card className="p-4 hover:shadow-3d-strong transition-all">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600">
                        {getPriorityIcon(maintenance.priority)}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="font-medium">{maintenance.type}</h4>
                            <p className="text-sm text-muted-foreground mt-1">
                              {maintenance.description}
                            </p>
                          </div>
                          <Badge className={getStatusColor(maintenance.status)}>
                            {getStatusLabel(maintenance.status)}
                          </Badge>
                        </div>

                        <div className="flex items-center gap-4 text-sm text-muted-foreground mt-3">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(maintenance.date).toLocaleDateString("fr-FR")}
                          </div>
                          <div className="flex items-center gap-1">
                            <Wrench className="h-3 w-3" />
                            {maintenance.vehicle}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </Card>
        </Card3D>
      </motion.div>
    </div>
  );
}
