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
  Users,
  TrendingUp,
  Calendar,
  Wrench,
  FileText,
  StickyNote,
  Menu,
  X,
  FolderOpen,
  Settings,
  UserCircle,
  Bell,
  LogOut,
  Edit2,
  UserCog,
} from "lucide-react";
import { VehiclesManager } from "./VehiclesManager";
import { DriversManager } from "./DriversManager";
import { DocumentsManager } from "./DocumentsManager";
import { CategoryEditor } from "./CategoryEditor";
import { UserManagement } from "./UserManagement";
import { SettingsManager } from "./SettingsManager";
import { MyAccount } from "./MyAccount";
import { GlobalSearch } from "./GlobalSearch";
import { ThemeToggle } from "./ThemeToggle";
import { StatisticsManager } from "./StatisticsManager";
import { PlanningManager } from "./PlanningManager";
import { MaintenanceManager } from "./MaintenanceManager";
import { InvoicingManager } from "./InvoicingManager";
import { NotesManager } from "./NotesManager";
import { toast } from "sonner@2.0.3";
import { UserMenu } from "./UserMenu";

type DashboardView = "dashboard" | "vehicles" | "drivers" | "documents" | "statistics" | "planning" | "maintenance" | "invoicing" | "notes" | "category-editor" | "user-management" | "settings" | "my-account";

interface Category {
  id: string;
  label: string;
  icon: any;
  order: number;
  isDefault: boolean;
  isActive: boolean;
}

interface DashboardProps {
  organizationName: string;
  userEmail: string;
  onLogout: () => void;
  onBackToOrgs?: () => void;
}

