import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Users,
  Plus,
  Search,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  X,
  User,
  Calendar,
  Phone,
  Mail,
  CreditCard,
  FileText,
  Stethoscope,
  Shield,
  GraduationCap,
} from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Card3D } from "./Card3D";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Label } from "./ui/label";
import { toast } from "sonner@2.0.3";

interface Driver {
  id: string;
  nom: string;
  prenom: string;
  tel: string;
  email: string;
  statut: "Disponible" | "En route" | "En congé" | "Indisponible";
  vehicule?: string;
  dateEntree: string; // Date d'entrée dans l'entreprise
  // Nouvelles informations
  visite_medicale: string; // Date de la prochaine visite médicale
  visite_sistel: string; // Date de la prochaine visite SISTEL
  isTaxi: boolean; // Est-ce un chauffeur de taxi ?
  fco_date?: string; // Date de validité de la FCO (Formation Continue Obligatoire)
  carte_pro_numero?: string; // Numéro de la carte professionnelle
  carte_pro_validite?: string; // Date de validité de la carte pro
}

export function DriversManager() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddDriver, setShowAddDriver] = useState(false);
  const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);
  const [newDriver, setNewDriver] = useState<Partial<Driver>>({
    statut: "Disponible",
  });

  const [drivers, setDrivers] = useState<Driver[]>([
    {
      id: "1",
      nom: "Dupont",
      prenom: "Jean",
      tel: "06 12 34 56 78",
      email: "j.dupont@fleet.com",
      statut: "Disponible",
      vehicule: "ABC-123-FR",
      dateEntree: "2020-01-15",
      visite_medicale: "2026-03-15",
      visite_sistel: "2026-02-20",
      isTaxi: false,
    },
    {
      id: "2",
      nom: "Martin",
      prenom: "Marie",
      tel: "06 98 76 54 32",
      email: "m.martin@fleet.com",
      statut: "En congé",
      vehicule: "XYZ-456-FR",
      dateEntree: "2018-05-20",
      visite_medicale: "2026-04-10",
      visite_sistel: "2026-03-05",
      isTaxi: true,
      fco_date: "2026-06-30",
      carte_pro_numero: "T-75-2024-12345",
      carte_pro_validite: "2029-12-31",
    },
    {
      id: "3",
      nom: "Durand",
      prenom: "Pierre",
      tel: "06 55 44 33 22",
      email: "p.durand@fleet.com",
      statut: "En route",
      vehicule: "DEF-789-FR",
      dateEntree: "2021-08-10",
      visite_medicale: "2026-05-20",
      visite_sistel: "2026-04-15",
      isTaxi: true,
      fco_date: "2026-08-15",
      carte_pro_numero: "T-75-2023-67890",
      carte_pro_validite: "2028-11-30",
    },
  ]);

  const filteredDrivers = drivers.filter((driver) => {
    const searchStr = searchQuery.toLowerCase();
    return (
      driver.nom.toLowerCase().includes(searchStr) ||
      driver.prenom.toLowerCase().includes(searchStr) ||
      driver.email.toLowerCase().includes(searchStr) ||
      driver.vehicule?.toLowerCase().includes(searchStr)
    );
  });

  const handleAddDriver = () => {
    if (newDriver.nom && newDriver.prenom && newDriver.email) {
      const driver: Driver = {
        id: String(drivers.length + 1),
        nom: newDriver.nom,
        prenom: newDriver.prenom,
        tel: newDriver.tel || "",
        email: newDriver.email,
        statut: newDriver.statut || "Disponible",
        vehicule: newDriver.vehicule,
        dateEntree: newDriver.dateEntree || "",
        visite_medicale: newDriver.visite_medicale || "",
        visite_sistel: newDriver.visite_sistel || "",
        isTaxi: newDriver.isTaxi || false,
        fco_date: newDriver.fco_date,
        carte_pro_numero: newDriver.carte_pro_numero,
        carte_pro_validite: newDriver.carte_pro_validite,
      };
      setDrivers([...drivers, driver]);
      setNewDriver({ statut: "Disponible" });
      setShowAddDriver(false);
      toast.success("Chauffeur ajouté avec succès");
    }
  };

  const handleDeleteDriver = (id: string) => {
    setDrivers(drivers.filter((d) => d.id !== id));
    toast.success("Chauffeur supprimé");
  };

  const getStatusColor = (statut: Driver["statut"]) => {
    switch (statut) {
      case "Disponible":
        return "bg-green-500/10 text-green-600 border-green-500/20";
      case "En route":
        return "bg-blue-500/10 text-blue-600 border-blue-500/20";
      case "En congé":
        return "bg-orange-500/10 text-orange-600 border-orange-500/20";
      case "Indisponible":
        return "bg-red-500/10 text-red-600 border-red-500/20";
      default:
        return "";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl tracking-tight">Chauffeurs</h2>
          <p className="text-muted-foreground">Gérez votre équipe de chauffeurs</p>
        </div>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            className="shadow-3d-strong hover:glow-effect-strong"
            onClick={() => setShowAddDriver(true)}
          >
            <Plus className="mr-2 h-4 w-4" />
            Ajouter un chauffeur
          </Button>
        </motion.div>
      </div>

      {/* Search Bar */}
      <Card className="p-4 shadow-3d-strong glass-morphism border-2">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Rechercher par nom, email, véhicule..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 shadow-3d-strong"
          />
        </div>
      </Card>

      {/* Drivers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDrivers.map((driver, index) => (
          <motion.div
            key={driver.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card3D intensity="medium">
              <Card className="overflow-hidden shadow-3d-strong border-2 hover:glow-effect-strong transition-all group">
                {/* Header */}
                <div className="relative h-24 overflow-hidden bg-gradient-to-br from-green-500 to-green-600">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute top-3 right-3">
                    <Badge variant="outline" className={`${getStatusColor(driver.statut)} backdrop-blur-sm`}>
                      {driver.statut}
                    </Badge>
                  </div>
                  {driver.isTaxi && (
                    <div className="absolute top-3 left-3">
                      <Badge className="bg-yellow-500/90 text-yellow-900 backdrop-blur-sm">
                        🚕 Taxi
                      </Badge>
                    </div>
                  )}
                  <div className="absolute bottom-3 left-3 flex items-center gap-2">
                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white">
                      <User className="h-6 w-6" />
                    </div>
                    <div className="text-white">
                      <h3 className="font-medium">{driver.prenom} {driver.nom}</h3>
                      <p className="text-xs text-white/90">
                        Depuis le {driver.dateEntree ? new Date(driver.dateEntree).toLocaleDateString("fr-FR") : "N/A"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Informations */}
                <div className="p-4 space-y-3">
                  <div className="space-y-2 text-sm">
                    {driver.vehicule && (
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <FileText className="h-4 w-4" />
                        <span>Véhicule: {driver.vehicule}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Phone className="h-4 w-4" />
                      <span>{driver.tel}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Mail className="h-4 w-4" />
                      <span className="truncate">{driver.email}</span>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-3 border-t">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1">
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full shadow-3d-strong"
                        onClick={() => setSelectedDriver(driver)}
                      >
                        <Eye className="mr-2 h-4 w-4" />
                        Voir
                      </Button>
                    </motion.div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm" className="shadow-3d-strong">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="shadow-3d-strong">
                        <DropdownMenuItem>
                          <Edit className="mr-2 h-4 w-4" />
                          Modifier
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleDeleteDriver(driver.id)}
                          className="text-destructive"
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Supprimer
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </Card>
            </Card3D>
          </motion.div>
        ))}
      </div>

      {/* Empty State */}
      {filteredDrivers.length === 0 && (
        <Card className="p-12 text-center shadow-3d-strong glass-morphism border-2">
          <Users className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
          <p className="text-muted-foreground">
            {searchQuery ? "Aucun chauffeur trouvé" : "Aucun chauffeur pour le moment"}
          </p>
          {!searchQuery && (
            <Button
              className="mt-4 shadow-3d-strong hover:glow-effect-strong"
              onClick={() => setShowAddDriver(true)}
            >
              <Plus className="mr-2 h-4 w-4" />
              Ajouter un chauffeur
            </Button>
          )}
        </Card>
      )}

      {/* Add Driver Dialog */}
      <Dialog open={showAddDriver} onOpenChange={setShowAddDriver}>
        <DialogContent className="shadow-3d-strong max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Ajouter un nouveau chauffeur</DialogTitle>
            <DialogDescription>
              Renseignez les informations du chauffeur
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="nom">Nom *</Label>
                <Input
                  id="nom"
                  placeholder="Dupont"
                  value={newDriver.nom || ""}
                  onChange={(e) => setNewDriver({ ...newDriver, nom: e.target.value })}
                  className="shadow-3d-strong"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="prenom">Prénom *</Label>
                <Input
                  id="prenom"
                  placeholder="Jean"
                  value={newDriver.prenom || ""}
                  onChange={(e) => setNewDriver({ ...newDriver, prenom: e.target.value })}
                  className="shadow-3d-strong"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="tel">Téléphone</Label>
                <Input
                  id="tel"
                  placeholder="06 12 34 56 78"
                  value={newDriver.tel || ""}
                  onChange={(e) => setNewDriver({ ...newDriver, tel: e.target.value })}
                  className="shadow-3d-strong"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="j.dupont@fleet.com"
                  value={newDriver.email || ""}
                  onChange={(e) => setNewDriver({ ...newDriver, email: e.target.value })}
                  className="shadow-3d-strong"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="vehicule">Véhicule assigné</Label>
                <Input
                  id="vehicule"
                  placeholder="ABC-123-FR"
                  value={newDriver.vehicule || ""}
                  onChange={(e) => setNewDriver({ ...newDriver, vehicule: e.target.value })}
                  className="shadow-3d-strong"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dateEntree">Date d'entrée</Label>
                <Input
                  id="dateEntree"
                  type="date"
                  value={newDriver.dateEntree || ""}
                  onChange={(e) => setNewDriver({ ...newDriver, dateEntree: e.target.value })}
                  className="shadow-3d-strong"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="visite_medicale">Prochaine visite médicale</Label>
                <Input
                  id="visite_medicale"
                  type="date"
                  value={newDriver.visite_medicale || ""}
                  onChange={(e) => setNewDriver({ ...newDriver, visite_medicale: e.target.value })}
                  className="shadow-3d-strong"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="visite_sistel">Prochaine visite SISTEL</Label>
                <Input
                  id="visite_sistel"
                  type="date"
                  value={newDriver.visite_sistel || ""}
                  onChange={(e) => setNewDriver({ ...newDriver, visite_sistel: e.target.value })}
                  className="shadow-3d-strong"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="isTaxi"
                  checked={newDriver.isTaxi || false}
                  onChange={(e) => setNewDriver({ ...newDriver, isTaxi: e.target.checked })}
                  className="w-4 h-4"
                />
                <Label htmlFor="isTaxi">Chauffeur de taxi</Label>
              </div>
            </div>

            {newDriver.isTaxi && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fco_date">Date de validité FCO</Label>
                    <Input
                      id="fco_date"
                      type="date"
                      value={newDriver.fco_date || ""}
                      onChange={(e) => setNewDriver({ ...newDriver, fco_date: e.target.value })}
                      className="shadow-3d-strong"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="carte_pro_numero">Numéro carte pro</Label>
                    <Input
                      id="carte_pro_numero"
                      placeholder="T-75-2024-12345"
                      value={newDriver.carte_pro_numero || ""}
                      onChange={(e) => setNewDriver({ ...newDriver, carte_pro_numero: e.target.value })}
                      className="shadow-3d-strong"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="carte_pro_validite">Date de validité carte pro</Label>
                  <Input
                    id="carte_pro_validite"
                    type="date"
                    value={newDriver.carte_pro_validite || ""}
                    onChange={(e) => setNewDriver({ ...newDriver, carte_pro_validite: e.target.value })}
                    className="shadow-3d-strong"
                  />
                </div>
              </>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddDriver(false)}>
              Annuler
            </Button>
            <Button
              onClick={handleAddDriver}
              disabled={!newDriver.nom || !newDriver.prenom || !newDriver.email}
            >
              <Plus className="mr-2 h-4 w-4" />
              Ajouter
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Driver Details Dialog */}
      <AnimatePresence>
        {selectedDriver && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedDriver(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl"
            >
              <Card3D intensity="high">
                <Card className="shadow-3d-strong glass-morphism border-2 overflow-hidden">
                  {/* Header */}
                  <div className="p-6 bg-gradient-to-br from-green-500 to-green-600 text-white">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                          <User className="h-6 w-6" />
                        </div>
                        <div>
                          <h2 className="text-2xl mb-1">{selectedDriver.prenom} {selectedDriver.nom}</h2>
                          <p className="text-white/90">
                            Depuis le {selectedDriver.dateEntree ? new Date(selectedDriver.dateEntree).toLocaleDateString("fr-FR") : "N/A"}
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setSelectedDriver(null)}
                        className="text-white hover:bg-white/20"
                      >
                        <X className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-6">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={getStatusColor(selectedDriver.statut)}>
                        {selectedDriver.statut}
                      </Badge>
                      {selectedDriver.isTaxi && (
                        <Badge className="bg-yellow-500/10 text-yellow-600 border-yellow-500/20">
                          🚕 Chauffeur de taxi
                        </Badge>
                      )}
                    </div>

                    {/* Informations générales */}
                    <div className="grid grid-cols-2 gap-4">
                      <Card className="p-4 bg-secondary/50">
                        <div className="flex items-center gap-2 mb-2">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          <span className="text-xs text-muted-foreground">Téléphone</span>
                        </div>
                        <p className="font-medium">{selectedDriver.tel}</p>
                      </Card>
                      <Card className="p-4 bg-secondary/50">
                        <div className="flex items-center gap-2 mb-2">
                          <Mail className="h-4 w-4 text-muted-foreground" />
                          <span className="text-xs text-muted-foreground">Email</span>
                        </div>
                        <p className="font-medium truncate">{selectedDriver.email}</p>
                      </Card>
                      <Card className="p-4 bg-secondary/50">
                        <div className="flex items-center gap-2 mb-2">
                          <FileText className="h-4 w-4 text-muted-foreground" />
                          <span className="text-xs text-muted-foreground">Véhicule</span>
                        </div>
                        <p className="font-medium">{selectedDriver.vehicule || "Non assigné"}</p>
                      </Card>
                      <Card className="p-4 bg-secondary/50">
                        <div className="flex items-center gap-2 mb-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span className="text-xs text-muted-foreground">Date d'entrée</span>
                        </div>
                        <p className="font-medium">
                          {selectedDriver.dateEntree ? new Date(selectedDriver.dateEntree).toLocaleDateString("fr-FR") : "Non renseignée"}
                        </p>
                      </Card>
                    </div>

                    {/* Visites médicales et techniques */}
                    <div>
                      <h3 className="font-medium mb-3 flex items-center gap-2">
                        <Stethoscope className="h-5 w-5" />
                        Visites obligatoires
                      </h3>
                      <div className="grid grid-cols-2 gap-4">
                        <Card className="p-4 bg-blue-500/10 border-blue-500/20">
                          <div className="flex items-center gap-2 mb-2">
                            <Stethoscope className="h-4 w-4 text-blue-600" />
                            <span className="text-xs text-muted-foreground">Visite médicale</span>
                          </div>
                          <p className="font-medium">
                            {selectedDriver.visite_medicale
                              ? new Date(selectedDriver.visite_medicale).toLocaleDateString("fr-FR")
                              : "Non renseignée"}
                          </p>
                        </Card>
                        <Card className="p-4 bg-purple-500/10 border-purple-500/20">
                          <div className="flex items-center gap-2 mb-2">
                            <Shield className="h-4 w-4 text-purple-600" />
                            <span className="text-xs text-muted-foreground">Visite SISTEL</span>
                          </div>
                          <p className="font-medium">
                            {selectedDriver.visite_sistel
                              ? new Date(selectedDriver.visite_sistel).toLocaleDateString("fr-FR")
                              : "Non renseignée"}
                          </p>
                        </Card>
                      </div>
                    </div>

                    {/* Informations taxi */}
                    {selectedDriver.isTaxi && (
                      <div>
                        <h3 className="font-medium mb-3 flex items-center gap-2">
                          <CreditCard className="h-5 w-5" />
                          Informations taxi
                        </h3>
                        <div className="space-y-3">
                          <Card className="p-4 bg-yellow-500/10 border-yellow-500/20">
                            <div className="flex items-center gap-2 mb-2">
                              <GraduationCap className="h-4 w-4 text-yellow-600" />
                              <span className="text-xs text-muted-foreground">FCO (Formation Continue)</span>
                            </div>
                            <p className="font-medium">
                              {selectedDriver.fco_date
                                ? `Valide jusqu'au ${new Date(selectedDriver.fco_date).toLocaleDateString("fr-FR")}`
                                : "Non renseignée"}
                            </p>
                          </Card>
                          <Card className="p-4 bg-green-500/10 border-green-500/20">
                            <div className="flex items-center gap-2 mb-2">
                              <CreditCard className="h-4 w-4 text-green-600" />
                              <span className="text-xs text-muted-foreground">Carte professionnelle</span>
                            </div>
                            <p className="font-medium mb-1">
                              {selectedDriver.carte_pro_numero || "Non renseignée"}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {selectedDriver.carte_pro_validite
                                ? `Valide jusqu'au ${new Date(selectedDriver.carte_pro_validite).toLocaleDateString("fr-FR")}`
                                : ""}
                            </p>
                          </Card>
                        </div>
                      </div>
                    )}

                    <div className="flex gap-2 pt-4 border-t">
                      <Button className="flex-1 shadow-3d-strong hover:glow-effect-strong">
                        <Edit className="mr-2 h-4 w-4" />
                        Modifier
                      </Button>
                      <Button
                        variant="outline"
                        className="flex-1 shadow-3d-strong text-destructive hover:bg-destructive hover:text-destructive-foreground"
                        onClick={() => {
                          handleDeleteDriver(selectedDriver.id);
                          setSelectedDriver(null);
                        }}
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Supprimer
                      </Button>
                    </div>
                  </div>
                </Card>
              </Card3D>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}