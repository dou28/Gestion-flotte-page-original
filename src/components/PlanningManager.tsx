import { useState } from "react";
import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Card3D } from "./Card3D";
import { Calendar, Clock, MapPin, User, Plus } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { toast } from "sonner@2.0.3";

export function PlanningManager() {
  const [selectedDate, setSelectedDate] = useState(new Date());

  const appointments = [
    {
      id: 1,
      time: "08:00",
      duration: "2h",
      driver: "Jean Dupont",
      vehicle: "ABC-123-FR",
      location: "Paris - Aéroport CDG",
      status: "confirmed",
    },
    {
      id: 2,
      time: "10:30",
      duration: "1h30",
      driver: "Marie Martin",
      vehicle: "XYZ-789-FR",
      location: "Lyon - Gare Part-Dieu",
      status: "pending",
    },
    {
      id: 3,
      time: "14:00",
      duration: "3h",
      driver: "Pierre Durand",
      vehicle: "DEF-456-FR",
      location: "Marseille - Vieux Port",
      status: "confirmed",
    },
    {
      id: 4,
      time: "16:00",
      duration: "1h",
      driver: "Jean Dupont",
      vehicle: "ABC-123-FR",
      location: "Paris - Tour Eiffel",
      status: "pending",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-500/10 text-green-600 border-green-500/20";
      case "pending":
        return "bg-orange-500/10 text-orange-600 border-orange-500/20";
      case "cancelled":
        return "bg-red-500/10 text-red-600 border-red-500/20";
      default:
        return "";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "confirmed":
        return "Confirmé";
      case "pending":
        return "En attente";
      case "cancelled":
        return "Annulé";
      default:
        return status;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl tracking-tight">Planning</h2>
          <p className="text-muted-foreground">Gérez vos réservations et plannings</p>
        </div>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            className="shadow-3d-strong hover:glow-effect-strong"
            onClick={() => toast.success("Nouvelle réservation")}
          >
            <Plus className="mr-2 h-4 w-4" />
            Nouvelle réservation
          </Button>
        </motion.div>
      </div>

      {/* Calendrier simplifié */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card3D>
          <Card className="p-6 shadow-3d-strong border-2 glass-morphism">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl">
                {selectedDate.toLocaleDateString("fr-FR", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </h3>
              <Badge className="bg-blue-500/10 text-blue-600 border-blue-500/20">
                {appointments.length} réservations
              </Badge>
            </div>

            <div className="space-y-3">
              {appointments.map((appointment, index) => (
                <motion.div
                  key={appointment.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-4 hover:shadow-3d-strong transition-all group">
                    <div className="flex items-start gap-4">
                      <div className="flex flex-col items-center">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600">
                          <Clock className="h-5 w-5 text-white" />
                        </div>
                        <p className="text-sm font-medium mt-2">{appointment.time}</p>
                        <p className="text-xs text-muted-foreground">{appointment.duration}</p>
                      </div>

                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <MapPin className="h-4 w-4 text-muted-foreground" />
                              <p className="font-medium">{appointment.location}</p>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <User className="h-3 w-3" />
                                {appointment.driver}
                              </div>
                              <div className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {appointment.vehicle}
                              </div>
                            </div>
                          </div>
                          <Badge className={getStatusColor(appointment.status)}>
                            {getStatusLabel(appointment.status)}
                          </Badge>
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
