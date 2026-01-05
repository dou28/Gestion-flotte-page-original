import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { 
  Settings, 
  Bell, 
  Lock, 
  Mail, 
  Globe, 
  Palette, 
  Database,
  Shield,
  Save
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { useState } from "react";

export function SettingsManager() {
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
  });

  const [security, setSecurity] = useState({
    twoFactor: false,
    sessionTimeout: "30",
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
            Paramètres
          </h2>
          <p className="text-muted-foreground mt-1">
            Configurez les préférences de votre application
          </p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Notifications */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="p-6 shadow-3d-strong">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-3d-strong">
                <Bell className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold">Notifications</h3>
                <p className="text-sm text-muted-foreground">
                  Gérez vos préférences de notifications
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Notifications par email</p>
                  <p className="text-sm text-muted-foreground">
                    Recevoir les alertes par email
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={notifications.email}
                  onChange={(e) =>
                    setNotifications({ ...notifications, email: e.target.checked })
                  }
                  className="h-5 w-5"
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Notifications push</p>
                  <p className="text-sm text-muted-foreground">
                    Recevoir les alertes en temps réel
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={notifications.push}
                  onChange={(e) =>
                    setNotifications({ ...notifications, push: e.target.checked })
                  }
                  className="h-5 w-5"
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Notifications SMS</p>
                  <p className="text-sm text-muted-foreground">
                    Recevoir les alertes par SMS
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={notifications.sms}
                  onChange={(e) =>
                    setNotifications({ ...notifications, sms: e.target.checked })
                  }
                  className="h-5 w-5"
                />
              </div>
            </div>

            <Button className="w-full mt-6 shadow-3d-strong" onClick={() => toast.success("Notifications sauvegardées")}>
              <Save className="h-4 w-4 mr-2" />
              Sauvegarder
            </Button>
          </Card>
        </motion.div>

        {/* Sécurité */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-6 shadow-3d-strong">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-br from-red-500 to-red-600 shadow-3d-strong">
                <Shield className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold">Sécurité</h3>
                <p className="text-sm text-muted-foreground">
                  Paramètres de sécurité du compte
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Authentification à deux facteurs</p>
                  <p className="text-sm text-muted-foreground">
                    Sécurité renforcée de votre compte
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={security.twoFactor}
                  onChange={(e) =>
                    setSecurity({ ...security, twoFactor: e.target.checked })
                  }
                  className="h-5 w-5"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="timeout">Timeout de session (minutes)</Label>
                <Input
                  id="timeout"
                  type="number"
                  value={security.sessionTimeout}
                  onChange={(e) =>
                    setSecurity({ ...security, sessionTimeout: e.target.value })
                  }
                  className="shadow-3d"
                />
              </div>

              <Button variant="outline" className="w-full">
                <Lock className="h-4 w-4 mr-2" />
                Changer le mot de passe
              </Button>
            </div>

            <Button className="w-full mt-6 shadow-3d-strong" onClick={() => toast.success("Paramètres de sécurité sauvegardés")}>
              <Save className="h-4 w-4 mr-2" />
              Sauvegarder
            </Button>
          </Card>
        </motion.div>

        {/* Préférences */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="p-6 shadow-3d-strong">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 shadow-3d-strong">
                <Palette className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold">Préférences</h3>
                <p className="text-sm text-muted-foreground">
                  Personnalisez votre expérience
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="language">Langue</Label>
                <select
                  id="language"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-3d"
                >
                  <option value="fr">Français</option>
                  <option value="en">English</option>
                  <option value="es">Español</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="dateFormat">Format de date</Label>
                <select
                  id="dateFormat"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-3d"
                >
                  <option value="dd/mm/yyyy">JJ/MM/AAAA</option>
                  <option value="mm/dd/yyyy">MM/JJ/AAAA</option>
                  <option value="yyyy-mm-dd">AAAA-MM-JJ</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="timezone">Fuseau horaire</Label>
                <select
                  id="timezone"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-3d"
                >
                  <option value="Europe/Paris">Europe/Paris (UTC+1)</option>
                  <option value="Europe/London">Europe/London (UTC+0)</option>
                  <option value="America/New_York">America/New York (UTC-5)</option>
                </select>
              </div>
            </div>

            <Button className="w-full mt-6 shadow-3d-strong" onClick={() => toast.success("Préférences sauvegardées")}>
              <Save className="h-4 w-4 mr-2" />
              Sauvegarder
            </Button>
          </Card>
        </motion.div>

        {/* Données */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="p-6 shadow-3d-strong">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-br from-green-500 to-green-600 shadow-3d-strong">
                <Database className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold">Données</h3>
                <p className="text-sm text-muted-foreground">
                  Gestion de vos données
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Database className="h-4 w-4 mr-2" />
                Exporter toutes les données
              </Button>

              <Button variant="outline" className="w-full justify-start">
                <Mail className="h-4 w-4 mr-2" />
                Demander une copie de mes données
              </Button>

              <Button variant="outline" className="w-full justify-start text-red-600 hover:text-red-700">
                <Shield className="h-4 w-4 mr-2" />
                Supprimer mon compte
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
