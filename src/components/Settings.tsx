import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Card } from "./ui/card";
import { Card3D } from "./Card3D";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Switch } from "./ui/switch";
import { Badge } from "./ui/badge";
import {
  Settings as SettingsIcon,
  Save,
  Bell,
  Shield,
  Palette,
  Globe,
  Mail,
  Lock,
  Eye,
  Database,
  Download,
  Upload,
  Trash2,
  AlertTriangle,
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Settings() {
  const [settings, setSettings] = useState({
    // Général
    companyName: "Taxi Express Paris",
    language: "fr",
    timezone: "Europe/Paris",
    dateFormat: "dd/MM/yyyy",
    
    // Notifications
    emailNotifications: true,
    pushNotifications: true,
    notifyVehicleExpiry: true,
    notifyDriverLicense: true,
    notifyMaintenanceDue: true,
    notifyLowBudget: false,
    
    // Sécurité
    twoFactorAuth: false,
    sessionTimeout: "30",
    passwordExpiry: "90",
    
    // Apparence
    theme: "system",
    compactMode: false,
    showAnimations: true,
    
    // Données
    autoBackup: true,
    backupFrequency: "daily",
    retentionPeriod: "365",
  });

  const [showDangerZone, setShowDangerZone] = useState(false);

  const handleSave = () => {
    toast.success("Paramètres sauvegardés avec succès");
  };

  const handleExportData = () => {
    toast.success("Export des données en cours...");
    setTimeout(() => {
      toast.success("Données exportées avec succès");
    }, 2000);
  };

  const handleImportData = () => {
    toast.info("Veuillez sélectionner un fichier à importer");
  };

  const handleResetSettings = () => {
    if (confirm("Êtes-vous sûr de vouloir réinitialiser tous les paramètres ?")) {
      toast.success("Paramètres réinitialisés");
    }
  };

  const handleDeleteAllData = () => {
    const confirmation = prompt(
      'Cette action est IRRÉVERSIBLE et supprimera toutes vos données.\n\nPour confirmer, tapez "SUPPRIMER TOUT" :'
    );
    if (confirmation === "SUPPRIMER TOUT") {
      toast.error("Suppression de toutes les données...");
      setTimeout(() => {
        toast.error("Toutes les données ont été supprimées");
      }, 2000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl tracking-tight">Paramètres</h2>
          <p className="text-muted-foreground">
            Configurez votre application selon vos préférences
          </p>
        </div>
        <Button onClick={handleSave} className="shadow-3d-strong">
          <Save className="mr-2 h-4 w-4" />
          Sauvegarder
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Main Settings */}
        <div className="lg:col-span-2 space-y-6">
          {/* Général */}
          <Card3D>
            <Card className="p-6 shadow-3d-strong border-2 glass-morphism">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-3d-strong">
                  <Globe className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="text-xl">Général</h3>
                  <p className="text-sm text-muted-foreground">
                    Paramètres généraux de l'application
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="companyName">Nom de l'entreprise</Label>
                  <Input
                    id="companyName"
                    value={settings.companyName}
                    onChange={(e) =>
                      setSettings({ ...settings, companyName: e.target.value })
                    }
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="language">Langue</Label>
                    <Select
                      value={settings.language}
                      onValueChange={(value) =>
                        setSettings({ ...settings, language: value })
                      }
                    >
                      <SelectTrigger id="language">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="fr">Français</SelectItem>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="es">Español</SelectItem>
                        <SelectItem value="de">Deutsch</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="timezone">Fuseau horaire</Label>
                    <Select
                      value={settings.timezone}
                      onValueChange={(value) =>
                        setSettings({ ...settings, timezone: value })
                      }
                    >
                      <SelectTrigger id="timezone">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Europe/Paris">Paris (GMT+1)</SelectItem>
                        <SelectItem value="Europe/London">Londres (GMT)</SelectItem>
                        <SelectItem value="America/New_York">New York (GMT-5)</SelectItem>
                        <SelectItem value="Asia/Tokyo">Tokyo (GMT+9)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dateFormat">Format de date</Label>
                  <Select
                    value={settings.dateFormat}
                    onValueChange={(value) =>
                      setSettings({ ...settings, dateFormat: value })
                    }
                  >
                    <SelectTrigger id="dateFormat">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dd/MM/yyyy">JJ/MM/AAAA (04/01/2026)</SelectItem>
                      <SelectItem value="MM/dd/yyyy">MM/JJ/AAAA (01/04/2026)</SelectItem>
                      <SelectItem value="yyyy-MM-dd">AAAA-MM-JJ (2026-01-04)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </Card>
          </Card3D>

          {/* Notifications */}
          <Card3D>
            <Card className="p-6 shadow-3d-strong border-2 glass-morphism">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow-3d-strong">
                  <Bell className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="text-xl">Notifications</h3>
                  <p className="text-sm text-muted-foreground">
                    Gérez vos préférences de notifications
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="emailNotifications">Notifications par email</Label>
                    <p className="text-sm text-muted-foreground">
                      Recevoir des emails pour les événements importants
                    </p>
                  </div>
                  <Switch
                    id="emailNotifications"
                    checked={settings.emailNotifications}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, emailNotifications: checked })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="pushNotifications">Notifications push</Label>
                    <p className="text-sm text-muted-foreground">
                      Recevoir des notifications dans le navigateur
                    </p>
                  </div>
                  <Switch
                    id="pushNotifications"
                    checked={settings.pushNotifications}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, pushNotifications: checked })
                    }
                  />
                </div>

                <div className="border-t pt-4 space-y-4">
                  <p className="text-sm font-medium">Alertes automatiques</p>
                  
                  <div className="flex items-center justify-between">
                    <Label htmlFor="notifyVehicleExpiry" className="text-sm">
                      Expiration des documents véhicules
                    </Label>
                    <Switch
                      id="notifyVehicleExpiry"
                      checked={settings.notifyVehicleExpiry}
                      onCheckedChange={(checked) =>
                        setSettings({ ...settings, notifyVehicleExpiry: checked })
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="notifyDriverLicense" className="text-sm">
                      Renouvellement permis chauffeurs
                    </Label>
                    <Switch
                      id="notifyDriverLicense"
                      checked={settings.notifyDriverLicense}
                      onCheckedChange={(checked) =>
                        setSettings({ ...settings, notifyDriverLicense: checked })
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="notifyMaintenanceDue" className="text-sm">
                      Maintenance à venir
                    </Label>
                    <Switch
                      id="notifyMaintenanceDue"
                      checked={settings.notifyMaintenanceDue}
                      onCheckedChange={(checked) =>
                        setSettings({ ...settings, notifyMaintenanceDue: checked })
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="notifyLowBudget" className="text-sm">
                      Budget faible
                    </Label>
                    <Switch
                      id="notifyLowBudget"
                      checked={settings.notifyLowBudget}
                      onCheckedChange={(checked) =>
                        setSettings({ ...settings, notifyLowBudget: checked })
                      }
                    />
                  </div>
                </div>
              </div>
            </Card>
          </Card3D>

          {/* Sécurité */}
          <Card3D>
            <Card className="p-6 shadow-3d-strong border-2 glass-morphism">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-gradient-to-br from-red-500 to-red-600 rounded-lg shadow-3d-strong">
                  <Shield className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="text-xl">Sécurité</h3>
                  <p className="text-sm text-muted-foreground">
                    Renforcez la sécurité de votre compte
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="twoFactorAuth">Authentification à deux facteurs</Label>
                    <p className="text-sm text-muted-foreground">
                      Ajouter une couche de sécurité supplémentaire
                    </p>
                  </div>
                  <Switch
                    id="twoFactorAuth"
                    checked={settings.twoFactorAuth}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, twoFactorAuth: checked })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sessionTimeout">Délai d'expiration de session (minutes)</Label>
                  <Input
                    id="sessionTimeout"
                    type="number"
                    value={settings.sessionTimeout}
                    onChange={(e) =>
                      setSettings({ ...settings, sessionTimeout: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="passwordExpiry">Expiration du mot de passe (jours)</Label>
                  <Input
                    id="passwordExpiry"
                    type="number"
                    value={settings.passwordExpiry}
                    onChange={(e) =>
                      setSettings({ ...settings, passwordExpiry: e.target.value })
                    }
                  />
                </div>

                <Button variant="outline" className="w-full">
                  <Lock className="mr-2 h-4 w-4" />
                  Changer le mot de passe
                </Button>
              </div>
            </Card>
          </Card3D>

          {/* Apparence */}
          <Card3D>
            <Card className="p-6 shadow-3d-strong border-2 glass-morphism">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-gradient-to-br from-pink-500 to-pink-600 rounded-lg shadow-3d-strong">
                  <Palette className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="text-xl">Apparence</h3>
                  <p className="text-sm text-muted-foreground">
                    Personnalisez l'interface de l'application
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="theme">Thème</Label>
                  <Select
                    value={settings.theme}
                    onValueChange={(value) =>
                      setSettings({ ...settings, theme: value })
                    }
                  >
                    <SelectTrigger id="theme">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">Clair</SelectItem>
                      <SelectItem value="dark">Sombre</SelectItem>
                      <SelectItem value="system">Système</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="compactMode">Mode compact</Label>
                    <p className="text-sm text-muted-foreground">
                      Afficher plus de contenu à l'écran
                    </p>
                  </div>
                  <Switch
                    id="compactMode"
                    checked={settings.compactMode}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, compactMode: checked })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="showAnimations">Animations</Label>
                    <p className="text-sm text-muted-foreground">
                      Afficher les animations et transitions
                    </p>
                  </div>
                  <Switch
                    id="showAnimations"
                    checked={settings.showAnimations}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, showAnimations: checked })
                    }
                  />
                </div>
              </div>
            </Card>
          </Card3D>
        </div>

        {/* Right Column - Data & Danger Zone */}
        <div className="space-y-6">
          {/* Données */}
          <Card3D>
            <Card className="p-6 shadow-3d-strong border-2 glass-morphism">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-3d-strong">
                  <Database className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="text-xl">Données</h3>
                  <p className="text-sm text-muted-foreground">
                    Gestion et sauvegarde
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="autoBackup">Sauvegarde automatique</Label>
                    <p className="text-sm text-muted-foreground">
                      Sauvegarder automatiquement
                    </p>
                  </div>
                  <Switch
                    id="autoBackup"
                    checked={settings.autoBackup}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, autoBackup: checked })
                    }
                  />
                </div>

                {settings.autoBackup && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="backupFrequency">Fréquence</Label>
                      <Select
                        value={settings.backupFrequency}
                        onValueChange={(value) =>
                          setSettings({ ...settings, backupFrequency: value })
                        }
                      >
                        <SelectTrigger id="backupFrequency">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="hourly">Toutes les heures</SelectItem>
                          <SelectItem value="daily">Quotidienne</SelectItem>
                          <SelectItem value="weekly">Hebdomadaire</SelectItem>
                          <SelectItem value="monthly">Mensuelle</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="retentionPeriod">Rétention (jours)</Label>
                      <Input
                        id="retentionPeriod"
                        type="number"
                        value={settings.retentionPeriod}
                        onChange={(e) =>
                          setSettings({ ...settings, retentionPeriod: e.target.value })
                        }
                      />
                    </div>
                  </>
                )}

                <div className="border-t pt-4 space-y-2">
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={handleExportData}
                  >
                    <Download className="mr-2 h-4 w-4" />
                    Exporter les données
                  </Button>

                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={handleImportData}
                  >
                    <Upload className="mr-2 h-4 w-4" />
                    Importer des données
                  </Button>
                </div>
              </div>
            </Card>
          </Card3D>

          {/* Zone de danger */}
          <Card3D>
            <Card className="p-6 shadow-3d-strong border-2 border-red-500/20 glass-morphism">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-gradient-to-br from-red-500 to-red-600 rounded-lg shadow-3d-strong">
                  <AlertTriangle className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="text-xl text-red-600">Zone de danger</h3>
                  <p className="text-sm text-muted-foreground">
                    Actions irréversibles
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <Button
                  variant="outline"
                  className="w-full border-orange-500/20 hover:bg-orange-500/10"
                  onClick={handleResetSettings}
                >
                  <SettingsIcon className="mr-2 h-4 w-4" />
                  Réinitialiser les paramètres
                </Button>

                <Button
                  variant="outline"
                  className="w-full border-red-500/20 hover:bg-red-500/10 text-red-600"
                  onClick={() => setShowDangerZone(!showDangerZone)}
                >
                  <Eye className="mr-2 h-4 w-4" />
                  {showDangerZone ? "Masquer" : "Afficher"} les actions dangereuses
                </Button>

                <AnimatePresence>
                  {showDangerZone && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                    >
                      <Button
                        variant="destructive"
                        className="w-full"
                        onClick={handleDeleteAllData}
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Supprimer toutes les données
                      </Button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Card>
          </Card3D>

          {/* Info */}
          <Card className="p-4 bg-blue-500/10 border-blue-500/20">
            <p className="text-sm text-blue-600">
              💡 <strong>Astuce :</strong> N'oubliez pas de sauvegarder vos paramètres en cliquant sur le bouton "Sauvegarder" en haut de la page.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
