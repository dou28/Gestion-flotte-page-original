import { Bell, Car, Users, AlertTriangle, Calendar, Gauge, Stethoscope, Shield, GraduationCap, CreditCard, Wrench } from "lucide-react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { motion } from "motion/react";

interface Vehicle {
  id: string;
  immatriculation: string;
  kmActuel: number;
  controle_technique: string;
  prochaine_vidange_km: number;
  isTaxi: boolean;
  date_vp?: string;
}

interface Driver {
  id: string;
  nom: string;
  prenom: string;
  visite_medicale: string;
  visite_sistel: string;
  isTaxi: boolean;
  fco_date?: string;
  carte_pro_validite?: string;
  carte_pro_numero?: string;
}

interface Notification {
  id: string;
  type: "vehicle" | "driver";
  priority: "high" | "medium" | "low";
  title: string;
  message: string;
  date: string;
  icon: any;
  relatedId: string;
}

export function getVehicleNotifications(vehicles: Vehicle[]): Notification[] {
  const notifications: Notification[] = [];
  const today = new Date();
  const thirtyDaysFromNow = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);

  vehicles.forEach((vehicle) => {
    // Contrôle technique - 30 jours avant
    if (vehicle.controle_technique) {
      const ctDate = new Date(vehicle.controle_technique);
      if (ctDate <= thirtyDaysFromNow && ctDate >= today) {
        const daysLeft = Math.ceil((ctDate.getTime() - today.getTime()) / (1000 * 3600 * 24));
        notifications.push({
          id: `ct-${vehicle.id}`,
          type: "vehicle",
          priority: daysLeft <= 7 ? "high" : "medium",
          title: `Contrôle technique - ${vehicle.immatriculation}`,
          message: `Le contrôle technique expire dans ${daysLeft} jour${daysLeft > 1 ? 's' : ''} (${ctDate.toLocaleDateString("fr-FR")})`,
          date: vehicle.controle_technique,
          icon: Wrench,
          relatedId: vehicle.id,
        });
      }
    }

    // Prochaine vidange - 5000 km avant
    if (vehicle.prochaine_vidange_km && vehicle.kmActuel) {
      const kmRestants = vehicle.prochaine_vidange_km - vehicle.kmActuel;
      if (kmRestants <= 5000 && kmRestants > 0) {
        notifications.push({
          id: `vidange-${vehicle.id}`,
          type: "vehicle",
          priority: kmRestants <= 1000 ? "high" : kmRestants <= 2500 ? "medium" : "low",
          title: `Vidange à prévoir - ${vehicle.immatriculation}`,
          message: `Plus que ${kmRestants.toLocaleString()} km avant la prochaine vidange (${vehicle.prochaine_vidange_km.toLocaleString()} km)`,
          date: "",
          icon: Gauge,
          relatedId: vehicle.id,
        });
      }
    }

    // Visite périodique taxi - 30 jours avant
    if (vehicle.isTaxi && vehicle.date_vp) {
      const vpDate = new Date(vehicle.date_vp);
      if (vpDate <= thirtyDaysFromNow && vpDate >= today) {
        const daysLeft = Math.ceil((vpDate.getTime() - today.getTime()) / (1000 * 3600 * 24));
        notifications.push({
          id: `vp-${vehicle.id}`,
          type: "vehicle",
          priority: daysLeft <= 7 ? "high" : "medium",
          title: `Visite périodique taxi - ${vehicle.immatriculation}`,
          message: `La visite périodique expire dans ${daysLeft} jour${daysLeft > 1 ? 's' : ''} (${vpDate.toLocaleDateString("fr-FR")})`,
          date: vehicle.date_vp,
          icon: Car,
          relatedId: vehicle.id,
        });
      }
    }
  });

  return notifications;
}

