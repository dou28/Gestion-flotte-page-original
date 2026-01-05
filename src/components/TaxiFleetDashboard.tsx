import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Card } from "./ui/card";
import { Card3D } from "./Card3D";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  Building2,
  Plus,
  Edit2,
  Trash2,
  Phone,
  Mail,
  MapPin,
  FileText,
  CreditCard,
  Users,
  Car,
  Map,
  Eye,
} from "lucide-react";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "././ui/dialog";
import { toast } from "sonner@2.0.3";
import { TaxiFleetMap } from "./TaxiFleetMap";
import { UserMenu } from "./UserMenu";
import { MyAccount } from "./MyAccount";
import { EditMode } from "./EditMode";
import { UserManagement } from "./UserManagement";
import { SettingsManager } from "./SettingsManager";
import { HistoryManager } from "./HistoryManager";

export interface TaxiCompany {
  id: string;
  name: string;
  contacts: string[];
  phones: string[];
  emails: string[];
  headquarters: string;
  siret: string;
  proCards: { name: string; number: string }[];
  vehicles: TaxiVehicle[];
}

export interface TaxiVehicle {
  id: string;
  companyId: string;
  model: string;
  registration: string;
  titleType: "relais" | "taxi" | "loti";
  isTpmr: boolean;
  adsCommune?: string;
  adsPostalCode?: string;
  seats: number;
  departureCity: string;
  departureCityPostalCode?: string;
  departureLat?: number;
  departureLng?: number;
}

interface TaxiFleetDashboardProps {
  organizationName?: string;
  userEmail?: string;
  onLogout?: () => void;
  onBackToOrgs?: () => void;
}

