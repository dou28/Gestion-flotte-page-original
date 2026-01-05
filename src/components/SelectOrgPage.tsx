import { motion } from "motion/react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Building2, PlusCircle, Users, Loader2, Car, Wrench, Wallet, Edit3, Trash2, Shield, Settings } from "lucide-react";
import { Button } from "./ui/button";
import { Card3D } from "./Card3D";
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { toast } from "sonner@2.0.3";
import { OrganizationType } from "./OrganizationTypeSelector";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { CompanyAccessManager } from "./CompanyAccessManager";
import { CompanyAccessManagerSimple } from "./CompanyAccessManager_Simple";

interface Organization {
  id: string;
  name: string;
  role: "admin" | "member" | "creator";
  type: OrganizationType;
}

interface SelectOrgPageProps {
  organizations: Organization[];
  onSelect: (org: Organization) => void;
  isLoading?: boolean;
  onCreateOrg?: (org: Organization) => void;
  onDeleteOrg?: (orgId: string) => void;
  onUpdateOrg?: (orgId: string, newName: string) => void;
  onRestoreOrg?: (org: Organization) => void;
}

const getOrgTypeIcon = (type: OrganizationType) => {
  switch (type) {
    case "fleet":
      return Car;
    case "multi-management":
      return Building2;
    case "mechanic":
      return Wrench;
    case "budget":
      return Wallet;
    case "taxi-fleet":
      return Car;
    default:
      return Building2;
  }
};

const getOrgTypeLabel = (type: OrganizationType) => {
  switch (type) {
    case "fleet":
      return "Gestion de Flotte";
    case "multi-management":
      return "Gestion Multi";
    case "mechanic":
      return "Mécanique et Carrosserie";
    case "budget":
      return "Gestion Budgétaire";
    case "taxi-fleet":
      return "Flotte de Taxi";
    default:
      return "Entreprise";
  }
};

const getOrgTypeColor = (type: OrganizationType) => {
  switch (type) {
    case "fleet":
      return "from-blue-500 to-blue-600";
    case "multi-management":
      return "from-gray-500 to-gray-600";
    case "mechanic":
      return "from-orange-500 to-orange-600";
    case "budget":
      return "from-green-500 to-green-600";
    case "taxi-fleet":
      return "from-red-500 to-red-600";
    default:
      return "from-purple-500 to-purple-600";
  }
};

