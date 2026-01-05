import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Card } from "./ui/card";
import { Card3D } from "./Card3D";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Avatar, AvatarFallback } from "./ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  LayoutDashboard,
  Car,
  Wrench,
  Paintbrush,
  TrendingUp,
  Calendar,
  FileText,
  StickyNote,
  Menu,
  X,
  FolderOpen,
  Settings,
  UserCircle,
  Bell,
  LogOut,
  ArrowLeft,
} from "lucide-react";
import { VehiclesManager } from "./VehiclesManager";
import { MechanicManager } from "./MechanicManager";
import { BodyworkManager } from "./BodyworkManager";
import { ClientsManager } from "./ClientsManager";
import { DocumentsManager } from "./DocumentsManager";
import { SettingsManager } from "./SettingsManager";
import { MyAccount } from "./MyAccount";
import { GlobalSearch } from "./GlobalSearch";
import { ThemeToggle } from "./ThemeToggle";
import { MechanicStatisticsManager } from "./MechanicStatisticsManager";
import { PlanningManager } from "./PlanningManager";
import { MaintenanceManager } from "./MaintenanceManager";
import { InvoicingManager } from "./InvoicingManager";
import { NotesManager } from "./NotesManager";
import { toast } from "sonner@2.0.3";

type View =
  | "dashboard"
  | "vehicles"
  | "mechanic"
  | "bodywork"
  | "clients"
  | "statistics"
  | "planning"
  | "maintenance"
  | "invoicing"
  | "documents"
  | "notes"
  | "settings"
  | "account";

interface MechanicDashboardProps {
  organizationName: string;
  userEmail: string;
  onLogout: () => void;
  onBackToOrgs: () => void;
}

