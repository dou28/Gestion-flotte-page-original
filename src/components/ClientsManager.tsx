import { useState, useEffect } from "react";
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
  Building2,
  Phone,
  Mail,
  MapPin,
  CreditCard,
  FileText,
  Car,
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { useClients, Client, Vehicle } from "./ClientContext";
import { ClientVehiclesManager } from "./ClientVehiclesManager";
import { toast } from "sonner@2.0.3";

export function ClientsManager() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddClient, setShowAddClient] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [newClient, setNewClient] = useState<Partial<Client>>({
    type: "particulier",
  });

  const { clients, addClient, updateClient, deleteClient, getClientDisplayName, addVehicleToClient, updateClientVehicle, deleteClientVehicle, getClientVehicles } =
    useClients();

  // Sync selectedClient when clients change (e.g., when a vehicle is added)
  useEffect(() => {
    if (selectedClient) {
      const updatedClient = clients.find((c) => c.id === selectedClient.id);
      if (updatedClient) {
        setSelectedClient(updatedClient);
      }
    }
  }, [clients]);

  const filteredClients = clients.filter(
    (client) =>
      client.nom.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (client.prenom?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false) ||
      (client.raisonSociale?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false) ||
      client.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.tel.includes(searchQuery)
  );

  const handleAddClient = () => {
    if (
      newClient.nom &&
      newClient.tel &&
      newClient.email &&
      newClient.adresse &&
      newClient.ville
    ) {
      const client: Client = {
        id: Date.now().toString(),
        type: newClient.type || "particulier",
        nom: newClient.nom,
        prenom: newClient.prenom,
        tel: newClient.tel,
        email: newClient.email,
        adresse: newClient.adresse,
        codePostal: newClient.codePostal || "",
        ville: newClient.ville,
        raisonSociale: newClient.raisonSociale,
        siret: newClient.siret,
        numeroTVA: newClient.numeroTVA,
        notes: newClient.notes,
        dateCreation: new Date().toISOString().split("T")[0],
        vehicules: [],
      };
      addClient(client);
      setNewClient({ type: "particulier" });
      setShowAddClient(false);
      toast.success("Client ajouté avec succès");
    } else {
      toast.error("Veuillez remplir tous les champs obligatoires");
    }
  };

  const handleUpdateClient = () => {
    if (selectedClient && newClient.nom && newClient.tel && newClient.email) {
      updateClient(selectedClient.id, newClient);
      setNewClient({ type: "particulier" });
      setSelectedClient(null);
      setShowAddClient(false);
      toast.success("Client modifié avec succès");
    }
  };

  const handleDeleteClient = (id: string) => {
    deleteClient(id);
    toast.success("Client supprimé");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl tracking-tight mb-2">Fiches Clients</h1>
          <p className="text-muted-foreground">
            Gérez vos clients particuliers et professionnels
          </p>
        </div>
        <Button
          onClick={() => {
            setSelectedClient(null);
            setNewClient({ type: "particulier" });
            setShowAddClient(true);
          }}
          className="shadow-3d-strong hover:glow-effect"
        >
          <Plus className="mr-2 h-5 w-5" />
          Nouveau client
        </Button>
      </div>

      {/* Search */}
      <Card3D>
        <Card className="p-4 glass-morphism border-2 shadow-3d-strong">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher par nom, email, téléphone..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </Card>
      </Card3D>

      {/* Clients List */}
      <div className="grid gap-4">
        <AnimatePresence mode="popLayout">
          {filteredClients.map((client, index) => (
            <motion.div
              key={client.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card3D>
                <Card className="p-6 glass-morphism border-2 shadow-3d-strong hover:glow-effect">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        {client.type === "professionnel" ? (
                          <Building2 className="h-5 w-5 text-blue-500" />
                        ) : (
                          <User className="h-5 w-5 text-green-500" />
                        )}
                        <h3 className="text-xl">{getClientDisplayName(client)}</h3>
                        <Badge
                          variant={client.type === "professionnel" ? "default" : "secondary"}
                        >
                          {client.type === "professionnel" ? "PRO" : "Particulier"}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        <div className="flex items-center gap-2 text-sm">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          <span>{client.tel}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Mail className="h-4 w-4 text-muted-foreground" />
                          <span>{client.email}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span>
                            {client.adresse}, {client.codePostal} {client.ville}
                          </span>
                        </div>
                        {client.siret && (
                          <div className="flex items-center gap-2 text-sm">
                            <CreditCard className="h-4 w-4 text-muted-foreground" />
                            <span>SIRET: {client.siret}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="shadow-3d">
                          <MoreVertical className="h-5 w-5" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="end"
                        className="glass-morphism border-2 shadow-3d-strong"
                      >
                        <DropdownMenuItem
                          onClick={() => {
                            setSelectedClient(client);
                            setShowDetails(true);
                          }}
                        >
                          <Eye className="mr-2 h-4 w-4" />
                          Voir les détails
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => {
                            setSelectedClient(client);
                            setNewClient(client);
                            setShowAddClient(true);
                          }}
                        >
                          <Edit className="mr-2 h-4 w-4" />
                          Modifier
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleDeleteClient(client.id)}
                          className="text-red-600"
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Supprimer
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </Card>
              </Card3D>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Add/Edit Client Dialog */}
      <Dialog open={showAddClient} onOpenChange={setShowAddClient}>
        <DialogContent className="glass-morphism border-2 shadow-3d-strong max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {selectedClient ? "Modifier le client" : "Nouveau client"}
            </DialogTitle>
            <DialogDescription>
              Ajoutez les informations du client
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="type">Type de client</Label>
              <Select
                value={newClient.type}
                onValueChange={(value: "particulier" | "professionnel") =>
                  setNewClient({ ...newClient, type: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="particulier">Particulier</SelectItem>
                  <SelectItem value="professionnel">Professionnel</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {newClient.type === "professionnel" && (
              <div className="space-y-2">
                <Label htmlFor="raisonSociale">Raison sociale *</Label>
                <Input
                  id="raisonSociale"
                  placeholder="Nom de l'entreprise"
                  value={newClient.raisonSociale || ""}
                  onChange={(e) =>
                    setNewClient({ ...newClient, raisonSociale: e.target.value })
                  }
                />
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="nom">Nom *</Label>
                <Input
                  id="nom"
                  placeholder="Nom"
                  value={newClient.nom || ""}
                  onChange={(e) => setNewClient({ ...newClient, nom: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="prenom">Prénom {newClient.type === "particulier" && "*"}</Label>
                <Input
                  id="prenom"
                  placeholder="Prénom"
                  value={newClient.prenom || ""}
                  onChange={(e) => setNewClient({ ...newClient, prenom: e.target.value })}
                />
              </div>
            </div>

            {newClient.type === "professionnel" && (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="siret">SIRET</Label>
                  <Input
                    id="siret"
                    placeholder="123 456 789 00012"
                    value={newClient.siret || ""}
                    onChange={(e) => setNewClient({ ...newClient, siret: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="numeroTVA">Numéro de TVA</Label>
                  <Input
                    id="numeroTVA"
                    placeholder="FR12345678901"
                    value={newClient.numeroTVA || ""}
                    onChange={(e) => setNewClient({ ...newClient, numeroTVA: e.target.value })}
                  />
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="tel">Téléphone *</Label>
                <Input
                  id="tel"
                  placeholder="06 12 34 56 78"
                  value={newClient.tel || ""}
                  onChange={(e) => setNewClient({ ...newClient, tel: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="email@exemple.com"
                  value={newClient.email || ""}
                  onChange={(e) => setNewClient({ ...newClient, email: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="adresse">Adresse *</Label>
              <Input
                id="adresse"
                placeholder="15 rue de la Paix"
                value={newClient.adresse || ""}
                onChange={(e) => setNewClient({ ...newClient, adresse: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="codePostal">Code postal</Label>
                <Input
                  id="codePostal"
                  placeholder="75001"
                  value={newClient.codePostal || ""}
                  onChange={(e) => setNewClient({ ...newClient, codePostal: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ville">Ville *</Label>
                <Input
                  id="ville"
                  placeholder="Paris"
                  value={newClient.ville || ""}
                  onChange={(e) => setNewClient({ ...newClient, ville: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                placeholder="Notes additionnelles..."
                value={newClient.notes || ""}
                onChange={(e) => setNewClient({ ...newClient, notes: e.target.value })}
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setShowAddClient(false);
                setSelectedClient(null);
                setNewClient({ type: "particulier" });
              }}
            >
              Annuler
            </Button>
            <Button
              onClick={selectedClient ? handleUpdateClient : handleAddClient}
              className="shadow-3d-strong"
            >
              {selectedClient ? "Enregistrer" : "Ajouter"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Details Dialog */}
      <Dialog open={showDetails} onOpenChange={setShowDetails}>
        <DialogContent className="glass-morphism border-2 shadow-3d-strong max-w-2xl">
          <DialogHeader>
            <DialogTitle>Fiche client</DialogTitle>
            <DialogDescription>
              Informations détaillées du client et gestion de ses véhicules
            </DialogDescription>
          </DialogHeader>

          {selectedClient && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                {selectedClient.type === "professionnel" ? (
                  <Building2 className="h-6 w-6 text-blue-500" />
                ) : (
                  <User className="h-6 w-6 text-green-500" />
                )}
                <div>
                  <h3 className="text-xl">{getClientDisplayName(selectedClient)}</h3>
                  <Badge
                    variant={selectedClient.type === "professionnel" ? "default" : "secondary"}
                  >
                    {selectedClient.type === "professionnel" ? "Professionnel" : "Particulier"}
                  </Badge>
                </div>
              </div>

              {selectedClient.type === "professionnel" && selectedClient.raisonSociale && (
                <div>
                  <Label className="text-muted-foreground">Raison sociale</Label>
                  <p className="text-lg">{selectedClient.raisonSociale}</p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Nom</Label>
                  <p className="text-lg">{selectedClient.nom}</p>
                </div>
                {selectedClient.prenom && (
                  <div>
                    <Label className="text-muted-foreground">Prénom</Label>
                    <p className="text-lg">{selectedClient.prenom}</p>
                  </div>
                )}
              </div>

              {selectedClient.type === "professionnel" && (
                <div className="grid grid-cols-2 gap-4">
                  {selectedClient.siret && (
                    <div>
                      <Label className="text-muted-foreground">SIRET</Label>
                      <p className="text-lg">{selectedClient.siret}</p>
                    </div>
                  )}
                  {selectedClient.numeroTVA && (
                    <div>
                      <Label className="text-muted-foreground">Numéro de TVA</Label>
                      <p className="text-lg">{selectedClient.numeroTVA}</p>
                    </div>
                  )}
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Téléphone</Label>
                  <p className="text-lg">{selectedClient.tel}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Email</Label>
                  <p className="text-lg">{selectedClient.email}</p>
                </div>
              </div>

              <div>
                <Label className="text-muted-foreground">Adresse complète</Label>
                <p className="text-lg">
                  {selectedClient.adresse}
                  <br />
                  {selectedClient.codePostal} {selectedClient.ville}
                </p>
              </div>

              {selectedClient.notes && (
                <div>
                  <Label className="text-muted-foreground">Notes</Label>
                  <p>{selectedClient.notes}</p>
                </div>
              )}

              <div>
                <Label className="text-muted-foreground">Client depuis le</Label>
                <p>{new Date(selectedClient.dateCreation).toLocaleDateString("fr-FR")}</p>
              </div>

              {/* Vehicle Manager */}
              <div className="pt-4 border-t">
                <ClientVehiclesManager
                  clientId={selectedClient.id}
                  vehicles={selectedClient.vehicules}
                  onAddVehicle={(vehicle) => {
                    addVehicleToClient(selectedClient.id, vehicle);
                    // Update selectedClient to reflect the new vehicle
                    const updatedClient = clients.find((c) => c.id === selectedClient.id);
                    if (updatedClient) {
                      setSelectedClient(updatedClient);
                    }
                  }}
                  onUpdateVehicle={(vehicleId, vehicle) => {
                    updateClientVehicle(selectedClient.id, vehicleId, vehicle);
                    // Update selectedClient to reflect the changes
                    const updatedClient = clients.find((c) => c.id === selectedClient.id);
                    if (updatedClient) {
                      setSelectedClient(updatedClient);
                    }
                  }}
                  onDeleteVehicle={(vehicleId) => {
                    deleteClientVehicle(selectedClient.id, vehicleId);
                    // Update selectedClient to reflect the deletion
                    const updatedClient = clients.find((c) => c.id === selectedClient.id);
                    if (updatedClient) {
                      setSelectedClient(updatedClient);
                    }
                  }}
                />
              </div>
            </div>
          )}

          <DialogFooter>
            <Button onClick={() => setShowDetails(false)}>Fermer</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}