export function SelectOrgPage({ organizations, onSelect, isLoading, onCreateOrg, onDeleteOrg, onUpdateOrg, onRestoreOrg }: SelectOrgPageProps) {
  const [showCreate, setShowCreate] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [showManageAccess, setShowManageAccess] = useState(false);
  const [showEditOrg, setShowEditOrg] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [selectedOrg, setSelectedOrg] = useState<Organization | null>(null);
  const [newOrgName, setNewOrgName] = useState("");
  const [newOrgType, setNewOrgType] = useState<OrganizationType>("entreprise");
  const [editOrgName, setEditOrgName] = useState("");

  const handleManageAccess = (e: React.MouseEvent, org: Organization) => {
    e.stopPropagation();
    setSelectedOrg(org);
    setShowManageAccess(true); // Ouvre directement le panneau de gestion des accès
  };

  const handleAdminPanel = (e: React.MouseEvent, org: Organization) => {
    e.stopPropagation();
    setSelectedOrg(org);
    setShowAdminPanel(true);
  };

  const handleEditOrg = (e: React.MouseEvent, org: Organization) => {
    e.stopPropagation();
    setSelectedOrg(org);
    setEditOrgName(org.name);
    setShowEditOrg(true);
  };

  const handleDeleteOrg = (e: React.MouseEvent, org: Organization) => {
    e.stopPropagation();
    setSelectedOrg(org);
    setShowDeleteConfirm(true);
  };

  const handleSaveEdit = () => {
    if (editOrgName.trim() && selectedOrg && onUpdateOrg) {
      // Ici vous mettriez la logique pour sauvegarder le changement
      onUpdateOrg(selectedOrg.id, editOrgName);
      toast.success(`Entreprise renommée en "${editOrgName}"`);
      setShowEditOrg(false);
      setEditOrgName("");
    }
  };

  const handleConfirmDelete = () => {
    if (selectedOrg && onDeleteOrg) {
      // Ici vous mettriez la logique pour supprimer l'organisation
      onDeleteOrg(selectedOrg.id);
      toast.success(`Entreprise "${selectedOrg.name}" supprimée`);
      setShowDeleteConfirm(false);
    }
  };

  const handleCreateOrg = () => {
    if (newOrgName.trim() && onCreateOrg) {
      const newOrg: Organization = {
        id: `org-${Date.now()}`,
        name: newOrgName,
        role: "creator",
        type: newOrgType,
      };
      
      onCreateOrg(newOrg);
      toast.success(`Entreprise "${newOrgName}" créée avec succès`);
      setNewOrgName("");
      setNewOrgType("entreprise");
      setShowCreate(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        >
          <Loader2 className="h-12 w-12 text-primary" />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Fond animé */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/5 to-secondary/10" />
      
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-5xl space-y-8 relative z-10"
      >
        <motion.div
          className="text-center space-y-3"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-center gap-4">
            <h1 className="text-4xl tracking-tight">Bienvenue</h1>
            {organizations.some((org) => org.role === "admin") && (
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="shadow-3d-strong glass-morphism"
                  onClick={() => {
                    const adminOrg = organizations.find((org) => org.role === "admin");
                    if (adminOrg) {
                      setSelectedOrg(adminOrg);
                      setShowAdminPanel(true);
                    }
                  }}
                >
                  <Shield className="mr-2 h-5 w-5" />
                  Panneau d'administration
                </Button>
              </motion.div>
            )}
          </div>
          <p className="text-muted-foreground text-lg">
            Veuillez sélectionner une entreprise pour accéder à votre espace
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {organizations.map((org, index) => (
            <motion.div
              key={org.id}
              initial={{ opacity: 0, y: 20, rotateX: -20 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card3D>
                <Card
                  className="cursor-pointer hover:border-primary transition-all shadow-3d-strong hover:glow-effect-strong group overflow-hidden"
                  onClick={() => onSelect(org)}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
                    <CardTitle className="text-lg truncate pr-4">
                      {org.name}
                    </CardTitle>
                    <div className="flex items-center gap-2">
                      {(org.role === "admin" || org.role === "creator") && (
                        <>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={(e) => handleEditOrg(e, org)}
                            className="p-1.5 rounded-md hover:bg-accent transition-colors"
                          >
                            <Edit3 className="h-4 w-4 text-muted-foreground hover:text-primary transition-colors" />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={(e) => handleDeleteOrg(e, org)}
                            className="p-1.5 rounded-md hover:bg-accent transition-colors"
                          >
                            <Trash2 className="h-4 w-4 text-muted-foreground hover:text-destructive transition-colors" />
                          </motion.button>
                        </>
                      )}
                      <motion.div
                        whileHover={{ rotate: 360, scale: 1.2 }}
                        transition={{ duration: 0.6 }}
                      >
                        <Building2 className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors" />
                      </motion.div>
                    </div>
                  </CardHeader>

                  <CardContent className="relative z-10">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary/10 backdrop-blur-sm">
                        <span className="text-sm">
                          Rôle: <span className="font-medium">
                            {org.role === "admin" ? "Administrateur" : org.role === "creator" ? "Créateur" : "Membre"}
                          </span>
                        </span>
                      </div>

                      {(org.role === "admin" || org.role === "creator") && (
                        <motion.div
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-full shadow-3d-strong"
                            onClick={(e) => handleManageAccess(e, org)}
                          >
                            <Users className="mr-2 h-4 w-4" />
                            Gérer les accès
                          </Button>
                        </motion.div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Card3D>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 20, rotateX: -20 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ delay: organizations.length * 0.1 }}
          >
            <Card3D>
              <Card
                className="cursor-pointer border-dashed border-2 hover:border-primary transition-all flex flex-col items-center justify-center min-h-[200px] shadow-3d-strong hover:glow-effect-strong group"
                onClick={() => setShowCreate(true)}
              >
                <motion.div
                  className="flex flex-col items-center gap-4 text-muted-foreground group-hover:text-primary transition-colors"
                  whileHover={{ scale: 1.1 }}
                >
                  <motion.div
                    whileHover={{ rotate: 90 }}
                    transition={{ duration: 0.3 }}
                  >
                    <PlusCircle className="h-12 w-12" />
                  </motion.div>
                  <span className="font-medium">Créer une entreprise</span>
                </motion.div>
              </Card>
            </Card3D>
          </motion.div>
        </div>
      </motion.div>

      {/* Dialog Create Organization */}
      <Dialog open={showCreate} onOpenChange={setShowCreate}>
        <DialogContent className="shadow-3d-strong">
          <DialogHeader>
            <DialogTitle>Créer une nouvelle entreprise</DialogTitle>
            <DialogDescription>
              Entrez le nom de votre entreprise pour commencer
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="orgName">Nom de l'entreprise</Label>
              <Input
                id="orgName"
                placeholder="Ex: Transport Express"
                value={newOrgName}
                onChange={(e) => setNewOrgName(e.target.value)}
                className="shadow-3d-strong"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="type">Type d'entreprise *</Label>
              <Select value={newOrgType} onValueChange={setNewOrgType}>
                <SelectTrigger>
                  <SelectValue placeholder="Choisissez un type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="entreprise">Entreprise</SelectItem>
                  <SelectItem value="fleet">Gestion de Flotte</SelectItem>
                  <SelectItem value="mechanic">Mécanique et Carrosserie</SelectItem>
                  <SelectItem value="budget">Gestion Budgétaire</SelectItem>
                  <SelectItem value="taxi-fleet">Flotte de Taxi</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreate(false)}>
              Annuler
            </Button>
            <Button onClick={handleCreateOrg} disabled={!newOrgName.trim()}>
              Créer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialog Admin Panel */}
      <Dialog open={showAdminPanel} onOpenChange={setShowAdminPanel}>
        <DialogContent className="shadow-3d-strong !max-w-[96vw] w-[96vw] !max-h-[96vh] h-[96vh] overflow-y-auto p-8">
          <DialogHeader>
            <DialogTitle>Panneau d'administration</DialogTitle>
            <DialogDescription>
              Tableau de bord des utilisateurs de {selectedOrg?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 flex-1 overflow-auto">
            {selectedOrg && (
              <CompanyAccessManager
                companyName={selectedOrg.name}
                companyId={selectedOrg.id}
                currentUserRole={selectedOrg.role}
                onRestoreOrg={onRestoreOrg}
              />
            )}
          </div>
          <DialogFooter>
            <Button onClick={() => setShowAdminPanel(false)}>Fermer</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialog Manage Access */}
      <Dialog open={showManageAccess} onOpenChange={setShowManageAccess}>
        <DialogContent className="shadow-3d-strong !max-w-[90vw] w-[90vw] !max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Accès - {selectedOrg?.name}</DialogTitle>
            <DialogDescription>
              Gérez les utilisateurs et leurs accès pour cette entreprise
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            {selectedOrg && (
              <CompanyAccessManagerSimple
                currentUserRole={selectedOrg.role}
                companyName={selectedOrg.name}
                companyId={selectedOrg.id}
              />
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Dialog Edit Organization */}
      <Dialog open={showEditOrg} onOpenChange={setShowEditOrg}>
        <DialogContent className="shadow-3d-strong">
          <DialogHeader>
            <DialogTitle>Modifier l'entreprise</DialogTitle>
            <DialogDescription>
              Modifiez le nom de votre entreprise
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="orgName">Nom de l'entreprise</Label>
              <Input
                id="orgName"
                placeholder="Ex: Transport Express"
                value={editOrgName}
                onChange={(e) => setEditOrgName(e.target.value)}
                className="shadow-3d-strong"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditOrg(false)}>
              Annuler
            </Button>
            <Button onClick={handleSaveEdit} disabled={!editOrgName.trim()}>
              Sauvegarder
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialog Delete Organization */}
      <Dialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
        <DialogContent className="shadow-3d-strong">
          <DialogHeader>
            <DialogTitle>Supprimer l'entreprise</DialogTitle>
            <DialogDescription>
              Êtes-vous sûr de vouloir supprimer cette entreprise ?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteConfirm(false)}>
              Annuler
            </Button>
            <Button onClick={handleConfirmDelete} className="bg-red-500 hover:bg-red-600">
              Supprimer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}