import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Car,
  Plus,
  Search,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  Upload,
  X,
  MapPin,
  User,
  Calendar,
  Gauge,
  Wrench,
  Image as ImageIcon,
  Euro,
  History,
  TrendingUp,
  FileText,
  Download,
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
import { Textarea } from "./ui/textarea";
import { toast } from "sonner@2.0.3";

interface Facture {
  id: string;
  nom: string;
  fichier: string; // Base64 ou URL
  type: string; // "image" | "pdf" | "autre"
}

interface Intervention {
  id: string;
  date: string;
  lieu: string;
  type: string;
  description: string;
  cout: number;
  vehiculeId: string;
  factures: Facture[]; // Factures associées à cette intervention
}

interface Vehicle {
  id: string;
  immatriculation: string;
  marque: string;
  modele: string;
  type: string;
  statut: "En service" | "Maintenance" | "Disponible" | "Hors service";
  chauffeur?: string;
  km: string;
  kmActuel: number; // Kilométrage actuel en nombre
  annee_mise_circulation: string; // Année de première mise en circulation
  nombre_places: number; // Nombre de places dans le véhicule (5, 7, 9, etc.)
  // Kilométrages des dernières interventions
  derniere_revision_km: number; // Kilométrage de la dernière révision
  derniere_distribution_km: number; // Kilométrage de la dernière distribution
  derniere_courroie_km: number; // Kilométrage de la dernière courroie accessoire
  // Intervalles configurables en km
  intervalle_revision_km: number; // Intervalle pour les révisions (ex: 15000 km)
  intervalle_distribution_km: number; // Intervalle pour la distribution (ex: 100000 km)
  intervalle_courroie_km: number; // Intervalle pour la courroie (ex: 60000 km)
  intervalle_vidange_km: number; // Intervalle pour la vidange (ex: 15000 km)
  // Dates spécifiques
  controle_technique: string; // Date du prochain contrôle technique
  photo?: string;
  isTaxi: boolean; // Est-ce un taxi ?
  date_vp?: string; // Date de la visite périodique (pour taxis)
  isTpmr: boolean; // Véhicule équipé TPMR
}