export function getDriverNotifications(drivers: Driver[]): Notification[] {
  const notifications: Notification[] = [];
  const today = new Date();
  const thirtyDaysFromNow = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);

  drivers.forEach((driver) => {
    const fullName = `${driver.prenom} ${driver.nom}`;

    // Visite médicale - 30 jours avant
    if (driver.visite_medicale) {
      const vmDate = new Date(driver.visite_medicale);
      if (vmDate <= thirtyDaysFromNow && vmDate >= today) {
        const daysLeft = Math.ceil((vmDate.getTime() - today.getTime()) / (1000 * 3600 * 24));
        notifications.push({
          id: `vm-${driver.id}`,
          type: "driver",
          priority: daysLeft <= 7 ? "high" : "medium",
          title: `Visite médicale - ${fullName}`,
          message: `La visite médicale expire dans ${daysLeft} jour${daysLeft > 1 ? 's' : ''} (${vmDate.toLocaleDateString("fr-FR")})`,
          date: driver.visite_medicale,
          icon: Stethoscope,
          relatedId: driver.id,
        });
      }
    }

    // Visite SISTEL - 30 jours avant
    if (driver.visite_sistel) {
      const sistelDate = new Date(driver.visite_sistel);
      if (sistelDate <= thirtyDaysFromNow && sistelDate >= today) {
        const daysLeft = Math.ceil((sistelDate.getTime() - today.getTime()) / (1000 * 3600 * 24));
        notifications.push({
          id: `sistel-${driver.id}`,
          type: "driver",
          priority: daysLeft <= 7 ? "high" : "medium",
          title: `Visite SISTEL - ${fullName}`,
          message: `La visite SISTEL expire dans ${daysLeft} jour${daysLeft > 1 ? 's' : ''} (${sistelDate.toLocaleDateString("fr-FR")})`,
          date: driver.visite_sistel,
          icon: Shield,
          relatedId: driver.id,
        });
      }
    }

    // Pour les chauffeurs de taxi
    if (driver.isTaxi) {
      // FCO - 30 jours avant
      if (driver.fco_date) {
        const fcoDate = new Date(driver.fco_date);
        if (fcoDate <= thirtyDaysFromNow && fcoDate >= today) {
          const daysLeft = Math.ceil((fcoDate.getTime() - today.getTime()) / (1000 * 3600 * 24));
          notifications.push({
            id: `fco-${driver.id}`,
            type: "driver",
            priority: daysLeft <= 7 ? "high" : "medium",
            title: `FCO - ${fullName}`,
            message: `La Formation Continue Obligatoire expire dans ${daysLeft} jour${daysLeft > 1 ? 's' : ''} (${fcoDate.toLocaleDateString("fr-FR")})`,
            date: driver.fco_date,
            icon: GraduationCap,
            relatedId: driver.id,
          });
        }
      }

      // Carte professionnelle - 30 jours avant
      if (driver.carte_pro_validite) {
        const carteDate = new Date(driver.carte_pro_validite);
        if (carteDate <= thirtyDaysFromNow && carteDate >= today) {
          const daysLeft = Math.ceil((carteDate.getTime() - today.getTime()) / (1000 * 3600 * 24));
          notifications.push({
            id: `carte-${driver.id}`,
            type: "driver",
            priority: daysLeft <= 7 ? "high" : "medium",
            title: `Carte pro - ${fullName}`,
            message: `La carte professionnelle ${driver.carte_pro_numero || ''} expire dans ${daysLeft} jour${daysLeft > 1 ? 's' : ''} (${carteDate.toLocaleDateString("fr-FR")})`,
            date: driver.carte_pro_validite,
            icon: CreditCard,
            relatedId: driver.id,
          });
        }
      }
    }
  });

  return notifications;
}

interface NotificationsPanelProps {
  vehicles: Vehicle[];
  drivers: Driver[];
}

export function NotificationsPanel({ vehicles, drivers }: NotificationsPanelProps) {
  const vehicleNotifications = getVehicleNotifications(vehicles);
  const driverNotifications = getDriverNotifications(drivers);
  const allNotifications = [...vehicleNotifications, ...driverNotifications].sort((a, b) => {
    const priorityOrder = { high: 0, medium: 1, low: 2 };
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });

  const highPriorityCount = allNotifications.filter((n) => n.priority === "high").length;

  if (allNotifications.length === 0) {
    return null;
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-500/10 text-red-600 border-red-500/20";
      case "medium":
        return "bg-orange-500/10 text-orange-600 border-orange-500/20";
      case "low":
        return "bg-yellow-500/10 text-yellow-600 border-yellow-500/20";
      default:
        return "";
    }
  };

  const getPriorityLabel = (priority: string) => {
    switch (priority) {
      case "high":
        return "Urgent";
      case "medium":
        return "Important";
      case "low":
        return "À prévoir";
      default:
        return "";
    }
  };

  return (
    <Card className="p-6 shadow-3d-strong glass-morphism border-2">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Bell className="h-5 w-5" />
          <h3 className="font-medium">Notifications</h3>
          {highPriorityCount > 0 && (
            <Badge className="bg-red-500 text-white">
              {highPriorityCount} urgent{highPriorityCount > 1 ? 's' : ''}
            </Badge>
          )}
        </div>
        <Badge variant="outline">{allNotifications.length}</Badge>
      </div>

      <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
        {allNotifications.map((notification, index) => {
          const Icon = notification.icon;
          return (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className={`p-4 hover:bg-accent transition-all cursor-pointer ${getPriorityColor(notification.priority)}`}>
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg flex-shrink-0 ${
                    notification.priority === "high" ? "bg-red-500/20" :
                    notification.priority === "medium" ? "bg-orange-500/20" :
                    "bg-yellow-500/20"
                  }`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h4 className="font-medium text-sm">{notification.title}</h4>
                      <Badge variant="outline" className={`${getPriorityColor(notification.priority)} text-xs flex-shrink-0`}>
                        {getPriorityLabel(notification.priority)}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{notification.message}</p>
                    <div className="flex items-center gap-2 mt-2">
                      {notification.type === "vehicle" ? (
                        <Badge variant="secondary" className="text-xs">
                          <Car className="h-3 w-3 mr-1" />
                          Véhicule
                        </Badge>
                      ) : (
                        <Badge variant="secondary" className="text-xs">
                          <Users className="h-3 w-3 mr-1" />
                          Chauffeur
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </Card>
  );
}