export function TaxiFleetDashboard({
  organizationName,
  userEmail,
  onLogout,
  onBackToOrgs
}: TaxiFleetDashboardProps = {}) {
  const [companies, setCompanies] = useState<TaxiCompany[]>([
    {
      id: "1",
      name: "Taxi Parisien Pro",
      contacts: ["Jean Dupont", "Marie Martin"],
      phones: ["01 23 45 67 89", "06 12 34 56 78"],
      emails: ["contact@taxiparisien.fr", "admin@taxiparisien.fr"],
      headquarters: "15 Avenue des Champs-Élysées, 75008 Paris",
      siret: "123 456 789 00012",
      proCards: [
        { name: "Jean Dupont", number: "CP-75-2024-001" },
        { name: "Marie Martin", number: "CP-75-2024-002" },
      ],
      vehicles: [
        {
          id: "v1",
          companyId: "1",
          model: "Mercedes Classe E",
          registration: "AB-123-CD",
          titleType: "taxi",
          isTpmr: false,
          adsCommune: "Paris",
          adsPostalCode: "75008",
          seats: 5,
          departureCity: "Paris",
          departureLat: 48.8566,
          departureLng: 2.3522,
        },
        {
          id: "v2",
          companyId: "1",
          model: "Volkswagen Caravelle",
          registration: "EF-456-GH",
          titleType: "taxi",
          isTpmr: true,
          adsCommune: "Paris",
          adsPostalCode: "75008",
          seats: 7,
          departureCity: "Paris",
          departureLat: 48.8566,
          departureLng: 2.3522,
        },
        {
          id: "v4",
          companyId: "1",
          model: "Mercedes Vito",
          registration: "MN-789-OP",
          titleType: "taxi",
          isTpmr: true,
          adsCommune: "Paris",
          adsPostalCode: "75008",
          seats: 9,
          departureCity: "Paris",
          departureLat: 48.8566,
          departureLng: 2.3522,
        },
        {
          id: "v5",
          companyId: "1",
          model: "Renault Talisman",
          registration: "QR-101-ST",
          titleType: "taxi",
          isTpmr: false,
          adsCommune: "Paris",
          adsPostalCode: "75008",
          seats: 5,
          departureCity: "Paris",
          departureLat: 48.8566,
          departureLng: 2.3522,
        },
      ],
    },
    {
      id: "2",
      name: "Lyon Transport Services",
      contacts: ["Pierre Durand"],
      phones: ["04 78 90 12 34"],
      emails: ["contact@lyontransport.fr"],
      headquarters: "10 Rue de la République, 69002 Lyon",
      siret: "987 654 321 00034",
      proCards: [{ name: "Pierre Durand", number: "CP-69-2024-015" }],
      vehicles: [
        {
          id: "v3",
          companyId: "2",
          model: "Peugeot 508",
          registration: "IJ-789-KL",
          titleType: "relais",
          isTpmr: false,
          adsCommune: "Lyon",
          adsPostalCode: "69002",
          seats: 5,
          departureCity: "Lyon",
          departureLat: 45.764,
          departureLng: 4.8357,
        },
        {
          id: "v6",
          companyId: "2",
          model: "Mercedes Sprinter",
          registration: "UV-202-WX",
          titleType: "loti",
          isTpmr: false,
          adsCommune: "Lyon",
          adsPostalCode: "69002",
          seats: 9,
          departureCity: "Lyon",
          departureLat: 45.764,
          departureLng: 4.8357,
        },
        {
          id: "v7",
          companyId: "2",
          model: "Citroën Berlingo",
          registration: "YZ-303-AB",
          titleType: "relais",
          isTpmr: true,
          adsCommune: "Lyon",
          adsPostalCode: "69002",
          seats: 7,
          departureCity: "Lyon",
          departureLat: 45.764,
          departureLng: 4.8357,
        },
      ],
    },
  ]);

  const [selectedCompany, setSelectedCompany] = useState<TaxiCompany | null>(null);
  const [showCompanyDialog, setShowCompanyDialog] = useState(false);
  const [showVehicleDialog, setShowVehicleDialog] = useState(false);
  const [editingCompany, setEditingCompany] = useState<TaxiCompany | null>(null);
  const [editingVehicle, setEditingVehicle] = useState<TaxiVehicle | null>(null);
  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  const [currentView, setCurrentView] = useState<"dashboard" | "my-account" | "edit-mode" | "user-management" | "settings" | "history">("dashboard");

  // Form states for company
  const [formCompany, setFormCompany] = useState({
    name: "",
    contacts: [""],
    phones: [""],
    emails: [""],
    headquarters: "",
    siret: "",
    proCards: [{ name: "", number: "" }],
  });

  // Form states for vehicle
  const [formVehicle, setFormVehicle] = useState({
    model: "",
    registration: "",
    titleType: "taxi" as "relais" | "taxi" | "loti",
    isTpmr: false,
    adsCommune: "",
    adsPostalCode: "",
    seats: 4,
    departureCity: "",
    departureCityPostalCode: "",
  });

  const handleAddCompany = () => {
    setEditingCompany(null);
    setFormCompany({
      name: "",
      contacts: [""],
      phones: [""],
      emails: [""],
      headquarters: "",
      siret: "",
      proCards: [{ name: "", number: "" }],
    });
    setShowCompanyDialog(true);
  };

  const handleEditCompany = (company: TaxiCompany) => {
    setEditingCompany(company);
    setFormCompany({
      name: company.name,
      contacts: company.contacts,
      phones: company.phones,
      emails: company.emails,
      headquarters: company.headquarters,
      siret: company.siret,
      proCards: company.proCards,
    });
    setShowCompanyDialog(true);
  };

  const handleSaveCompany = () => {
    if (!formCompany.name || !formCompany.siret) {
      toast.error("Veuillez remplir tous les champs obligatoires");
      return;
    }

    if (editingCompany) {
      setCompanies(
        companies.map((c) =>
          c.id === editingCompany.id
            ? { ...c, ...formCompany }
            : c
        )
      );
      toast.success("Entreprise modifiée avec succès");
    } else {
      const newCompany: TaxiCompany = {
        id: Date.now().toString(),
        ...formCompany,
        vehicles: [],
      };
      setCompanies([...companies, newCompany]);
      toast.success("Entreprise ajoutée avec succès");
    }
    setShowCompanyDialog(false);
  };

  const handleDeleteCompany = (id: string) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer cette entreprise ?")) {
      setCompanies(companies.filter((c) => c.id !== id));
      toast.success("Entreprise supprimée");
    }
  };

  const handleAddVehicle = (company: TaxiCompany) => {
    setSelectedCompany(company);
    setEditingVehicle(null);
    setFormVehicle({
      model: "",
      registration: "",
      titleType: "taxi",
      isTpmr: false,
      adsCommune: "",
      adsPostalCode: "",
      seats: 4,
      departureCity: "",
      departureCityPostalCode: "",
    });
    setShowVehicleDialog(true);
  };

  const handleEditVehicle = (company: TaxiCompany, vehicle: TaxiVehicle) => {
    setSelectedCompany(company);
    setEditingVehicle(vehicle);
    setFormVehicle({
      model: vehicle.model,
      registration: vehicle.registration,
      titleType: vehicle.titleType,
      isTpmr: vehicle.isTpmr,
      adsCommune: vehicle.adsCommune || "",
      adsPostalCode: vehicle.adsPostalCode || "",
      seats: vehicle.seats,
      departureCity: vehicle.departureCity,
      departureCityPostalCode: vehicle.departureCityPostalCode || "",
    });
    setShowVehicleDialog(true);
  };

  const handleSaveVehicle = () => {
    if (!selectedCompany || !formVehicle.model || !formVehicle.registration) {
      toast.error("Veuillez remplir tous les champs obligatoires");
      return;
    }

    setCompanies(
      companies.map((company) => {
        if (company.id === selectedCompany.id) {
          if (editingVehicle) {
            return {
              ...company,
              vehicles: company.vehicles.map((v) =>
                v.id === editingVehicle.id
                  ? { ...v, ...formVehicle }
                  : v
              ),
            };
          } else {
            const newVehicle: TaxiVehicle = {
              id: Date.now().toString(),
              companyId: company.id,
              ...formVehicle,
            };
            return {
              ...company,
              vehicles: [...company.vehicles, newVehicle],
            };
          }
        }
        return company;
      })
    );

    toast.success(
      editingVehicle ? "Véhicule modifié avec succès" : "Véhicule ajouté avec succès"
    );
    setShowVehicleDialog(false);
  };

  const handleDeleteVehicle = (companyId: string, vehicleId: string) => {
    setCompanies(
      companies.map((c) =>
        c.id === companyId
          ? { ...c, vehicles: c.vehicles.filter((v) => v.id !== vehicleId) }
          : c
      )
    );
    toast.success("Véhicule supprimé avec succès");
  };

  const getTitleTypeColor = (type: string) => {
    switch (type) {
      case "taxi":
        return "bg-blue-500/10 text-blue-600 border-blue-500/20";
      case "relais":
        return "bg-purple-500/10 text-purple-600 border-purple-500/20";
      case "loti":
        return "bg-green-500/10 text-green-600 border-green-500/20";
      default:
        return "bg-gray-500/10 text-gray-600 border-gray-500/20";
    }
  };

  const getTitleTypeLabel = (type: string) => {
    switch (type) {
      case "taxi":
        return "Taxi";
      case "relais":
        return "Relais";
      case "loti":
        return "LOTI";
      default:
        return type;
    }
  };

  // Calculate fleet statistics
  const getFleetStats = () => {
    const allVehicles = companies.flatMap(c => c.vehicles);
    
    return {
      seats5: allVehicles.filter(v => v.seats === 5).length,
      seats7: allVehicles.filter(v => v.seats === 7).length,
      seats9: allVehicles.filter(v => v.seats === 9).length,
      tpmr: allVehicles.filter(v => v.isTpmr).length,
      taxi: allVehicles.filter(v => v.titleType === "taxi").length,
      relais: allVehicles.filter(v => v.titleType === "relais").length,
      loti: allVehicles.filter(v => v.titleType === "loti").length,
      total: allVehicles.length,
    };
  };

  const fleetStats = getFleetStats();

  // Calculate company-specific statistics
  const getCompanyStats = (company: TaxiCompany) => {
    const vehicles = company.vehicles;
    
    return {
      seats5: vehicles.filter(v => v.seats === 5).length,
      seats7: vehicles.filter(v => v.seats === 7).length,
      seats9: vehicles.filter(v => v.seats === 9).length,
      tpmr: vehicles.filter(v => v.isTpmr).length,
      taxi: vehicles.filter(v => v.titleType === "taxi").length,
      relais: vehicles.filter(v => v.titleType === "relais").length,
      loti: vehicles.filter(v => v.titleType === "loti").length,
      total: vehicles.length,
    };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-3xl tracking-tight">Gestion des Compagnies de Taxi</h2>
          <p className="text-muted-foreground">
            Gérez vos entreprises et leurs véhicules
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant={viewMode === "list" ? "default" : "outline"}
            onClick={() => setViewMode("list")}
            className="shadow-3d-strong"
          >
            <Building2 className="mr-2 h-4 w-4" />
            Liste
          </Button>
          <Button
            variant={viewMode === "map" ? "default" : "outline"}
            onClick={() => setViewMode("map")}
            className="shadow-3d-strong"
          >
            <Map className="mr-2 h-4 w-4" />
            Carte
          </Button>
          <Button onClick={handleAddCompany} className="shadow-3d-strong">
            <Plus className="mr-2 h-4 w-4" />
            Ajouter une entreprise
          </Button>
          
          {/* User Menu */}
          <UserMenu 
            notificationCount={3}
            userName={organizationName ? "Duncan Cordier" : undefined}
            userEmail={userEmail}
            userRole="admin"
            onMyAccount={() => setCurrentView("my-account")}
            onEditMode={() => setCurrentView("edit-mode")}
            onUserManagement={() => setCurrentView("user-management")}
            onSettings={() => setCurrentView("settings")}
            onHistory={() => setCurrentView("history")}
            onChangeCompany={onBackToOrgs}
            onLogout={onLogout}
          />
        </div>
      </div>

      {/* Conditional View Rendering */}
      <AnimatePresence mode="wait">
        {currentView === "my-account" && (
          <motion.div
            key="my-account"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <MyAccount 
              userEmail={userEmail || "duncan.cordier1@gmail.com"} 
              organizationName={organizationName || "Compagnie de Taxi"} 
            />
          </motion.div>
        )}

        {currentView === "edit-mode" && (
          <motion.div
            key="edit-mode"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <EditMode />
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

        {currentView === "history" && (
          <motion.div
            key="history"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <HistoryManager />
          </motion.div>
        )}

        {currentView === "dashboard" && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Fleet Statistics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4"
            >
              {/* Total */}
              <Card3D>
                <Card className="p-4 text-center shadow-3d-strong border-2 glass-morphism hover:border-primary/50 transition-colors">
                  <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-3d-strong mx-auto w-fit mb-2">
                    <Car className="h-5 w-5 text-white" />
                  </div>
                  <div className="text-2xl mb-1">{fleetStats.total}</div>
                  <div className="text-xs text-muted-foreground">Total</div>
                </Card>
              </Card3D>

              {/* 5 Places */}
              <Card3D>
                <Card className="p-4 text-center shadow-3d-strong border-2 glass-morphism hover:border-green-500/50 transition-colors">
                  <div className="p-3 bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-3d-strong mx-auto w-fit mb-2">
                    <Users className="h-5 w-5 text-white" />
                  </div>
                  <div className="text-2xl mb-1">{fleetStats.seats5}</div>
                  <div className="text-xs text-muted-foreground">5 Places</div>
                </Card>
              </Card3D>

              {/* 7 Places */}
              <Card3D>
                <Card className="p-4 text-center shadow-3d-strong border-2 glass-morphism hover:border-purple-500/50 transition-colors">
                  <div className="p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-3d-strong mx-auto w-fit mb-2">
                    <Users className="h-5 w-5 text-white" />
                  </div>
                  <div className="text-2xl mb-1">{fleetStats.seats7}</div>
                  <div className="text-xs text-muted-foreground">7 Places</div>
                </Card>
              </Card3D>

              {/* 9 Places */}
              <Card3D>
                <Card className="p-4 text-center shadow-3d-strong border-2 glass-morphism hover:border-orange-500/50 transition-colors">
                  <div className="p-3 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-3d-strong mx-auto w-fit mb-2">
                    <Users className="h-5 w-5 text-white" />
                  </div>
                  <div className="text-2xl mb-1">{fleetStats.seats9}</div>
                  <div className="text-xs text-muted-foreground">9 Places</div>
                </Card>
              </Card3D>

              {/* TPMR */}
              <Card3D>
                <Card className="p-4 text-center shadow-3d-strong border-2 glass-morphism hover:border-indigo-500/50 transition-colors">
                  <div className="p-3 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl shadow-3d-strong mx-auto w-fit mb-2">
                    <Users className="h-5 w-5 text-white" />
                  </div>
                  <div className="text-2xl mb-1">{fleetStats.tpmr}</div>
                  <div className="text-xs text-muted-foreground">TPMR</div>
                </Card>
              </Card3D>

              {/* Taxi */}
              <Card3D>
                <Card className="p-4 text-center shadow-3d-strong border-2 glass-morphism hover:border-cyan-500/50 transition-colors">
                  <div className="p-3 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl shadow-3d-strong mx-auto w-fit mb-2">
                    <Car className="h-5 w-5 text-white" />
                  </div>
                  <div className="text-2xl mb-1">{fleetStats.taxi}</div>
                  <div className="text-xs text-muted-foreground">Taxi</div>
                </Card>
              </Card3D>

              {/* Relais */}
              <Card3D>
                <Card className="p-4 text-center shadow-3d-strong border-2 glass-morphism hover:border-pink-500/50 transition-colors">
                  <div className="p-3 bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl shadow-3d-strong mx-auto w-fit mb-2">
                    <Car className="h-5 w-5 text-white" />
                  </div>
                  <div className="text-2xl mb-1">{fleetStats.relais}</div>
                  <div className="text-xs text-muted-foreground">Relais</div>
                </Card>
              </Card3D>

              {/* LOTI */}
              <Card3D>
                <Card className="p-4 text-center shadow-3d-strong border-2 glass-morphism hover:border-teal-500/50 transition-colors">
                  <div className="p-3 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl shadow-3d-strong mx-auto w-fit mb-2">
                    <Car className="h-5 w-5 text-white" />
                  </div>
                  <div className="text-2xl mb-1">{fleetStats.loti}</div>
                  <div className="text-xs text-muted-foreground">LOTI</div>
                </Card>
              </Card3D>
            </motion.div>

            {/* View Toggle */}
            <AnimatePresence mode="wait">
              {viewMode === "list" ? (
                <motion.div
                  key="list"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-6"
                >
                  {/* Companies List */}
                  {companies.map((company, index) => (
                    <motion.div
                      key={company.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card3D>
                        <Card className="p-6 shadow-3d-strong border-2 glass-morphism">
                          {/* Company Header */}
                          <div className="flex items-start justify-between mb-6">
                            <div className="flex items-start gap-4 flex-1">
                              <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-3d-strong">
                                <Building2 className="h-6 w-6 text-white" />
                              </div>
                              <div className="flex-1">
                                <h3 className="text-2xl mb-2">{company.name}</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                                  <div className="flex items-center gap-2 text-muted-foreground">
                                    <MapPin className="h-4 w-4" />
                                    <span>{company.headquarters}</span>
                                  </div>
                                  <div className="flex items-center gap-2 text-muted-foreground">
                                    <FileText className="h-4 w-4" />
                                    <span>SIRET: {company.siret}</span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleEditCompany(company)}
                                className="shadow-3d-strong"
                              >
                                <Edit2 className="h-4 w-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleDeleteCompany(company.id)}
                                className="shadow-3d-strong"
                              >
                                <Trash2 className="h-4 w-4 text-red-600" />
                              </Button>
                            </div>
                          </div>

                          {/* Company Details */}
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                            {/* Contacts */}
                            <div className="p-4 rounded-lg bg-accent/50">
                              <div className="flex items-center gap-2 mb-2">
                                <Users className="h-4 w-4 text-blue-600" />
                                <span className="text-sm font-medium">Contacts</span>
                              </div>
                              <div className="space-y-1">
                                {company.contacts.map((contact, idx) => (
                                  <p key={idx} className="text-sm text-muted-foreground">
                                    {contact}
                                  </p>
                                ))}
                              </div>
                            </div>

                            {/* Phones */}
                            <div className="p-4 rounded-lg bg-accent/50">
                              <div className="flex items-center gap-2 mb-2">
                                <Phone className="h-4 w-4 text-green-600" />
                                <span className="text-sm font-medium">Téléphones</span>
                              </div>
                              <div className="space-y-1">
                                {company.phones.map((phone, idx) => (
                                  <p key={idx} className="text-sm text-muted-foreground">
                                    {phone}
                                  </p>
                                ))}
                              </div>
                            </div>

                            {/* Emails */}
                            <div className="p-4 rounded-lg bg-accent/50">
                              <div className="flex items-center gap-2 mb-2">
                                <Mail className="h-4 w-4 text-purple-600" />
                                <span className="text-sm font-medium">Emails</span>
                              </div>
                              <div className="space-y-1">
                                {company.emails.map((email, idx) => (
                                  <p key={idx} className="text-sm text-muted-foreground truncate">
                                    {email}
                                  </p>
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* Pro Cards */}
                          <div className="mb-6">
                            <div className="flex items-center gap-2 mb-3">
                              <CreditCard className="h-4 w-4 text-orange-600" />
                              <span className="text-sm font-medium">Cartes professionnelles</span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {company.proCards.map((card, idx) => (
                                <Badge key={idx} className="bg-orange-500/10 text-orange-600 border-orange-500/20">
                                  {card.name}: {card.number}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          {/* Company Fleet Statistics */}
                          {company.vehicles.length > 0 && (() => {
                            const stats = getCompanyStats(company);
                            return (
                              <div className="mb-6">
                                <div className="flex items-center gap-2 mb-3">
                                  <Car className="h-4 w-4 text-blue-600" />
                                  <span className="text-sm font-medium">Statistiques de la flotte</span>
                                </div>
                                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-2">
                                  {/* Total */}
                                  <div className="p-3 rounded-lg bg-gradient-to-br from-blue-500/10 to-blue-600/10 border border-blue-500/20 text-center">
                                    <div className="text-lg mb-1">{stats.total}</div>
                                    <div className="text-xs text-muted-foreground">Total</div>
                                  </div>

                                  {/* 5 Places */}
                                  {stats.seats5 > 0 && (
                                    <div className="p-3 rounded-lg bg-gradient-to-br from-green-500/10 to-green-600/10 border border-green-500/20 text-center">
                                      <div className="text-lg mb-1">{stats.seats5}</div>
                                      <div className="text-xs text-muted-foreground">5 places</div>
                                    </div>
                                  )}

                                  {/* 7 Places */}
                                  {stats.seats7 > 0 && (
                                    <div className="p-3 rounded-lg bg-gradient-to-br from-purple-500/10 to-purple-600/10 border border-purple-500/20 text-center">
                                      <div className="text-lg mb-1">{stats.seats7}</div>
                                      <div className="text-xs text-muted-foreground">7 places</div>
                                    </div>
                                  )}

                                  {/* 9 Places */}
                                  {stats.seats9 > 0 && (
                                    <div className="p-3 rounded-lg bg-gradient-to-br from-orange-500/10 to-orange-600/10 border border-orange-500/20 text-center">
                                      <div className="text-lg mb-1">{stats.seats9}</div>
                                      <div className="text-xs text-muted-foreground">9 places</div>
                                    </div>
                                  )}

                                  {/* TPMR */}
                                  {stats.tpmr > 0 && (
                                    <div className="p-3 rounded-lg bg-gradient-to-br from-indigo-500/10 to-indigo-600/10 border border-indigo-500/20 text-center">
                                      <div className="text-lg mb-1">{stats.tpmr}</div>
                                      <div className="text-xs text-muted-foreground">TPMR</div>
                                    </div>
                                  )}

                                  {/* Taxi */}
                                  {stats.taxi > 0 && (
                                    <div className="p-3 rounded-lg bg-gradient-to-br from-cyan-500/10 to-cyan-600/10 border border-cyan-500/20 text-center">
                                      <div className="text-lg mb-1">{stats.taxi}</div>
                                      <div className="text-xs text-muted-foreground">Taxi</div>
                                    </div>
                                  )}

                                  {/* Relais */}
                                  {stats.relais > 0 && (
                                    <div className="p-3 rounded-lg bg-gradient-to-br from-pink-500/10 to-pink-600/10 border border-pink-500/20 text-center">
                                      <div className="text-lg mb-1">{stats.relais}</div>
                                      <div className="text-xs text-muted-foreground">Relais</div>
                                    </div>
                                  )}

                                  {/* LOTI */}
                                  {stats.loti > 0 && (
                                    <div className="p-3 rounded-lg bg-gradient-to-br from-teal-500/10 to-teal-600/10 border border-teal-500/20 text-center">
                                      <div className="text-lg mb-1">{stats.loti}</div>
                                      <div className="text-xs text-muted-foreground">LOTI</div>
                                    </div>
                                  )}
                                </div>
                              </div>
                            );
                          })()}

                          {/* Vehicles */}
                          <div>
                            <div className="flex items-center justify-between mb-3">
                              <div className="flex items-center gap-2">
                                <Car className="h-4 w-4 text-blue-600" />
                                <span className="text-sm font-medium">
                                  Véhicules ({company.vehicles.length})
                                </span>
                              </div>
                              <Button
                                size="sm"
                                onClick={() => handleAddVehicle(company)}
                                className="shadow-3d-strong"
                              >
                                <Plus className="mr-2 h-3 w-3" />
                                Ajouter un véhicule
                              </Button>
                            </div>

                            {company.vehicles.length > 0 ? (
                              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {company.vehicles.map((vehicle) => (
                                  <motion.div
                                    key={vehicle.id}
                                    whileHover={{ scale: 1.02 }}
                                    className="p-4 rounded-lg border bg-card/50 backdrop-blur-sm"
                                  >
                                    <div className="flex items-start justify-between mb-2">
                                      <div className="flex-1">
                                        <p className="font-medium">{vehicle.model}</p>
                                        <p className="text-sm text-muted-foreground">
                                          {vehicle.registration}
                                        </p>
                                      </div>
                                      <div className="flex gap-1">
                                        <Button
                                          size="sm"
                                          variant="ghost"
                                          className="h-7 w-7 p-0"
                                          onClick={() => handleEditVehicle(company, vehicle)}
                                        >
                                          <Edit2 className="h-3 w-3" />
                                        </Button>
                                        <Button
                                          size="sm"
                                          variant="ghost"
                                          className="h-7 w-7 p-0"
                                          onClick={() =>
                                            handleDeleteVehicle(company.id, vehicle.id)
                                          }
                                        >
                                          <Trash2 className="h-3 w-3 text-red-600" />
                                        </Button>
                                      </div>
                                    </div>

                                    <div className="space-y-2">
                                      <div className="flex items-center justify-between">
                                        <Badge className={getTitleTypeColor(vehicle.titleType)}>
                                          {getTitleTypeLabel(vehicle.titleType)}
                                        </Badge>
                                        {vehicle.isTpmr && (
                                          <Badge className="bg-purple-500/10 text-purple-600 border-purple-500/20">
                                            TPMR
                                          </Badge>
                                        )}
                                      </div>

                                      <div className="text-xs space-y-1">
                                        <div className="flex items-center gap-1 text-muted-foreground">
                                          <MapPin className="h-3 w-3" />
                                          <span>{vehicle.departureCity}</span>
                                        </div>
                                        {vehicle.adsCommune && (
                                          <p className="text-muted-foreground">
                                            ADS: {vehicle.adsCommune} ({vehicle.adsPostalCode})
                                          </p>
                                        )}
                                        <p className="text-muted-foreground">
                                          {vehicle.seats} places
                                        </p>
                                      </div>
                                    </div>
                                  </motion.div>
                                ))}
                              </div>
                            ) : (
                              <p className="text-sm text-muted-foreground text-center py-4">
                                Aucun véhicule enregistré
                              </p>
                            )}
                          </div>
                        </Card>
                      </Card3D>
                    </motion.div>
                  ))}

                  {companies.length === 0 && (
                    <Card3D>
                      <Card className="p-12 text-center shadow-3d-strong">
                        <Building2 className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                        <p className="text-muted-foreground mb-4">
                          Aucune entreprise enregistrée
                        </p>
                        <Button onClick={handleAddCompany}>
                          <Plus className="mr-2 h-4 w-4" />
                          Ajouter votre première entreprise
                        </Button>
                      </Card>
                    </Card3D>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="map"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <TaxiFleetMap companies={companies} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Company Dialog */}
      <Dialog open={showCompanyDialog} onOpenChange={setShowCompanyDialog}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto shadow-3d-strong">
          <DialogHeader>
            <DialogTitle>
              {editingCompany ? "Modifier l'entreprise" : "Ajouter une entreprise"}
            </DialogTitle>
            <DialogDescription>
              {editingCompany 
                ? "Modifiez les informations de l'entreprise de taxi" 
                : "Remplissez les informations pour créer une nouvelle entreprise de taxi"}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nom de l'entreprise *</Label>
              <Input
                id="name"
                value={formCompany.name}
                onChange={(e) =>
                  setFormCompany({ ...formCompany, name: e.target.value })
                }
                placeholder="Taxi Parisien Pro"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="headquarters">Siège social *</Label>
              <Input
                id="headquarters"
                value={formCompany.headquarters}
                onChange={(e) =>
                  setFormCompany({ ...formCompany, headquarters: e.target.value })
                }
                placeholder="15 Avenue des Champs-Élysées, 75008 Paris"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="siret">Numéro SIRET *</Label>
              <Input
                id="siret"
                value={formCompany.siret}
                onChange={(e) =>
                  setFormCompany({ ...formCompany, siret: e.target.value })
                }
                placeholder="123 456 789 00012"
              />
            </div>

            <div className="space-y-2">
              <Label>Contacts</Label>
              {formCompany.contacts.map((contact, idx) => (
                <div key={idx} className="flex gap-2">
                  <Input
                    value={contact}
                    onChange={(e) => {
                      const newContacts = [...formCompany.contacts];
                      newContacts[idx] = e.target.value;
                      setFormCompany({ ...formCompany, contacts: newContacts });
                    }}
                    placeholder="Jean Dupont"
                  />
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      const newContacts = formCompany.contacts.filter(
                        (_, i) => i !== idx
                      );
                      setFormCompany({ ...formCompany, contacts: newContacts });
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  setFormCompany({
                    ...formCompany,
                    contacts: [...formCompany.contacts, ""],
                  })
                }
              >
                <Plus className="mr-2 h-4 w-4" />
                Ajouter un contact
              </Button>
            </div>

            <div className="space-y-2">
              <Label>Téléphones</Label>
              {formCompany.phones.map((phone, idx) => (
                <div key={idx} className="flex gap-2">
                  <Input
                    value={phone}
                    onChange={(e) => {
                      const newPhones = [...formCompany.phones];
                      newPhones[idx] = e.target.value;
                      setFormCompany({ ...formCompany, phones: newPhones });
                    }}
                    placeholder="01 23 45 67 89"
                  />
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      const newPhones = formCompany.phones.filter((_, i) => i !== idx);
                      setFormCompany({ ...formCompany, phones: newPhones });
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  setFormCompany({
                    ...formCompany,
                    phones: [...formCompany.phones, ""],
                  })
                }
              >
                <Plus className="mr-2 h-4 w-4" />
                Ajouter un téléphone
              </Button>
            </div>

            <div className="space-y-2">
              <Label>Emails</Label>
              {formCompany.emails.map((email, idx) => (
                <div key={idx} className="flex gap-2">
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      const newEmails = [...formCompany.emails];
                      newEmails[idx] = e.target.value;
                      setFormCompany({ ...formCompany, emails: newEmails });
                    }}
                    placeholder="contact@entreprise.fr"
                  />
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      const newEmails = formCompany.emails.filter((_, i) => i !== idx);
                      setFormCompany({ ...formCompany, emails: newEmails });
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  setFormCompany({
                    ...formCompany,
                    emails: [...formCompany.emails, ""],
                  })
                }
              >
                <Plus className="mr-2 h-4 w-4" />
                Ajouter un email
              </Button>
            </div>

            <div className="space-y-2">
              <Label>Cartes professionnelles</Label>
              {formCompany.proCards.map((card, idx) => (
                <div key={idx} className="flex gap-2">
                  <Input
                    value={card.name}
                    onChange={(e) => {
                      const newCards = [...formCompany.proCards];
                      newCards[idx].name = e.target.value;
                      setFormCompany({ ...formCompany, proCards: newCards });
                    }}
                    placeholder="Nom"
                    className="flex-1"
                  />
                  <Input
                    value={card.number}
                    onChange={(e) => {
                      const newCards = [...formCompany.proCards];
                      newCards[idx].number = e.target.value;
                      setFormCompany({ ...formCompany, proCards: newCards });
                    }}
                    placeholder="Numéro carte"
                    className="flex-1"
                  />
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      const newCards = formCompany.proCards.filter((_, i) => i !== idx);
                      setFormCompany({ ...formCompany, proCards: newCards });
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  setFormCompany({
                    ...formCompany,
                    proCards: [...formCompany.proCards, { name: "", number: "" }],
                  })
                }
              >
                <Plus className="mr-2 h-4 w-4" />
                Ajouter une carte pro
              </Button>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCompanyDialog(false)}>
              Annuler
            </Button>
            <Button onClick={handleSaveCompany}>Enregistrer</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Vehicle Dialog */}
      <Dialog open={showVehicleDialog} onOpenChange={setShowVehicleDialog}>
        <DialogContent className="max-w-2xl shadow-3d-strong">
          <DialogHeader>
            <DialogTitle>
              {editingVehicle ? "Modifier le véhicule" : "Ajouter un véhicule"}
            </DialogTitle>
            <DialogDescription>
              {editingVehicle 
                ? "Modifiez les informations du véhicule de taxi" 
                : "Remplissez les informations pour ajouter un nouveau véhicule"}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="model">Modèle *</Label>
                <Input
                  id="model"
                  value={formVehicle.model}
                  onChange={(e) =>
                    setFormVehicle({ ...formVehicle, model: e.target.value })
                  }
                  placeholder="Mercedes Classe E"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="registration">Immatriculation *</Label>
                <Input
                  id="registration"
                  value={formVehicle.registration}
                  onChange={(e) =>
                    setFormVehicle({ ...formVehicle, registration: e.target.value })
                  }
                  placeholder="AB-123-CD"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="titleType">Type de titre *</Label>
                <select
                  id="titleType"
                  value={formVehicle.titleType}
                  onChange={(e) =>
                    setFormVehicle({
                      ...formVehicle,
                      titleType: e.target.value as "relais" | "taxi" | "loti",
                    })
                  }
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="taxi">Taxi</option>
                  <option value="relais">Relais</option>
                  <option value="loti">LOTI</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="seats">Nombre de places *</Label>
                <Input
                  id="seats"
                  type="number"
                  value={formVehicle.seats}
                  onChange={(e) =>
                    setFormVehicle({
                      ...formVehicle,
                      seats: parseInt(e.target.value) || 4,
                    })
                  }
                  min="2"
                  max="9"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="isTpmr"
                checked={formVehicle.isTpmr}
                onChange={(e) =>
                  setFormVehicle({ ...formVehicle, isTpmr: e.target.checked })
                }
                className="h-4 w-4"
              />
              <Label htmlFor="isTpmr" className="cursor-pointer">
                Véhicule TPMR
              </Label>
            </div>

            {(formVehicle.titleType === "taxi" ||
              formVehicle.titleType === "relais") && (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="adsCommune">Commune ADS</Label>
                  <Input
                    id="adsCommune"
                    value={formVehicle.adsCommune}
                    onChange={(e) =>
                      setFormVehicle({ ...formVehicle, adsCommune: e.target.value })
                    }
                    placeholder="Paris"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="adsPostalCode">Code postal ADS</Label>
                  <Input
                    id="adsPostalCode"
                    value={formVehicle.adsPostalCode}
                    onChange={(e) =>
                      setFormVehicle({
                        ...formVehicle,
                        adsPostalCode: e.target.value,
                      })
                    }
                    placeholder="75008"
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="departureCity">Ville de départ *</Label>
              <Input
                id="departureCity"
                value={formVehicle.departureCity}
                onChange={(e) =>
                  setFormVehicle({ ...formVehicle, departureCity: e.target.value })
                }
                placeholder="Paris"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="departureCityPostalCode">Code postal de départ</Label>
              <Input
                id="departureCityPostalCode"
                value={formVehicle.departureCityPostalCode}
                onChange={(e) =>
                  setFormVehicle({
                    ...formVehicle,
                    departureCityPostalCode: e.target.value,
                  })
                }
                placeholder="75008"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowVehicleDialog(false)}>
              Annuler
            </Button>
            <Button onClick={handleSaveVehicle}>Enregistrer</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}