export function VehiclesManager() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddVehicle, setShowAddVehicle] = useState(false);
  const [showEditVehicle, setShowEditVehicle] = useState(false);
  const [showAddIntervention, setShowAddIntervention] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [newVehicle, setNewVehicle] = useState<Partial<Vehicle>>({
    statut: "Disponible",
  });
  const [newIntervention, setNewIntervention] = useState<Partial<Intervention>>({ factures: [] });
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [uploadedFactures, setUploadedFactures] = useState<Facture[]>([]); // Factures temporaires pour l'intervention en cours

  // Données mock avec photos
  const [vehicles, setVehicles] = useState<Vehicle[]>([
    {
      id: "1",
      immatriculation: "ABC-123-FR",
      marque: "Renault",
      modele: "Master",
      type: "Fourgon",
      statut: "En service",
      chauffeur: "Jean Dupont",
      km: "45,230 km",
      kmActuel: 45230,
      annee_mise_circulation: "2015",
      nombre_places: 5,
      derniere_revision_km: 40000,
      derniere_distribution_km: 30000,
      derniere_courroie_km: 55000,
      intervalle_revision_km: 15000,
      intervalle_distribution_km: 100000,
      intervalle_courroie_km: 60000,
      intervalle_vidange_km: 15000,
      controle_technique: "2026-06-15",
      photo: "https://images.unsplash.com/photo-1620455800201-7f00aeef12ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWxpdmVyeSUyMHZhbiUyMHRydWNrfGVufDF8fHx8MTc2NzQ5NTY3MHww&ixlib=rb-4.1.0&q=80&w=1080",
      isTaxi: false,
      isTpmr: true,
    },
    {
      id: "2",
      immatriculation: "XYZ-456-FR",
      marque: "Mercedes",
      modele: "Sprinter",
      type: "Van",
      statut: "Maintenance",
      chauffeur: "Marie Martin",
      km: "82,450 km",
      kmActuel: 82450,
      annee_mise_circulation: "2018",
      nombre_places: 7,
      derniere_revision_km: 75000,
      derniere_distribution_km: 60000,
      derniere_courroie_km: 75000,
      intervalle_revision_km: 15000,
      intervalle_distribution_km: 100000,
      intervalle_courroie_km: 60000,
      intervalle_vidange_km: 15000,
      controle_technique: "2026-07-20",
      photo: "https://images.unsplash.com/photo-1742858492775-8f58f645aa12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMGNhcmdvJTIwdmFufGVufDF8fHx8MTc2NzQ5NTY3MHww&ixlib=rb-4.1.0&q=80&w=1080",
      isTaxi: true,
      date_vp: "2025-12-10",
      isTpmr: false,
    },
    {
      id: "3",
      immatriculation: "DEF-789-FR",
      marque: "Peugeot",
      modele: "Boxer",
      type: "Utilitaire",
      statut: "En service",
      chauffeur: "Pierre Durand",
      km: "23,100 km",
      kmActuel: 23100,
      annee_mise_circulation: "2020",
      nombre_places: 5,
      derniere_revision_km: 20000,
      derniere_distribution_km: 15000,
      derniere_courroie_km: 25000,
      intervalle_revision_km: 15000,
      intervalle_distribution_km: 100000,
      intervalle_courroie_km: 60000,
      intervalle_vidange_km: 15000,
      controle_technique: "2026-08-25",
      photo: "https://images.unsplash.com/photo-1759671934974-a4928e049dec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tZXJjaWFsJTIwdHJ1Y2slMjB0cmFuc3BvcnR8ZW58MXx8fHwxNzY3NDk1NjcxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      isTaxi: false,
      isTpmr: true,
    },
  ]);

  // Historique des interventions mock
  const [interventions, setInterventions] = useState<Intervention[]>([
    {
      id: "int1",
      date: "2025-12-15",
      lieu: "Garage Auto Service Plus, Paris",
      type: "Révision complète",
      description: "Vidange, filtre à huile, filtre à air, contrôle freins et pneus",
      cout: 450,
      vehiculeId: "1",
      factures: [
        {
          id: "fact1",
          nom: "Facture Révision.pdf",
          fichier: "data:application/pdf;base64,mock",
          type: "pdf",
        },
      ],
    },
    {
      id: "int2",
      date: "2025-10-10",
      lieu: "Garage Rapide, Lyon",
      type: "Changement pneus",
      description: "Remplacement des 4 pneus avant usure",
      cout: 380,
      vehiculeId: "1",
      factures: [
        {
          id: "fact2",
          nom: "Facture Pneus.pdf",
          fichier: "data:application/pdf;base64,mock",
          type: "pdf",
        },
      ],
    },
    {
      id: "int3",
      date: "2025-08-05",
      lieu: "Carrosserie Express, Paris",
      type: "Réparation carrosserie",
      description: "Réparation choc arrière, peinture",
      cout: 820,
      vehiculeId: "1",
      factures: [
        {
          id: "fact3",
          nom: "Facture Carrosserie.pdf",
          fichier: "data:application/pdf;base64,mock",
          type: "pdf",
        },
      ],
    },
    {
      id: "int4",
      date: "2026-01-02",
      lieu: "Garage Mécanique Pro, Marseille",
      type: "Réparation freins",
      description: "Remplacement plaquettes et disques de freins",
      cout: 680,
      vehiculeId: "2",
      factures: [
        {
          id: "fact4",
          nom: "Facture Freins.pdf",
          fichier: "data:application/pdf;base64,mock",
          type: "pdf",
        },
      ],
    },
    {
      id: "int5",
      date: "2025-11-20",
      lieu: "Garage Auto Service Plus, Paris",
      type: "Révision complète",
      description: "Vidange, contrôle complet",
      cout: 420,
      vehiculeId: "2",
      factures: [
        {
          id: "fact5",
          nom: "Facture Révision.pdf",
          fichier: "data:application/pdf;base64,mock",
          type: "pdf",
        },
      ],
    },
    {
      id: "int6",
      date: "2025-12-20",
      lieu: "Garage Central, Lyon",
      type: "Révision complète",
      description: "Vidange, contrôle général, aucun problème détecté",
      cout: 380,
      vehiculeId: "3",
      factures: [
        {
          id: "fact6",
          nom: "Facture Révision.pdf",
          fichier: "data:application/pdf;base64,mock",
          type: "pdf",
        },
      ],
    },
  ]);

  const filteredVehicles = vehicles.filter((vehicle) => {
    const searchStr = searchQuery.toLowerCase();
    return (
      vehicle.immatriculation.toLowerCase().includes(searchStr) ||
      vehicle.marque.toLowerCase().includes(searchStr) ||
      vehicle.modele.toLowerCase().includes(searchStr) ||
      vehicle.type.toLowerCase().includes(searchStr) ||
      vehicle.chauffeur?.toLowerCase().includes(searchStr)
    );
  });

  const getVehicleInterventions = (vehiculeId: string) => {
    return interventions.filter((int) => int.vehiculeId === vehiculeId);
  };

  const getTotalDepenses = (vehiculeId: string) => {
    return getVehicleInterventions(vehiculeId).reduce((sum, int) => sum + int.cout, 0);
  };

  const getDepensesThisMonth = (vehiculeId: string) => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    
    return interventions
      .filter((int) => {
        const intDate = new Date(int.date);
        return (
          int.vehiculeId === vehiculeId &&
          intDate.getMonth() === currentMonth &&
          intDate.getFullYear() === currentYear
        );
      })
      .reduce((sum, int) => sum + int.cout, 0);
  };

  const handleAddVehicle = () => {
    if (newVehicle.immatriculation && newVehicle.marque && newVehicle.modele) {
      const vehicle: Vehicle = {
        id: String(vehicles.length + 1),
        immatriculation: newVehicle.immatriculation,
        marque: newVehicle.marque,
        modele: newVehicle.modele,
        type: newVehicle.type || "Utilitaire",
        statut: newVehicle.statut || "Disponible",
        chauffeur: newVehicle.chauffeur,
        km: newVehicle.km || "0 km",
        kmActuel: newVehicle.km ? parseInt(newVehicle.km.replace(/[^0-9]/g, ''), 10) : 0,
        annee_mise_circulation: newVehicle.annee_mise_circulation || "",
        nombre_places: newVehicle.nombre_places || 5,
        derniere_revision_km: newVehicle.derniere_revision_km || 0,
        derniere_distribution_km: newVehicle.derniere_distribution_km || 0,
        derniere_courroie_km: newVehicle.derniere_courroie_km || 0,
        intervalle_revision_km: newVehicle.intervalle_revision_km || 0,
        intervalle_distribution_km: newVehicle.intervalle_distribution_km || 0,
        intervalle_courroie_km: newVehicle.intervalle_courroie_km || 0,
        intervalle_vidange_km: newVehicle.intervalle_vidange_km || 0,
        controle_technique: newVehicle.controle_technique || "",
        photo: photoPreview || undefined,
        isTaxi: newVehicle.isTaxi || false,
        date_vp: newVehicle.date_vp || "",
        isTpmr: newVehicle.isTpmr || false,
      };
      setVehicles([...vehicles, vehicle]);
      setNewVehicle({ statut: "Disponible" });
      setPhotoPreview(null);
      setShowAddVehicle(false);
      toast.success("Véhicule ajouté avec succès");
    }
  };

  const handleAddIntervention = () => {
    if (
      selectedVehicle &&
      newIntervention.date &&
      newIntervention.lieu &&
      newIntervention.type &&
      newIntervention.cout
    ) {
      const intervention: Intervention = {
        id: `int${interventions.length + 1}`,
        date: newIntervention.date,
        lieu: newIntervention.lieu,
        type: newIntervention.type,
        description: newIntervention.description || "",
        cout: newIntervention.cout,
        vehiculeId: selectedVehicle.id,
        factures: uploadedFactures, // Ajouter les factures uploadées
      };
      setInterventions([...interventions, intervention]);
      setNewIntervention({ factures: [] });
      setUploadedFactures([]);
      setShowAddIntervention(false);
      toast.success("Intervention ajoutée avec succès");
    }
  };

  const handleDeleteVehicle = (id: string) => {
    setVehicles(vehicles.filter((v) => v.id !== id));
    setInterventions(interventions.filter((int) => int.vehiculeId !== id));
    toast.success("Véhicule supprimé");
  };

  const handleDeleteIntervention = (id: string) => {
    setInterventions(interventions.filter((int) => int.id !== id));
    toast.success("Intervention supprimée");
  };

  const handleFactureUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach((file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          const newFacture: Facture = {
            id: `fact${Date.now()}-${Math.random()}`,
            nom: file.name,
            fichier: reader.result as string,
            type: file.type.includes('pdf') ? 'pdf' : 'image',
          };
          setUploadedFactures((prev) => [...prev, newFacture]);
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const handleRemoveFacture = (id: string) => {
    setUploadedFactures(uploadedFactures.filter((f) => f.id !== id));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const getStatusColor = (statut: Vehicle["statut"]) => {
    switch (statut) {
      case "En service":
        return "bg-green-500/10 text-green-600 border-green-500/20";
      case "Maintenance":
        return "bg-orange-500/10 text-orange-600 border-orange-500/20";
      case "Disponible":
        return "bg-blue-500/10 text-blue-600 border-blue-500/20";
      case "Hors service":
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
          <h2 className="text-3xl tracking-tight">Véhicules</h2>
          <p className="text-muted-foreground">Gérez votre flotte de véhicules</p>
        </div>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            className="shadow-3d-strong hover:glow-effect-strong"
            onClick={() => setShowAddVehicle(true)}
          >
            <Plus className="mr-2 h-4 w-4" />
            Ajouter un véhicule
          </Button>
        </motion.div>
      </div>

      {/* Search Bar */}
      <Card className="p-4 shadow-3d-strong glass-morphism border-2">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Rechercher par immatriculation, marque, modèle..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 shadow-3d-strong"
          />
        </div>
      </Card>

      {/* Vehicles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVehicles.map((vehicle, index) => {
          const depensesThisMonth = getDepensesThisMonth(vehicle.id);
          const totalDepenses = getTotalDepenses(vehicle.id);
          
          return (
            <motion.div
              key={vehicle.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card3D intensity="medium">
                <Card className="overflow-hidden shadow-3d-strong border-2 hover:glow-effect-strong transition-all group">
                  {/* Photo du véhicule */}
                  <div className="relative h-48 overflow-hidden bg-gradient-to-br from-primary/10 to-primary/5">
                    {vehicle.photo ? (
                      <img
                        src={vehicle.photo}
                        alt={`${vehicle.marque} ${vehicle.modele}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Car className="h-24 w-24 text-muted-foreground opacity-30" />
                      </div>
                    )}
                    <div className="absolute top-3 right-3">
                      <Badge variant="outline" className={`${getStatusColor(vehicle.statut)} backdrop-blur-sm`}>
                        {vehicle.statut}
                      </Badge>
                    </div>
                    <div className="absolute top-3 left-3">
                      <Badge className="bg-background/90 text-foreground backdrop-blur-sm">
                        {vehicle.immatriculation}
                      </Badge>
                    </div>
                  </div>

                  {/* Informations */}
                  <div className="p-4 space-y-3">
                    <div>
                      <h3 className="font-medium text-lg">
                        {vehicle.marque} {vehicle.modele}
                      </h3>
                      <p className="text-sm text-muted-foreground">{vehicle.type}</p>
                    </div>

                    <div className="space-y-2 text-sm">
                      {vehicle.chauffeur && (
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <User className="h-4 w-4" />
                          <span>{vehicle.chauffeur}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Gauge className="h-4 w-4" />
                        <span>{vehicle.km}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Euro className="h-4 w-4" />
                        <span>Dépenses ce mois: {depensesThisMonth.toLocaleString()} €</span>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-3 border-t">
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1">
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full shadow-3d-strong"
                          onClick={() => setSelectedVehicle(vehicle)}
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
                          <DropdownMenuItem onClick={() => {
                            setSelectedVehicle(vehicle);
                            setShowEditVehicle(true);
                          }}>
                            <Edit className="mr-2 h-4 w-4" />
                            Modifier
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleDeleteVehicle(vehicle.id)}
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
          );
        })}
      </div>

      {/* Empty State */}
      {filteredVehicles.length === 0 && (
        <Card className="p-12 text-center shadow-3d-strong glass-morphism border-2">
          <Car className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
          <p className="text-muted-foreground">
            {searchQuery ? "Aucun véhicule trouvé" : "Aucun véhicule pour le moment"}
          </p>
          {!searchQuery && (
            <Button
              className="mt-4 shadow-3d-strong hover:glow-effect-strong"
              onClick={() => setShowAddVehicle(true)}
            >
              <Plus className="mr-2 h-4 w-4" />
              Ajouter un véhicule
            </Button>
          )}
        </Card>
      )}

      {/* Add Vehicle Dialog */}
      <Dialog open={showAddVehicle} onOpenChange={setShowAddVehicle}>
        <DialogContent className="shadow-3d-strong max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Ajouter un nouveau véhicule</DialogTitle>
            <DialogDescription>
              Renseignez les informations du véhicule
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            {/* Photo Upload */}
            <div className="space-y-2">
              <Label>Photo du véhicule</Label>
              <div className="border-2 border-dashed rounded-xl p-6 text-center hover:border-primary transition-colors cursor-pointer shadow-3d-strong glass-morphism">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                  id="photo-upload"
                />
                <label htmlFor="photo-upload" className="cursor-pointer">
                  {photoPreview ? (
                    <div className="relative">
                      <img
                        src={photoPreview}
                        alt="Preview"
                        className="w-full h-48 object-cover rounded-lg"
                      />
                      <Button
                        type="button"
                        variant="destructive"
                        size="sm"
                        className="absolute top-2 right-2"
                        onClick={(e) => {
                          e.preventDefault();
                          setPhotoPreview(null);
                        }}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ) : (
                    <>
                      <ImageIcon className="h-12 w-12 mx-auto mb-3 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground mb-2">
                        Cliquez pour ajouter une photo
                      </p>
                      <p className="text-xs text-muted-foreground">
                        JPG, PNG jusqu'à 10MB
                      </p>
                    </>
                  )}
                </label>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="immatriculation">Immatriculation *</Label>
                <Input
                  id="immatriculation"
                  placeholder="ABC-123-FR"
                  value={newVehicle.immatriculation || ""}
                  onChange={(e) => setNewVehicle({ ...newVehicle, immatriculation: e.target.value })}
                  className="shadow-3d-strong"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="marque">Marque *</Label>
                <Input
                  id="marque"
                  placeholder="Renault"
                  value={newVehicle.marque || ""}
                  onChange={(e) => setNewVehicle({ ...newVehicle, marque: e.target.value })}
                  className="shadow-3d-strong"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="modele">Modèle *</Label>
                <Input
                  id="modele"
                  placeholder="Master"
                  value={newVehicle.modele || ""}
                  onChange={(e) => setNewVehicle({ ...newVehicle, modele: e.target.value })}
                  className="shadow-3d-strong"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="nombre_places">Nombre de places</Label>
                <Input
                  id="nombre_places"
                  type="number"
                  placeholder="5"
                  value={newVehicle.nombre_places || ""}
                  onChange={(e) => setNewVehicle({ ...newVehicle, nombre_places: parseInt(e.target.value) || 0 })}
                  className="shadow-3d-strong"
                />
              </div>
            </div>

            {/* Section: Kilométrages des dernières interventions */}
            <div className="border-t pt-4 mt-4">
              <h4 className="font-medium mb-3">Kilométrages des dernières interventions</h4>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="derniere_revision_km">Dernière révision (km)</Label>
                  <Input
                    id="derniere_revision_km"
                    type="number"
                    placeholder="40000"
                    value={newVehicle.derniere_revision_km || ""}
                    onChange={(e) => setNewVehicle({ ...newVehicle, derniere_revision_km: parseInt(e.target.value) || 0 })}
                    className="shadow-3d-strong"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="derniere_distribution_km">Dernière distribution (km)</Label>
                  <Input
                    id="derniere_distribution_km"
                    type="number"
                    placeholder="30000"
                    value={newVehicle.derniere_distribution_km || ""}
                    onChange={(e) => setNewVehicle({ ...newVehicle, derniere_distribution_km: parseInt(e.target.value) || 0 })}
                    className="shadow-3d-strong"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="derniere_courroie_km">Dernière courroie (km)</Label>
                  <Input
                    id="derniere_courroie_km"
                    type="number"
                    placeholder="55000"
                    value={newVehicle.derniere_courroie_km || ""}
                    onChange={(e) => setNewVehicle({ ...newVehicle, derniere_courroie_km: parseInt(e.target.value) || 0 })}
                    className="shadow-3d-strong"
                  />
                </div>
              </div>
            </div>

            {/* Section: Intervalles d'entretien */}
            <div className="border-t pt-4 mt-4">
              <h4 className="font-medium mb-3">⚙️ Intervalles d'entretien (km)</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Configurez les intervalles entre chaque type d'entretien
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="intervalle_vidange_km">Intervalle vidange</Label>
                  <Input
                    id="intervalle_vidange_km"
                    type="number"
                    placeholder="15000"
                    value={newVehicle.intervalle_vidange_km || ""}
                    onChange={(e) => setNewVehicle({ ...newVehicle, intervalle_vidange_km: parseInt(e.target.value) || 0 })}
                    className="shadow-3d-strong"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="intervalle_revision_km">Intervalle révision</Label>
                  <Input
                    id="intervalle_revision_km"
                    type="number"
                    placeholder="15000"
                    value={newVehicle.intervalle_revision_km || ""}
                    onChange={(e) => setNewVehicle({ ...newVehicle, intervalle_revision_km: parseInt(e.target.value) || 0 })}
                    className="shadow-3d-strong"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="intervalle_distribution_km">Intervalle distribution</Label>
                  <Input
                    id="intervalle_distribution_km"
                    type="number"
                    placeholder="100000"
                    value={newVehicle.intervalle_distribution_km || ""}
                    onChange={(e) => setNewVehicle({ ...newVehicle, intervalle_distribution_km: parseInt(e.target.value) || 0 })}
                    className="shadow-3d-strong"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="intervalle_courroie_km">Intervalle courroie</Label>
                  <Input
                    id="intervalle_courroie_km"
                    type="number"
                    placeholder="60000"
                    value={newVehicle.intervalle_courroie_km || ""}
                    onChange={(e) => setNewVehicle({ ...newVehicle, intervalle_courroie_km: parseInt(e.target.value) || 0 })}
                    className="shadow-3d-strong"
                  />
                </div>
              </div>
            </div>

            {/* Section: Dates spécifiques */}
            <div className="border-t pt-4 mt-4">
              <h4 className="font-medium mb-3">📅 Dates spécifiques</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="controle_technique">Prochain contrôle technique</Label>
                  <Input
                    id="controle_technique"
                    type="date"
                    value={newVehicle.controle_technique || ""}
                    onChange={(e) => setNewVehicle({ ...newVehicle, controle_technique: e.target.value })}
                    className="shadow-3d-strong"
                  />
                </div>
                {newVehicle.isTaxi && (
                  <div className="space-y-2">
                    <Label htmlFor="date_vp">Date de la visite périodique</Label>
                    <Input
                      id="date_vp"
                      type="date"
                      value={newVehicle.date_vp || ""}
                      onChange={(e) => setNewVehicle({ ...newVehicle, date_vp: e.target.value })}
                      className="shadow-3d-strong"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Section: Options */}
            <div className="border-t pt-4 mt-4">
              <h4 className="font-medium mb-3">Options</h4>
              <div className="flex gap-6">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="isTaxi"
                    checked={newVehicle.isTaxi || false}
                    onChange={(e) => setNewVehicle({ ...newVehicle, isTaxi: e.target.checked })}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="isTaxi" className="cursor-pointer">Est-ce un taxi ?</Label>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="isTpmr"
                    checked={newVehicle.isTpmr || false}
                    onChange={(e) => setNewVehicle({ ...newVehicle, isTpmr: e.target.checked })}
                    className="w-4 h-4"
                  />
                  <Label htmlFor="isTpmr" className="cursor-pointer">Véhicule équipé TPMR</Label>
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddVehicle(false)}>
              Annuler
            </Button>
            <Button
              onClick={handleAddVehicle}
              disabled={!newVehicle.immatriculation || !newVehicle.marque || !newVehicle.modele}
            >
              <Plus className="mr-2 h-4 w-4" />
              Ajouter
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Intervention Dialog */}
      <Dialog open={showAddIntervention} onOpenChange={setShowAddIntervention}>
        <DialogContent className="shadow-3d-strong max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Ajouter une intervention</DialogTitle>
            <DialogDescription>
              Enregistrer une nouvelle intervention pour {selectedVehicle?.immatriculation}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date">Date *</Label>
                <Input
                  id="date"
                  type="date"
                  value={newIntervention.date || ""}
                  onChange={(e) => setNewIntervention({ ...newIntervention, date: e.target.value })}
                  className="shadow-3d-strong"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cout">Coût (€) *</Label>
                <Input
                  id="cout"
                  type="number"
                  placeholder="450"
                  value={newIntervention.cout || ""}
                  onChange={(e) => setNewIntervention({ ...newIntervention, cout: parseFloat(e.target.value) })}
                  className="shadow-3d-strong"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="lieu">Lieu *</Label>
              <Input
                id="lieu"
                placeholder="Garage Auto Service Plus, Paris"
                value={newIntervention.lieu || ""}
                onChange={(e) => setNewIntervention({ ...newIntervention, lieu: e.target.value })}
                className="shadow-3d-strong"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="type">Type d'intervention *</Label>
              <Input
                id="type"
                placeholder="Révision complète, Changement pneus, Réparation..."
                value={newIntervention.type || ""}
                onChange={(e) => setNewIntervention({ ...newIntervention, type: e.target.value })}
                className="shadow-3d-strong"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Détails de l'intervention..."
                value={newIntervention.description || ""}
                onChange={(e) => setNewIntervention({ ...newIntervention, description: e.target.value })}
                className="shadow-3d-strong min-h-[100px]"
              />
            </div>

            {/* Factures Upload */}
            <div className="space-y-2">
              <Label>Factures</Label>
              <div className="border-2 border-dashed rounded-xl p-6 text-center hover:border-primary transition-colors cursor-pointer shadow-3d-strong glass-morphism">
                <input
                  type="file"
                  accept="application/pdf,image/*"
                  multiple
                  onChange={handleFactureUpload}
                  className="hidden"
                  id="facture-upload"
                />
                <label htmlFor="facture-upload" className="cursor-pointer">
                  <Upload className="h-12 w-12 mx-auto mb-3 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground mb-2">
                    Cliquez pour ajouter des factures
                  </p>
                  <p className="text-xs text-muted-foreground">
                    PDF, images - Plusieurs fichiers possibles
                  </p>
                </label>
              </div>

              {/* Liste des factures uploadées */}
              {uploadedFactures.length > 0 && (
                <div className="mt-4 space-y-2">
                  <p className="text-sm font-medium">Factures ajoutées :</p>
                  {uploadedFactures.map((facture) => (
                    <div
                      key={facture.id}
                      className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg"
                    >
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4" />
                        <span className="text-sm">{facture.nom}</span>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveFacture(facture.id)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setShowAddIntervention(false);
              setUploadedFactures([]);
            }}>
              Annuler
            </Button>
            <Button
              onClick={handleAddIntervention}
              disabled={
                !newIntervention.date ||
                !newIntervention.lieu ||
                !newIntervention.type ||
                !newIntervention.cout
              }
            >
              <Plus className="mr-2 h-4 w-4" />
              Ajouter
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Vehicle Details Dialog */}
      <AnimatePresence>
        {selectedVehicle && !showEditVehicle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedVehicle(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl max-h-[90vh] overflow-y-auto"
            >
              <Card3D intensity="high">
                <Card className="shadow-3d-strong glass-morphism border-2 overflow-hidden">
                  {/* Photo Header */}
                  <div className="relative h-64 overflow-hidden bg-gradient-to-br from-blue-500 to-blue-600">
                    {selectedVehicle.photo ? (
                      <img
                        src={selectedVehicle.photo}
                        alt={`${selectedVehicle.marque} ${selectedVehicle.modele}`}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Car className="h-32 w-32 text-white opacity-50" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-6 left-6 text-white">
                      <Badge className="mb-2 bg-white/20 backdrop-blur-sm border-0">
                        {selectedVehicle.immatriculation}
                      </Badge>
                      <h2 className="text-3xl mb-1">
                        {selectedVehicle.marque} {selectedVehicle.modele}
                      </h2>
                      <p className="text-white/90">{selectedVehicle.type}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setSelectedVehicle(null)}
                      className="absolute top-4 right-4 text-white hover:bg-white/20"
                    >
                      <X className="h-5 w-5" />
                    </Button>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-6">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={getStatusColor(selectedVehicle.statut)}>
                        {selectedVehicle.statut}
                      </Badge>
                    </div>

                    {/* Statistiques financières */}
                    <div className="grid grid-cols-3 gap-4">
                      <Card className="p-4 bg-gradient-to-br from-blue-500/10 to-blue-600/10 border-blue-500/20">
                        <div className="flex items-center gap-2 mb-2">
                          <TrendingUp className="h-4 w-4 text-blue-600" />
                          <p className="text-xs text-muted-foreground">Dépenses totales</p>
                        </div>
                        <p className="text-2xl">{getTotalDepenses(selectedVehicle.id).toLocaleString()} €</p>
                      </Card>
                      <Card className="p-4 bg-gradient-to-br from-green-500/10 to-green-600/10 border-green-500/20">
                        <div className="flex items-center gap-2 mb-2">
                          <Euro className="h-4 w-4 text-green-600" />
                          <p className="text-xs text-muted-foreground">Ce mois</p>
                        </div>
                        <p className="text-2xl">{getDepensesThisMonth(selectedVehicle.id).toLocaleString()} €</p>
                      </Card>
                      <Card className="p-4 bg-gradient-to-br from-purple-500/10 to-purple-600/10 border-purple-500/20">
                        <div className="flex items-center gap-2 mb-2">
                          <History className="h-4 w-4 text-purple-600" />
                          <p className="text-xs text-muted-foreground">Interventions</p>
                        </div>
                        <p className="text-2xl">{getVehicleInterventions(selectedVehicle.id).length}</p>
                      </Card>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 rounded-lg bg-secondary/50 space-y-1">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <User className="h-4 w-4" />
                          <span className="text-xs">Chauffeur</span>
                        </div>
                        <p className="font-medium">{selectedVehicle.chauffeur || "Non assigné"}</p>
                      </div>
                      <div className="p-4 rounded-lg bg-secondary/50 space-y-1">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Gauge className="h-4 w-4" />
                          <span className="text-xs">Kilométrage</span>
                        </div>
                        <p className="font-medium">{selectedVehicle.km}</p>
                      </div>
                      <div className="p-4 rounded-lg bg-secondary/50 space-y-1">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          <span className="text-xs">Dernière révision</span>
                        </div>
                        <p className="font-medium">{selectedVehicle.derniereRevision}</p>
                      </div>
                      <div className="p-4 rounded-lg bg-secondary/50 space-y-1">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Wrench className="h-4 w-4" />
                          <span className="text-xs">Prochaine révision</span>
                        </div>
                        <p className="font-medium">{selectedVehicle.prochaineRevision}</p>
                      </div>
                    </div>

                    {/* Historique des interventions */}
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <History className="h-5 w-5" />
                          <h3 className="font-medium">Historique des interventions</h3>
                        </div>
                        <Button
                          size="sm"
                          className="shadow-3d-strong"
                          onClick={() => setShowAddIntervention(true)}
                        >
                          <Plus className="mr-2 h-4 w-4" />
                          Ajouter
                        </Button>
                      </div>

                      <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                        {getVehicleInterventions(selectedVehicle.id)
                          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                          .map((intervention) => (
                            <motion.div
                              key={intervention.id}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                            >
                              <Card className="p-4 hover:shadow-3d-strong transition-all group">
                                <div className="flex items-start justify-between gap-4">
                                  <div className="flex-1">
                                    <div className="flex items-start justify-between mb-2">
                                      <div>
                                        <h4 className="font-medium">{intervention.type}</h4>
                                        <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                                          <div className="flex items-center gap-1">
                                            <Calendar className="h-3 w-3" />
                                            {new Date(intervention.date).toLocaleDateString("fr-FR")}
                                          </div>
                                          <div className="flex items-center gap-1">
                                            <MapPin className="h-3 w-3" />
                                            {intervention.lieu}
                                          </div>
                                        </div>
                                      </div>
                                      <Badge className="bg-green-500/10 text-green-600 border-green-500/20">
                                        {intervention.cout.toLocaleString()} €
                                      </Badge>
                                    </div>
                                    {intervention.description && (
                                      <p className="text-sm text-muted-foreground mt-2">
                                        {intervention.description}
                                      </p>
                                    )}
                                    
                                    {/* Factures associées */}
                                    {intervention.factures && intervention.factures.length > 0 && (
                                      <div className="mt-3 pt-3 border-t space-y-2">
                                        <p className="text-xs font-medium text-muted-foreground flex items-center gap-1">
                                          <FileText className="h-3 w-3" />
                                          Factures ({intervention.factures.length})
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                          {intervention.factures.map((facture) => (
                                            <Badge
                                              key={facture.id}
                                              variant="outline"
                                              className="cursor-pointer hover:bg-secondary/50 transition-colors"
                                            >
                                              <FileText className="h-3 w-3 mr-1" />
                                              {facture.nom}
                                            </Badge>
                                          ))}
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="opacity-0 group-hover:opacity-100 transition-opacity text-destructive"
                                    onClick={() => handleDeleteIntervention(intervention.id)}
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </div>
                              </Card>
                            </motion.div>
                          ))}

                        {getVehicleInterventions(selectedVehicle.id).length === 0 && (
                          <Card className="p-8 text-center bg-secondary/20">
                            <History className="h-12 w-12 mx-auto mb-3 text-muted-foreground opacity-50" />
                            <p className="text-muted-foreground mb-3">Aucune intervention enregistrée</p>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setShowAddIntervention(true)}
                            >
                              <Plus className="mr-2 h-4 w-4" />
                              Ajouter la première intervention
                            </Button>
                          </Card>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-2 pt-4 border-t">
                      <Button
                        className="flex-1 shadow-3d-strong hover:glow-effect-strong"
                        onClick={() => {
                          setShowEditVehicle(true);
                        }}
                      >
                        <Edit className="mr-2 h-4 w-4" />
                        Modifier
                      </Button>
                      <Button
                        variant="outline"
                        className="flex-1 shadow-3d-strong text-destructive hover:bg-destructive hover:text-destructive-foreground"
                        onClick={() => {
                          handleDeleteVehicle(selectedVehicle.id);
                          setSelectedVehicle(null);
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