export function MechanicDashboard({ organizationName, userEmail, onLogout, onBackToOrgs }: MechanicDashboardProps) {
  const [currentView, setCurrentView] = useState<View>("dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [notificationCount] = useState(3);

  const menuItems = [
    { id: "dashboard" as View, label: "Tableau de bord", icon: LayoutDashboard },
    { id: "vehicles" as View, label: "Véhicules", icon: Car },
    { id: "mechanic" as View, label: "Mécanique", icon: Wrench },
    { id: "bodywork" as View, label: "Carrosserie", icon: Paintbrush },
    { id: "clients" as View, label: "Clients", icon: UserCircle },
    { id: "statistics" as View, label: "Statistiques", icon: TrendingUp },
    { id: "planning" as View, label: "Planning", icon: Calendar },
    { id: "maintenance" as View, label: "Maintenance", icon: Wrench },
    { id: "invoicing" as View, label: "Facturation", icon: FileText },
    { id: "documents" as View, label: "Documents", icon: FolderOpen },
    { id: "notes" as View, label: "Notes", icon: StickyNote },
  ];

  const renderContent = () => {
    switch (currentView) {
      case "dashboard":
        return (
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl tracking-tight mb-2">Tableau de bord</h1>
                <p className="text-muted-foreground">
                  Vue d'ensemble de votre atelier de mécanique et carrosserie
                </p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Card3D>
                  <Card className="p-6 glass-morphism border-2 shadow-3d-strong hover:glow-effect">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Véhicules en réparation</p>
                        <h3 className="text-3xl mt-2">12</h3>
                        <p className="text-xs text-green-500 mt-1">+2 aujourd'hui</p>
                      </div>
                      <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-3d-strong">
                        <Car className="h-8 w-8 text-white" />
                      </div>
                    </div>
                  </Card>
                </Card3D>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card3D>
                  <Card className="p-6 glass-morphism border-2 shadow-3d-strong hover:glow-effect">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Interventions mécaniques</p>
                        <h3 className="text-3xl mt-2">8</h3>
                        <p className="text-xs text-blue-500 mt-1">En cours</p>
                      </div>
                      <div className="p-3 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-3d-strong">
                        <Wrench className="h-8 w-8 text-white" />
                      </div>
                    </div>
                  </Card>
                </Card3D>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card3D>
                  <Card className="p-6 glass-morphism border-2 shadow-3d-strong hover:glow-effect">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Travaux carrosserie</p>
                        <h3 className="text-3xl mt-2">4</h3>
                        <p className="text-xs text-purple-500 mt-1">En cours</p>
                      </div>
                      <div className="p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-3d-strong">
                        <Paintbrush className="h-8 w-8 text-white" />
                      </div>
                    </div>
                  </Card>
                </Card3D>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Card3D>
                  <Card className="p-6 glass-morphism border-2 shadow-3d-strong hover:glow-effect">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Chiffre d'affaires</p>
                        <h3 className="text-3xl mt-2">24.5K€</h3>
                        <p className="text-xs text-green-500 mt-1">+12% ce mois</p>
                      </div>
                      <div className="p-3 bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-3d-strong">
                        <TrendingUp className="h-8 w-8 text-white" />
                      </div>
                    </div>
                  </Card>
                </Card3D>
              </motion.div>
            </div>

            {/* Quick Actions */}
            <Card3D>
              <Card className="p-6 glass-morphism border-2 shadow-3d-strong">
                <h2 className="text-2xl mb-4">Actions rapides</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button
                    onClick={() => setCurrentView("vehicles")}
                    className="h-auto py-4 flex-col gap-2 shadow-3d hover:glow-effect"
                  >
                    <Car className="h-6 w-6" />
                    <span>Gérer les véhicules</span>
                  </Button>
                  <Button
                    onClick={() => setCurrentView("mechanic")}
                    className="h-auto py-4 flex-col gap-2 shadow-3d hover:glow-effect"
                    variant="outline"
                  >
                    <Wrench className="h-6 w-6" />
                    <span>Interventions mécaniques</span>
                  </Button>
                  <Button
                    onClick={() => setCurrentView("bodywork")}
                    className="h-auto py-4 flex-col gap-2 shadow-3d hover:glow-effect"
                    variant="outline"
                  >
                    <Paintbrush className="h-6 w-6" />
                    <span>Travaux carrosserie</span>
                  </Button>
                </div>
              </Card>
            </Card3D>
          </div>
        );
      case "vehicles":
        return <VehiclesManager />;
      case "mechanic":
        return <MechanicManager />;
      case "bodywork":
        return <BodyworkManager />;
      case "clients":
        return <ClientsManager />;
      case "statistics":
        return <MechanicStatisticsManager />;
      case "planning":
        return <PlanningManager />;
      case "maintenance":
        return <MaintenanceManager />;
      case "invoicing":
        return <InvoicingManager />;
      case "documents":
        return <DocumentsManager />;
      case "notes":
        return <NotesManager />;
      case "settings":
        return <SettingsManager />;
      case "account":
        return <MyAccount userEmail={userEmail} onBack={() => setCurrentView("dashboard")} />;
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-background via-background to-primary/5 overflow-hidden">
      {/* Sidebar */}
      <AnimatePresence mode="wait">
        {isSidebarOpen && (
          <motion.aside
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ type: "spring", damping: 20 }}
            className="w-64 border-r glass-morphism border-2 flex flex-col shadow-3d-strong relative z-10"
          >
            {/* Logo / Organization Name */}
            <div className="p-6 border-b">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg shadow-3d-strong">
                  <Wrench className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="text-lg truncate">{organizationName}</h2>
                  <p className="text-xs text-muted-foreground truncate">Atelier</p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
              {menuItems.map((item) => (
                <Button
                  key={item.id}
                  variant={currentView === item.id ? "default" : "ghost"}
                  className={`w-full justify-start gap-3 ${
                    currentView === item.id ? "shadow-3d-strong glow-effect" : ""
                  }`}
                  onClick={() => setCurrentView(item.id)}
                >
                  <item.icon className="h-5 w-5" />
                  {item.label}
                </Button>
              ))}
            </nav>

            {/* Bottom Section */}
            <div className="p-4 border-t space-y-2">
              <Button
                variant="ghost"
                className="w-full justify-start gap-3"
                onClick={() => setCurrentView("settings")}
              >
                <Settings className="h-5 w-5" />
                Paramètres
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start gap-3"
                onClick={onBackToOrgs}
              >
                <ArrowLeft className="h-5 w-5" />
                Changer d'entreprise
              </Button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="border-b glass-morphism border-2 p-4 flex items-center justify-between shadow-3d-strong relative z-10">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="shadow-3d hover:glow-effect"
            >
              {isSidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
            <GlobalSearch />
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Button variant="ghost" size="icon" className="relative shadow-3d hover:glow-effect">
              <Bell className="h-5 w-5" />
              {notificationCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-red-500">
                  {notificationCount}
                </Badge>
              )}
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-2 shadow-3d hover:glow-effect">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>{userEmail.charAt(0).toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <span className="hidden md:inline-block">{userEmail}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 glass-morphism border-2 shadow-3d-strong">
                <DropdownMenuLabel>Mon compte</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setCurrentView("account")}>
                  <UserCircle className="mr-2 h-4 w-4" />
                  Profil
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setCurrentView("settings")}>
                  <Settings className="mr-2 h-4 w-4" />
                  Paramètres
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={onLogout} className="text-red-600">
                  <LogOut className="mr-2 h-4 w-4" />
                  Déconnexion
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-auto p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}