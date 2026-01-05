import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Card } from "./ui/card";
import { Card3D } from "./Card3D";
import { Badge } from "./ui/badge";
import { AlertCircle, Users, Wifi, WifiOff, Clock } from "lucide-react";

interface OnlineUser {
  id: string;
  name: string;
  email: string;
  role: "admin" | "manager" | "user";
  isOnline: boolean;
  lastSeen: string;
  currentPage?: string;
}

interface OnlineUsersProps {
  userRole?: "admin" | "manager" | "user";
  compact?: boolean;
}

const users: OnlineUser[] = [
  {
    id: "1",
    name: "Duncan Cordier",
    email: "duncan.cordier1@gmail.com",
    role: "admin",
    isOnline: true,
    lastSeen: "En ligne",
    currentPage: "Dashboard",
  },
  {
    id: "2",
    name: "Sophie Martin",
    email: "sophie.martin@example.com",
    role: "manager",
    isOnline: true,
    lastSeen: "En ligne",
    currentPage: "Véhicules",
  },
  {
    id: "3",
    name: "Thomas Dubois",
    email: "thomas.dubois@example.com",
    role: "user",
    isOnline: false,
    lastSeen: "Il y a 5 min",
  },
  {
    id: "4",
    name: "Marie Lefebvre",
    email: "marie.lefebvre@example.com",
    role: "user",
    isOnline: true,
    lastSeen: "En ligne",
    currentPage: "Documents",
  },
  {
    id: "5",
    name: "Jean Dupont",
    email: "jean.dupont@example.com",
    role: "user",
    isOnline: false,
    lastSeen: "Il y a 2 heures",
  },
  {
    id: "6",
    name: "Claire Rousseau",
    email: "claire.rousseau@example.com",
    role: "manager",
    isOnline: false,
    lastSeen: "Hier à 18:30",
  },
  {
    id: "7",
    name: "Pierre Moreau",
    email: "pierre.moreau@example.com",
    role: "user",
    isOnline: true,
    lastSeen: "En ligne",
    currentPage: "Chauffeurs",
  },
];

const roleColors = {
  admin: "bg-purple-500/10 text-purple-600 border-purple-500/20",
  manager: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  user: "bg-gray-500/10 text-gray-600 border-gray-500/20",
};

const roleLabels = {
  admin: "Admin",
  manager: "Manager",
  user: "Utilisateur",
};