export function Dashboard({ organizationName, userEmail, onLogout, onBackToOrgs }: DashboardProps) {
  const [currentView, setCurrentView] = useState<DashboardView>("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [revenueValue, setRevenueValue] = useState("45.2");
  const [isEditingRevenue, setIsEditingRevenue] = useState(false);
  const [tempRevenueValue, setTempRevenueValue] = useState("");

  // Catégories par défaut + catégories personnalisées
  const [categories, setCategories] = useState<Category[]>([
    { id: "dashboard", label: "Tableau de bord", icon: LayoutDashboard, order: 0, isDefault: true, isActive: true },
    { id: "vehicles", label: "Véhicules", icon: Car, order: 1, isDefault: true, isActive: true },
    { id: "drivers", label: "Chauffeurs", icon: Users, order: 2, isDefault: true, isActive: true },
    { id: "documents", label: "Documents", icon: FolderOpen, order: 3, isDefault: true, isActive: true },
  ]);

  const navItems = categories
    .filter((cat) => cat.isActive)
    .sort((a, b) => a.order - b.order)
    .map((cat) => ({
      id: cat.id as DashboardView,
      label: cat.label,
      icon: cat.icon,
    }));

  const handleEditRevenue = () => {
    setTempRevenueValue(revenueValue);
    setIsEditingRevenue(true);
  };

  const handleSaveRevenue = () => {
    if (tempRevenueValue && !isNaN(parseFloat(tempRevenueValue.replace(",", ".")))) {
      setRevenueValue(tempRevenueValue.replace(",", "."));
      setIsEditingRevenue(false);
      toast.success("Revenus mis à jour !");
    } else {
      toast.error("Veuillez entrer un montant valide");
    }
  };

  const handleCancelRevenue = () => {
    setIsEditingRevenue(false);
    setTempRevenueValue("");
  };

  const stats = [
    { label: "Véhicules actifs", value: "24", change: "+12%", color: "from-blue-500 to-blue-600", editable: false },
    { label: "Chauffeurs", value: "18", change: "+8%", color: "from-green-500 to-green-600", editable: false },
    { label: "Dépenses en frais de véhicule", value: "3,2K €", change: "+15%", color: "from-purple-500 to-purple-600", editable: false },
    { label: "Revenus", value: `${revenueValue}K `, change: "+23%", color: "from-orange-500 to-orange-600", editable: true },
  ];

  const vehiclesBySeats = [
    { label: "Véhicules 5 places", value: "12", color: "from-cyan-500 to-cyan-600" },
    { label: "Véhicules 7 places", value: "8", color: "from-teal-500 to-teal-600" },
    { label: "Véhicules 9 places", value: "4", color: "from-emerald-500 to-emerald-600" },
    { label: "Véhicules TPMR", value: "6", color: "from-purple-500 to-purple-600" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header 3D */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="sticky top-0 z-50 backdrop-blur-xl bg-background/80 border-b shadow-3d-strong"
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="p-3 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-3d-strong"
              >
                <Car className="h-6 w-6 text-white" />
              </motion.div>
              <div className="hidden sm:block">
                <h1 className="text-xl tracking-tight">FleetManager Pro</h1>
                <p className="text-xs text-muted-foreground">{organizationName}</p>
              </div>
            </div>

            {/* Barre de recherche globale */}
            <div className="hidden lg:block flex-1 max-w-2xl mx-4">
              <GlobalSearch />
            </div>

            <div className="flex items-center gap-3">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button variant="outline" size="icon" className="relative shadow-3d-strong">
                  <Bell className="h-5 w-5" />
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-red-500">
                    3
                  </Badge>
                </Button>
              </motion.div>

              <ThemeToggle />

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button variant="outline" size="icon" className="rounded-full shadow-3d-strong">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>
                          {userEmail.substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </motion.div>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 shadow-3d-strong">
                  <DropdownMenuLabel>
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm">Mon compte</p>
                      <p className="text-xs text-muted-foreground truncate">
                        {userEmail}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => setCurrentView("category-editor")}>
                    <Edit2 className="mr-2 h-4 w-4" />
                    Mode édition
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setCurrentView("user-management")}>
                    <UserCog className="mr-2 h-4 w-4" />
                    Gestion utilisateurs
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setCurrentView("settings")}>
                    <Settings className="mr-2 h-4 w-4" />
                    Paramètres
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  {onBackToOrgs && (
                    <DropdownMenuItem onClick={onBackToOrgs}>
                      <LayoutDashboard className="mr-2 h-4 w-4" />
                      Changer d'entreprise
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem onClick={onLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Déconnexion
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>

          {/* Barre de recherche mobile */}
          <div className="lg:hidden mt-4">
            <GlobalSearch />
          </div>
        </div>
      </motion.header>

      <div className="container mx-auto px-4 py-6">
        <div className="flex gap-6">
          {/* Sidebar - Desktop */}
          <motion.aside
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="hidden md:block w-64 space-y-2"
          >
            {/* Message d'aide */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 p-3 rounded-lg bg-blue-500/10 border border-blue-500/20"
            >
              <p className="text-xs text-blue-600 dark:text-blue-400">
                💡 <span className="font-medium">Astuce:</span> Accédez au{" "}
                <button
                  onClick={() => setCurrentView("category-editor")}
                  className="underline hover:text-blue-700 dark:hover:text-blue-300"
                >
                  mode édition
                </button>{" "}
                pour personnaliser ce menu
              </p>
            </motion.div>

            {navItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ x: 5 }}
              >
                <Button
                  variant={currentView === item.id ? "default" : "ghost"}
                  className={`w-full justify-start group shadow-3d-strong ${
                    currentView === item.id ? "glow-effect-strong" : ""
                  }`}
                  onClick={() => setCurrentView(item.id)}
                >
                  <item.icon className="mr-3 h-5 w-5 group-hover:scale-110 transition-transform" />
                  {item.label}
                </Button>
              </motion.div>
            ))}
          </motion.aside>

          {/* Mobile Menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-40 bg-background/95 backdrop-blur-sm md:hidden"
                onClick={() => setMobileMenuOpen(false)}
              >
                <motion.div
                  initial={{ x: -100 }}
                  animate={{ x: 0 }}
                  exit={{ x: -100 }}
                  className="w-64 h-full bg-card border-r p-4 space-y-2 shadow-3d-strong"
                  onClick={(e) => e.stopPropagation()}
                >
                  {navItems.map((item) => (
                    <Button
                      key={item.id}
                      variant={currentView === item.id ? "default" : "ghost"}
                      className="w-full justify-start"
                      onClick={() => {
                        setCurrentView(item.id);
                        setMobileMenuOpen(false);
                      }}
                    >
                      <item.icon className="mr-3 h-5 w-5" />
                      {item.label}
                    </Button>
                  ))}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main Content */}
          <main className="flex-1">
            <AnimatePresence mode="wait">
              {currentView === "dashboard" && (
                <motion.div
                  key="dashboard"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-3xl tracking-tight">Tableau de bord</h2>
                      <p className="text-muted-foreground">Vue d'ensemble de votre flotte</p>
                    </div>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, index) => (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20, rotateX: -20 }}
                        animate={{ opacity: 1, y: 0, rotateX: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Card3D>
                          <Card className="p-6 shadow-3d-strong border-2 hover:glow-effect-strong transition-all duration-300 glass-morphism">
                            <div className="space-y-2">
                              <p className="text-sm text-muted-foreground">{stat.label}</p>
                              <div className="flex items-baseline gap-2">
                                {stat.editable ? (
                                  isEditingRevenue ? (
                                    <div className="flex items-center gap-2">
                                      <input
                                        type="text"
                                        value={tempRevenueValue}
                                        onChange={(e) => setTempRevenueValue(e.target.value)}
                                        className="w-16 px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                      />
                                      <Button
                                        size="sm"
                                        className="shadow-3d-strong hover:glow-effect-strong"
                                        onClick={handleSaveRevenue}
                                      >
                                        Sauvegarder
                                      </Button>
                                      <Button
                                        size="sm"
                                        className="shadow-3d-strong hover:glow-effect-strong"
                                        onClick={handleCancelRevenue}
                                      >
                                        Annuler
                                      </Button>
                                    </div>
                                  ) : (
                                    <div className="flex items-center gap-2">
                                      <p className="text-3xl tracking-tight">{stat.value}</p>
                                      <Button
                                        size="sm"
                                        className="shadow-3d-strong hover:glow-effect-strong"
                                        onClick={handleEditRevenue}
                                      >
                                        Éditer
                                      </Button>
                                    </div>
                                  )
                                ) : (
                                  <div className="flex items-baseline gap-2">
                                    <p className="text-3xl tracking-tight">{stat.value}</p>
                                    <Badge className="bg-green-500 text-white border-0">
                                      {stat.change}
                                    </Badge>
                                  </div>
                                )}
                              </div>
                            </div>
                          </Card>
                        </Card3D>
                      </motion.div>
                    ))}
                  </div>

                  {/* Vehicles by Seats Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {vehiclesBySeats.map((item, index) => (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, y: 20, rotateX: -20 }}
                        animate={{ opacity: 1, y: 0, rotateX: 0 }}
                        transition={{ delay: 0.4 + index * 0.1 }}
                      >
                        <Card3D>
                          <Card className="p-6 shadow-3d-strong border-2 hover:glow-effect-strong transition-all duration-300 glass-morphism">
                            <div className="space-y-2">
                              <p className="text-sm text-muted-foreground">{item.label}</p>
                              <p className="text-3xl tracking-tight">{item.value}</p>
                            </div>
                          </Card>
                        </Card3D>
                      </motion.div>
                    ))}
                  </div>

                  {/* Quick Actions */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <Card3D>
                      <Card className="p-6 shadow-3d-strong border-2 glass-morphism">
                        <h3 className="text-xl mb-4">Actions rapides</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                          {[
                            { label: "Ajouter un véhicule", icon: Car, color: "from-blue-500 to-blue-600" },
                            { label: "Nouveau chauffeur", icon: Users, color: "from-green-500 to-green-600" },
                            { label: "Voir rapports", icon: LayoutDashboard, color: "from-orange-500 to-orange-600" },
                          ].map((action, index) => (
                            <motion.div
                              key={action.label}
                              whileHover={{ scale: 1.05, y: -5 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <Button
                                variant="outline"
                                className="w-full h-24 flex flex-col items-center justify-center gap-2 shadow-3d-strong hover:glow-effect-strong transition-all"
                                onClick={() => toast.info(action.label)}
                              >
                                <div className={`p-3 rounded-xl bg-gradient-to-br ${action.color}`}>
                                  <action.icon className="h-5 w-5 text-white" />
                                </div>
                                <span className="text-xs">{action.label}</span>
                              </Button>
                            </motion.div>
                          ))}
                        </div>
                      </Card>
                    </Card3D>
                  </motion.div>

                  {/* Notes Shortcut - Section mise en évidence */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.55 }}
                  >
                    <Card3D>
                      <Card className="p-4 shadow-3d-strong border-2 glass-morphism relative overflow-hidden">
                        {/* Background gradient effect */}
                        <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 via-orange-500/5 to-red-500/5 pointer-events-none" />
                        
                        <div className="relative">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <div className="p-2 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-lg shadow-3d-strong">
                                <StickyNote className="h-4 w-4 text-white" />
                              </div>
                              <div>
                                <h3 className="text-base font-medium">Notes partagées</h3>
                                <p className="text-xs text-muted-foreground">5 notes actives, 2 urgentes</p>
                              </div>
                            </div>
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                              <Button
                                size="sm"
                                className="shadow-3d-strong hover:glow-effect-strong"
                                onClick={() => setCurrentView("notes")}
                              >
                                Voir tout
                              </Button>
                            </motion.div>
                          </div>

                          {/* Aperçu des notes importantes - Version compacte */}
                          <div className="space-y-2">
                            {[
                              {
                                title: "Renouveler l'assurance flotte",
                                priority: "high" as const,
                                time: "Il y a 2h",
                              },
                              {
                                title: "Vérifier pneus véhicule AB-123-CD",
                                priority: "urgent" as const,
                                time: "Il y a 4h",
                              },
                            ].map((note, index) => (
                              <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.6 + index * 0.05 }}
                                whileHover={{ scale: 1.01, x: 3 }}
                                className="p-2 rounded-lg border bg-card/50 backdrop-blur-sm hover:shadow-3d transition-all cursor-pointer flex items-center justify-between gap-2"
                                onClick={() => setCurrentView("notes")}
                              >
                                <div className="flex items-center gap-2 flex-1 min-w-0">
                                  <div
                                    className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                                      note.priority === "urgent"
                                        ? "bg-red-500 animate-pulse"
                                        : note.priority === "high"
                                        ? "bg-orange-500"
                                        : "bg-yellow-500"
                                    }`}
                                  />
                                  <p className="text-sm truncate">{note.title}</p>
                                </div>
                                <div className="flex items-center gap-2 flex-shrink-0">
                                  <span className="text-xs text-muted-foreground">{note.time}</span>
                                  {note.priority === "urgent" && (
                                    <Badge className="bg-red-500/10 text-red-600 border-red-500/20 text-xs py-0 px-1.5">
                                      Urgent
                                    </Badge>
                                  )}
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </Card>
                    </Card3D>
                  </motion.div>

                  {/* Recent Activity */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 }}
                    >
                      <Card3D>
                        <Card className="p-6 shadow-3d-strong border-2 glass-morphism">
                          <h3 className="text-xl mb-4">Activité récente</h3>
                          <div className="space-y-3">
                            {[
                              { text: "Véhicule ABC-123 en maintenance", time: "Il y a 2h" },
                              { text: "Nouveau chauffeur ajouté", time: "Il y a 5h" },
                              { text: "Trajet Paris-Lyon terminé", time: "Il y a 1j" },
                            ].map((activity, index) => (
                              <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.7 + index * 0.1 }}
                                className="flex items-center justify-between p-3 rounded-lg hover:bg-accent transition-colors"
                              >
                                <p className="text-sm">{activity.text}</p>
                                <p className="text-xs text-muted-foreground">{activity.time}</p>
                              </motion.div>
                            ))}
                          </div>
                        </Card>
                      </Card3D>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 }}
                    >
                      <Card3D>
                        <Card className="p-6 shadow-3d-strong border-2 glass-morphism">
                          <h3 className="text-xl mb-4">Alertes</h3>
                          <div className="space-y-3">
                            {[
                              { text: "Maintenance programmée pour 3 véhicules", type: "warning" },
                              { text: "Nouveau message de l'administration", type: "info" },
                              { text: "Objectif mensuel atteint à 95%", type: "success" },
                            ].map((alert, index) => (
                              <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.8 + index * 0.1 }}
                                className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition-colors"
                              >
                                <div
                                  className={`w-2 h-2 rounded-full ${
                                    alert.type === "warning"
                                      ? "bg-orange-500"
                                      : alert.type === "info"
                                      ? "bg-blue-500"
                                      : "bg-green-500"
                                  }`}
                                />
                                <p className="text-sm flex-1">{alert.text}</p>
                              </motion.div>
                            ))}
                          </div>
                        </Card>
                      </Card3D>
                    </motion.div>
                  </div>
                </motion.div>
              )}

              {currentView === "vehicles" && (
                <motion.div
                  key="vehicles"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <VehiclesManager />
                </motion.div>
              )}

              {currentView === "drivers" && (
                <motion.div
                  key="drivers"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <DriversManager />
                </motion.div>
              )}

              {currentView === "documents" && (
                <motion.div
                  key="documents"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <DocumentsManager />
                </motion.div>
              )}

              {currentView === "statistics" && (
                <motion.div
                  key="statistics"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <StatisticsManager />
                </motion.div>
              )}

              {currentView === "planning" && (
                <motion.div
                  key="planning"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <PlanningManager />
                </motion.div>
              )}

              {currentView === "maintenance" && (
                <motion.div
                  key="maintenance"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <MaintenanceManager />
                </motion.div>
              )}

              {currentView === "invoicing" && (
                <motion.div
                  key="invoicing"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <InvoicingManager />
                </motion.div>
              )}

              {currentView === "notes" && (
                <motion.div
                  key="notes"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <NotesManager />
                </motion.div>
              )}

              {currentView === "category-editor" && (
                <motion.div
                  key="category-editor"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <CategoryEditor categories={categories} onUpdateCategories={setCategories} />
                </motion.div>
              )}

              {currentView === "user-management" && (
                <motion.div
                  key="user-management"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <UserManagement />
                </motion.div>
              )}

              {currentView === "settings" && (
                <motion.div
                  key="settings"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <SettingsManager />
                </motion.div>
              )}

              {currentView === "my-account" && (
                <motion.div
                  key="my-account"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <MyAccount userEmail={userEmail} organizationName={organizationName} />
                </motion.div>
              )}
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
}