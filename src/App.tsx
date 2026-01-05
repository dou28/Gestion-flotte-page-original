import { useState } from "react";
import { LoginPage } from "./components/LoginPage";
import { SelectOrgPage } from "./components/SelectOrgPage";
import { UpdatePasswordPage } from "./components/UpdatePasswordPage";
import { ForgotPasswordPage } from "./components/ForgotPasswordPage";
import { Dashboard } from "./components/Dashboard";
import { MechanicDashboard } from "./components/MechanicDashboard";
import { GarageDashboardWithDocuments } from "./components/GarageDashboardWithDocuments";
import { BudgetDashboardWithDocuments } from "./components/BudgetDashboardWithDocuments";
import { TaxiFleetDashboardWithDocuments } from "./components/TaxiFleetDashboardWithDocuments";
import { OrganizationTypeSelector, OrganizationType } from "./components/OrganizationTypeSelector";
import { ClientProvider } from "./components/ClientContext";
import { Toaster } from "./components/ui/sonner";
import { HistoryProvider, useHistory } from "./contexts/HistoryContext";

type AppView = "login" | "select-org" | "select-org-type" | "dashboard" | "update-password" | "forgot-password";

interface User {
  email: string;
  needsPasswordUpdate?: boolean;
}

interface Organization {
  id: string;
  name: string;
  role: "admin" | "member" | "creator";
  type: OrganizationType;
}

export interface HistoryEntry {
  id: string;
  action: "add" | "edit" | "delete";
  targetType: "user" | "organization";
  timestamp: Date;
  performedBy: string;
  targetUser: string;
  details: string;
  previousData?: any;
  newData?: any;
}