export function OnlineUsers({ userRole = "user", compact = false }: OnlineUsersProps) {
  const [currentTime, setCurrentTime] = useState(new Date());

  // Mettre à jour l'heure toutes les secondes
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Seuls les admins peuvent voir ce composant
  if (userRole !== "admin") {
    return null;
  }

  const onlineUsers = users.filter((u) => u.isOnline);
  const offlineUsers = users.filter((u) => !u.isOnline);

  if (compact) {
    // Version compacte pour afficher dans le dashboard
    return (
      <Card3D>
        <Card className="p-4 shadow-3d-strong border-2 glass-morphism">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-3d-strong">
              <Users className="h-5 w-5 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg">Utilisateurs</h3>
              <p className="text-sm text-muted-foreground">
                {onlineUsers.length} en ligne • {offlineUsers.length} hors ligne
              </p>
            </div>
          </div>

          <div className="space-y-2 max-h-[300px] overflow-y-auto">
            {onlineUsers.map((user) => (
              <div
                key={user.id}
                className="flex items-center gap-2 p-2 rounded-lg hover:bg-accent/50 transition-colors"
              >
                <div className="relative">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-xs shadow-3d-strong">
                    {user.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()}
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-background rounded-full"></div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm truncate">{user.name}</p>
                  <p className="text-xs text-muted-foreground truncate">
                    {user.currentPage || "En ligne"}
                  </p>
                </div>
              </div>
            ))}
            {offlineUsers.slice(0, 3).map((user) => (
              <div
                key={user.id}
                className="flex items-center gap-2 p-2 rounded-lg hover:bg-accent/50 transition-colors opacity-60"
              >
                <div className="relative">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-500 to-gray-600 flex items-center justify-center text-white text-xs shadow-3d-strong">
                    {user.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()}
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-gray-400 border-2 border-background rounded-full"></div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm truncate">{user.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{user.lastSeen}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </Card3D>
    );
  }

  // Version complète
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl tracking-tight">Utilisateurs connectés</h2>
        <p className="text-muted-foreground">
          Vue en temps réel de tous les utilisateurs
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card3D>
          <Card className="p-4 shadow-3d-strong border-2 glass-morphism">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-3d-strong">
                <Wifi className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">En ligne</p>
                <p className="text-2xl">{onlineUsers.length}</p>
              </div>
            </div>
          </Card>
        </Card3D>

        <Card3D>
          <Card className="p-4 shadow-3d-strong border-2 glass-morphism">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-br from-gray-500 to-gray-600 rounded-xl shadow-3d-strong">
                <WifiOff className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Hors ligne</p>
                <p className="text-2xl">{offlineUsers.length}</p>
              </div>
            </div>
          </Card>
        </Card3D>

        <Card3D>
          <Card className="p-4 shadow-3d-strong border-2 glass-morphism">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-3d-strong">
                <Users className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total</p>
                <p className="text-2xl">{users.length}</p>
              </div>
            </div>
          </Card>
        </Card3D>
      </div>

      {/* Admin Only Badge */}
      <Card className="p-4 bg-purple-500/10 border-purple-500/20">
        <div className="flex items-center gap-3">
          <AlertCircle className="h-5 w-5 text-purple-600 flex-shrink-0" />
          <div>
            <p className="font-medium text-purple-600">Réservé aux administrateurs</p>
            <p className="text-sm text-purple-600/80">
              Cette vue est uniquement accessible aux administrateurs pour surveiller
              l'activité des utilisateurs en temps réel.
            </p>
          </div>
        </div>
      </Card>

      {/* Online Users */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <h3 className="text-xl">Utilisateurs en ligne</h3>
          <Badge className="bg-green-500/10 text-green-600 border-green-500/20 border">
            {onlineUsers.length}
          </Badge>
        </div>

        <AnimatePresence>
          {onlineUsers.map((user, index) => (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card3D>
                <Card className="p-4 shadow-3d-strong border-2 glass-morphism border-green-500/20">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="relative">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white shadow-3d-strong">
                          {user.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .toUpperCase()}
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-background rounded-full animate-pulse"></div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-medium">{user.name}</p>
                          <Badge className={`${roleColors[user.role]} border text-xs`}>
                            {roleLabels[user.role]}
                          </Badge>
                          <Badge className="bg-green-500/10 text-green-600 border-green-500/20 border text-xs">
                            <Wifi className="h-3 w-3 mr-1" />
                            {user.lastSeen}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                        {user.currentPage && (
                          <p className="text-sm text-blue-600 mt-1">
                            📍 {user.currentPage}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              </Card3D>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Offline Users */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <h3 className="text-xl">Utilisateurs hors ligne</h3>
          <Badge className="bg-gray-500/10 text-gray-600 border-gray-500/20 border">
            {offlineUsers.length}
          </Badge>
        </div>

        <AnimatePresence>
          {offlineUsers.map((user, index) => (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card3D>
                <Card className="p-4 shadow-3d-strong border-2 glass-morphism opacity-60">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="relative">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-500 to-gray-600 flex items-center justify-center text-white shadow-3d-strong">
                          {user.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .toUpperCase()}
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-gray-400 border-2 border-background rounded-full"></div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-medium">{user.name}</p>
                          <Badge className={`${roleColors[user.role]} border text-xs`}>
                            {roleLabels[user.role]}
                          </Badge>
                          <Badge className="bg-gray-500/10 text-gray-600 border-gray-500/20 border text-xs">
                            <Clock className="h-3 w-3 mr-1" />
                            {user.lastSeen}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </Card3D>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Last Update */}
      <Card className="p-3 bg-blue-500/10 border-blue-500/20">
        <p className="text-sm text-blue-600 text-center">
          ⏱️ Dernière mise à jour : {currentTime.toLocaleTimeString("fr-FR")} • Actualisation
          automatique toutes les secondes
        </p>
      </Card>
    </div>
  );
}