function AppContent() {
  const { addHistoryEntry } = useHistory();
  const [currentView, setCurrentView] = useState<AppView>("login");
  const [user, setUser] = useState<User | null>(null);
  const [selectedOrg, setSelectedOrg] = useState<Organization | null>(null);
  const [selectedOrgType, setSelectedOrgType] = useState<OrganizationType | null>(null);
  const [organizations, setOrganizations] = useState<Organization[]>([
    { id: "1", name: "Transport Express", role: "admin", type: "fleet" },
    { id: "2", name: "Auto Réparation Pro", role: "member", type: "mechanic" },
    { id: "3", name: "MonBudget Entreprise", role: "creator", type: "budget" },
    { id: "4", name: "Taxi Parisien", role: "admin", type: "taxi-fleet" },
  ]);

  const handleLogin = (email: string, password: string) => {
    const newUser: User = {
      email,
      needsPasswordUpdate: false, // Simuler si besoin de mise à jour
    };
    setUser(newUser);
    
    if (newUser.needsPasswordUpdate) {
      setCurrentView("update-password");
    } else {
      setCurrentView("select-org");
    }
  };

  const handleSelectOrg = (org: Organization) => {
    setSelectedOrg(org);
    setSelectedOrgType(org.type);
    setCurrentView("dashboard");
  };

  const handlePasswordUpdate = (password: string) => {
    setCurrentView("select-org");
  };

  const handleLogout = () => {
    setUser(null);
    setSelectedOrg(null);
    setSelectedOrgType(null);
    setCurrentView("login");
  };

  const handleForgotPassword = () => {
    setCurrentView("forgot-password");
  };

  const handleBackToLogin = () => {
    setCurrentView("login");
  };

  const handleBackToSelectOrg = () => {
    setSelectedOrg(null);
    setSelectedOrgType(null);
    setCurrentView("select-org");
  };

  const handleCreateOrg = (newOrg: Organization) => {
    setOrganizations([...organizations, newOrg]);
    
    // Obtenir le label du type d'entreprise
    const getOrgTypeLabel = (type: OrganizationType) => {
      switch (type) {
        case "fleet": return "Gestion de Flotte";
        case "multi-management": return "Gestion Multi";
        case "mechanic": return "Mécanique et Carrosserie";
        case "budget": return "Gestion Budgétaire";
        case "taxi-fleet": return "Flotte de Taxi";
        default: return "Entreprise";
      }
    };

    addHistoryEntry({
      action: "add",
      targetType: "organization",
      performedBy: "Duncan Cordier",
      targetUser: newOrg.name,
      details: `Création d'une nouvelle entreprise de type ${getOrgTypeLabel(newOrg.type)}`,
      newData: {
        name: newOrg.name,
        type: getOrgTypeLabel(newOrg.type),
      },
    });
  };

  const handleDeleteOrg = (orgId: string) => {
    const deletedOrg = organizations.find(org => org.id === orgId);
    setOrganizations(organizations.filter(org => org.id !== orgId));
    
    if (deletedOrg) {
      const getOrgTypeLabel = (type: OrganizationType) => {
        switch (type) {
          case "fleet": return "Gestion de Flotte";
          case "multi-management": return "Gestion Multi";
          case "mechanic": return "Mécanique et Carrosserie";
          case "budget": return "Gestion Budgétaire";
          case "taxi-fleet": return "Flotte de Taxi";
          default: return "Entreprise";
        }
      };

      addHistoryEntry({
        action: "delete",
        targetType: "organization",
        performedBy: "Duncan Cordier",
        targetUser: deletedOrg.name,
        details: "Suppression de l'entreprise",
        previousData: {
          id: deletedOrg.id,
          name: deletedOrg.name,
          type: getOrgTypeLabel(deletedOrg.type),
          role: deletedOrg.role,
        },
      });
    }
  };

  const handleUpdateOrg = (orgId: string, newName: string) => {
    const updatedOrg = organizations.find(org => org.id === orgId);
    setOrganizations(organizations.map(org => 
      org.id === orgId ? { ...org, name: newName } : org
    ));
    
    if (updatedOrg) {
      addHistoryEntry({
        action: "edit",
        targetType: "organization",
        performedBy: "Duncan Cordier",
        targetUser: newName,
        details: "Modification du nom de l'entreprise",
        previousData: {
          name: updatedOrg.name,
        },
        newData: {
          name: newName,
        },
      });
    }
  };

  const handleRestoreOrg = (org: Organization) => {
    // Vérifier si l'organisation n'existe pas déjà
    const exists = organizations.some(o => o.id === org.id);
    if (!exists) {
      setOrganizations([...organizations, org]);
    }
  };

  const renderDashboard = () => {
    if (!selectedOrgType || !user || !selectedOrg) return null;

    switch (selectedOrgType) {
      case "fleet":
        return (
          <Dashboard
            organizationName={selectedOrg.name}
            userEmail={user.email}
            onLogout={handleLogout}
            onBackToOrgs={handleBackToSelectOrg}
          />
        );
      case "mechanic":
        return (
          <ClientProvider>
            <MechanicDashboard
              organizationName={selectedOrg.name}
              userEmail={user.email}
              onLogout={handleLogout}
              onBackToOrgs={handleBackToSelectOrg}
            />
          </ClientProvider>
        );
      case "budget":
        return (
          <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
            <div className="container mx-auto px-4 py-6">
              <BudgetDashboardWithDocuments 
                organizationName={selectedOrg.name}
                userEmail={user.email}
                onLogout={handleLogout}
                onBackToOrgs={handleBackToSelectOrg}
              />
            </div>
          </div>
        );
      case "taxi-fleet":
        return (
          <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
            <div className="container mx-auto px-4 py-6">
              <TaxiFleetDashboardWithDocuments 
                organizationName={selectedOrg.name}
                userEmail={user.email}
                onLogout={handleLogout}
                onBackToOrgs={handleBackToSelectOrg}
              />
            </div>
          </div>
        );
      case "multi-management":
        // Type réservé aux admins - affiche le dashboard standard avec panneau de gestion
        return (
          <Dashboard
            organizationName={selectedOrg.name}
            userEmail={user.email}
            userRole="admin"
            onLogout={handleLogout}
            onBackToOrgs={handleBackToSelectOrg}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="size-full">
      {currentView === "login" && (
        <LoginPage
          onLogin={handleLogin}
          onForgotPassword={handleForgotPassword}
        />
      )}

      {currentView === "forgot-password" && (
        <ForgotPasswordPage onBack={handleBackToLogin} />
      )}

      {currentView === "update-password" && (
        <UpdatePasswordPage onUpdate={handlePasswordUpdate} />
      )}

      {currentView === "select-org" && user && (
        <SelectOrgPage
          organizations={organizations}
          onSelect={handleSelectOrg}
          onCreateOrg={handleCreateOrg}
          onDeleteOrg={handleDeleteOrg}
          onUpdateOrg={handleUpdateOrg}
          onRestoreOrg={handleRestoreOrg}
          isLoading={false}
        />
      )}

      {currentView === "dashboard" && renderDashboard()}

      <Toaster position="top-right" />
    </div>
  );
}

export default function App() {
  return (
    <HistoryProvider>
      <AppContent />
    </HistoryProvider>
  );
}