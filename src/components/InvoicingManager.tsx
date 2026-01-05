import { useState } from "react";
import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Card3D } from "./Card3D";
import { FileText, Download, Eye, Plus, DollarSign, Trash2, X } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { toast } from "sonner@2.0.3";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { useClients } from "./ClientContext";
import { Textarea } from "./ui/textarea";

interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  tva: number; // 5.5, 10, 20
}

interface Invoice {
  id: string;
  client: string;
  clientId: string;
  vehicleId?: string;
  vehicleInfo?: string; // Immatriculation + Marque + Modèle
  kilometrage?: number;
  date: string;
  amount: number;
  status: "paid" | "pending" | "overdue";
  dueDate: string;
  items: InvoiceItem[];
  notes?: string;
}

export function InvoicingManager() {
  const { clients, getClientDisplayName } = useClients();
  const [invoices, setInvoices] = useState<Invoice[]>([
    {
      id: "FAC-2026-001",
      client: "Entreprise ABC",
      clientId: "1",
      date: "2026-01-03",
      amount: 2450,
      status: "paid",
      dueDate: "2026-01-17",
      items: [],
    },
    {
      id: "FAC-2026-002",
      client: "Société XYZ",
      clientId: "2",
      date: "2026-01-02",
      amount: 1850,
      status: "pending",
      dueDate: "2026-01-16",
      items: [],
    },
    {
      id: "FAC-2025-089",
      client: "SARL Dupont",
      clientId: "3",
      date: "2025-12-28",
      amount: 3200,
      status: "overdue",
      dueDate: "2025-12-31",
      items: [],
    },
    {
      id: "FAC-2025-088",
      client: "Auto Transport",
      clientId: "1",
      date: "2025-12-20",
      amount: 1650,
      status: "paid",
      dueDate: "2026-01-03",
      items: [],
    },
  ]);

  const [showCreateInvoice, setShowCreateInvoice] = useState(false);
  const [selectedClientId, setSelectedClientId] = useState("");
  const [selectedVehicleId, setSelectedVehicleId] = useState("");
  const [kilometrage, setKilometrage] = useState("");
  const [invoiceDate, setInvoiceDate] = useState(new Date().toISOString().split("T")[0]);
  const [dueDate, setDueDate] = useState("");
  const [invoiceItems, setInvoiceItems] = useState<InvoiceItem[]>([]);
  const [notes, setNotes] = useState("");

  const addInvoiceItem = () => {
    const newItem: InvoiceItem = {
      id: Date.now().toString(),
      description: "",
      quantity: 1,
      unitPrice: 0,
      tva: 20, // Default TVA
    };
    setInvoiceItems([...invoiceItems, newItem]);
  };

  const updateInvoiceItem = (id: string, field: keyof InvoiceItem, value: string | number) => {
    setInvoiceItems(
      invoiceItems.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const removeInvoiceItem = (id: string) => {
    setInvoiceItems(invoiceItems.filter((item) => item.id !== id));
  };

  const calculateTotal = () => {
    return invoiceItems.reduce((total, item) => total + item.quantity * item.unitPrice, 0);
  };

  const calculateTVA = () => {
    return invoiceItems.reduce((total, item) => total + item.quantity * item.unitPrice * (item.tva / 100), 0);
  };

  const calculateTTC = () => {
    return calculateTotal() + calculateTVA();
  };

  const handleCreateInvoice = () => {
    if (!selectedClientId || invoiceItems.length === 0) {
      toast.error("Veuillez sélectionner un client et ajouter au moins une ligne");
      return;
    }

    const selectedClient = clients.find((c) => c.id === selectedClientId);
    if (!selectedClient) return;

    // Get vehicle info if selected
    let vehicleInfo = undefined;
    if (selectedVehicleId) {
      const vehicle = selectedClient.vehicules.find((v) => v.id === selectedVehicleId);
      if (vehicle) {
        vehicleInfo = `${vehicle.immatriculation} - ${vehicle.marque} ${vehicle.modele} (${vehicle.annee})`;
      }
    }

    const newInvoice: Invoice = {
      id: `FAC-2026-${String(invoices.length + 1).padStart(3, "0")}`,
      client: getClientDisplayName(selectedClient),
      clientId: selectedClientId,
      vehicleId: selectedVehicleId || undefined,
      vehicleInfo,
      kilometrage: kilometrage ? Number(kilometrage) : undefined,
      date: invoiceDate,
      amount: calculateTTC(),
      status: "pending",
      dueDate: dueDate || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      items: invoiceItems,
      notes,
    };

    setInvoices([newInvoice, ...invoices]);
    setShowCreateInvoice(false);
    resetForm();
    toast.success("Facture créée avec succès");
  };

  const resetForm = () => {
    setSelectedClientId("");
    setSelectedVehicleId("");
    setKilometrage("");
    setInvoiceDate(new Date().toISOString().split("T")[0]);
    setDueDate("");
    setInvoiceItems([]);
    setNotes("");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-green-500/10 text-green-600 border-green-500/20";
      case "pending":
        return "bg-orange-500/10 text-orange-600 border-orange-500/20";
      case "overdue":
        return "bg-red-500/10 text-red-600 border-red-500/20";
      default:
        return "";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "paid":
        return "Payée";
      case "pending":
        return "En attente";
      case "overdue":
        return "En retard";
      default:
        return status;
    }
  };

  const stats = [
    { label: "Total facturé (mois)", value: "28,450 €", color: "from-blue-500 to-blue-600" },
    { label: "Payé", value: "18,230 €", color: "from-green-500 to-green-600" },
    { label: "En attente", value: "8,120 €", color: "from-orange-500 to-orange-600" },
    { label: "En retard", value: "2,100 €", color: "from-red-500 to-red-600" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl tracking-tight">Facturation</h2>
          <p className="text-muted-foreground">Gérez vos factures et paiements</p>
        </div>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            className="shadow-3d-strong hover:glow-effect-strong"
            onClick={() => setShowCreateInvoice(true)}
          >
            <Plus className="mr-2 h-4 w-4" />
            Nouvelle facture
          </Button>
        </motion.div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card3D>
              <Card className="p-6 shadow-3d-strong border-2 hover:glow-effect-strong transition-all glass-morphism">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-3xl tracking-tight">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color}`}>
                    <DollarSign className="h-6 w-6 text-white" />
                  </div>
                </div>
              </Card>
            </Card3D>
          </motion.div>
        ))}
      </div>

      {/* Liste des factures */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card3D>
          <Card className="p-6 shadow-3d-strong border-2 glass-morphism">
            <h3 className="text-xl mb-4">Factures récentes</h3>
            <div className="space-y-3">
              {invoices.map((invoice, index) => (
                <motion.div
                  key={invoice.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <Card className="p-4 hover:shadow-3d-strong transition-all group">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600">
                          <FileText className="h-5 w-5 text-white" />
                        </div>

                        <div>
                          <div className="flex items-center gap-3 mb-1">
                            <h4 className="font-medium">{invoice.id}</h4>
                            <Badge className={getStatusColor(invoice.status)}>
                              {getStatusLabel(invoice.status)}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{invoice.client}</p>
                          {invoice.vehicleInfo && (
                            <p className="text-xs text-muted-foreground mt-0.5">
                              🚗 {invoice.vehicleInfo}
                              {invoice.kilometrage && ` - ${invoice.kilometrage.toLocaleString()} km`}
                            </p>
                          )}
                          <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                            <span>
                              Émise le {new Date(invoice.date).toLocaleDateString("fr-FR")}
                            </span>
                            <span>
                              Échéance: {new Date(invoice.dueDate).toLocaleDateString("fr-FR")}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-xl font-medium">{invoice.amount.toLocaleString()} €</p>
                        </div>

                        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => toast.info("Aperçu de la facture")}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => toast.success("Téléchargement en cours")}
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </Card>
        </Card3D>
      </motion.div>

      {/* Dialog pour créer une facture */}
      <Dialog open={showCreateInvoice} onOpenChange={setShowCreateInvoice}>
        <DialogContent className="sm:max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Nouvelle facture</DialogTitle>
            <DialogDescription>
              Créez une nouvelle facture pour l'un de vos clients.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {/* Informations générales */}
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="client">Client *</Label>
                <Select 
                  value={selectedClientId} 
                  onValueChange={(value) => {
                    setSelectedClientId(value);
                    setSelectedVehicleId(""); // Reset vehicle when client changes
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionnez un client" />
                  </SelectTrigger>
                  <SelectContent>
                    {clients.map((client) => (
                      <SelectItem key={client.id} value={client.id}>
                        {getClientDisplayName(client)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="date">Date de facture</Label>
                <Input
                  type="date"
                  id="date"
                  value={invoiceDate}
                  onChange={(e) => setInvoiceDate(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dueDate">Date d'échéance</Label>
                <Input
                  type="date"
                  id="dueDate"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  placeholder="30 jours par défaut"
                />
              </div>
            </div>

            {/* Informations véhicule et kilométrage */}
            {selectedClientId && (
              <Card className="p-4 bg-gradient-to-br from-blue-500/5 to-purple-500/5 border-2">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="vehicle">Véhicule concerné</Label>
                    <Select value={selectedVehicleId} onValueChange={setSelectedVehicleId}>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionnez un véhicule (optionnel)" />
                      </SelectTrigger>
                      <SelectContent>
                        {(() => {
                          const client = clients.find((c) => c.id === selectedClientId);
                          if (!client || !client.vehicules || client.vehicules.length === 0) {
                            return (
                              <SelectItem value="none" disabled>
                                Aucun véhicule enregistré pour ce client
                              </SelectItem>
                            );
                          }
                          return client.vehicules.map((vehicle) => (
                            <SelectItem key={vehicle.id} value={vehicle.id}>
                              {vehicle.immatriculation} - {vehicle.marque} {vehicle.modele} ({vehicle.annee})
                            </SelectItem>
                          ));
                        })()}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="kilometrage">Kilométrage lors de l'intervention</Label>
                    <Input
                      type="number"
                      id="kilometrage"
                      min="0"
                      step="1"
                      value={kilometrage}
                      onChange={(e) => setKilometrage(e.target.value)}
                      placeholder="Ex: 45000"
                    />
                  </div>
                </div>
              </Card>
            )}

            {/* Lignes de facture */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>Lignes de facture *</Label>
                <Button variant="outline" size="sm" onClick={addInvoiceItem}>
                  <Plus className="mr-2 h-4 w-4" />
                  Ajouter une ligne
                </Button>
              </div>

              {invoiceItems.length > 0 ? (
                <Card className="overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b bg-muted/50">
                          <th className="text-left p-3 text-sm font-medium">Description</th>
                          <th className="text-right p-3 text-sm font-medium w-24">Qté</th>
                          <th className="text-right p-3 text-sm font-medium w-32">P.U. HT</th>
                          <th className="text-right p-3 text-sm font-medium w-24">TVA</th>
                          <th className="text-right p-3 text-sm font-medium w-32">Total HT</th>
                          <th className="text-right p-3 text-sm font-medium w-32">Total TTC</th>
                          <th className="w-12"></th>
                        </tr>
                      </thead>
                      <tbody>
                        {invoiceItems.map((item, index) => {
                          const totalHT = item.quantity * item.unitPrice;
                          const tvaAmount = totalHT * (item.tva / 100);
                          const totalTTC = totalHT + tvaAmount;

                          return (
                            <tr key={item.id} className={index % 2 === 0 ? "bg-muted/20" : ""}>
                              <td className="p-2">
                                <Input
                                  type="text"
                                  placeholder="Pièce / Service"
                                  value={item.description}
                                  onChange={(e) =>
                                    updateInvoiceItem(item.id, "description", e.target.value)
                                  }
                                  className="border-0 bg-transparent focus-visible:ring-1"
                                />
                              </td>
                              <td className="p-2">
                                <Input
                                  type="number"
                                  min="0"
                                  step="1"
                                  value={item.quantity}
                                  onChange={(e) =>
                                    updateInvoiceItem(item.id, "quantity", Number(e.target.value))
                                  }
                                  className="text-right border-0 bg-transparent focus-visible:ring-1"
                                />
                              </td>
                              <td className="p-2">
                                <Input
                                  type="number"
                                  min="0"
                                  step="0.01"
                                  value={item.unitPrice}
                                  onChange={(e) =>
                                    updateInvoiceItem(item.id, "unitPrice", Number(e.target.value))
                                  }
                                  className="text-right border-0 bg-transparent focus-visible:ring-1"
                                />
                              </td>
                              <td className="p-2">
                                <Select
                                  value={String(item.tva)}
                                  onValueChange={(value) =>
                                    updateInvoiceItem(item.id, "tva", Number(value))
                                  }
                                >
                                  <SelectTrigger className="border-0 bg-transparent focus:ring-1">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="0">0%</SelectItem>
                                    <SelectItem value="5.5">5.5%</SelectItem>
                                    <SelectItem value="10">10%</SelectItem>
                                    <SelectItem value="20">20%</SelectItem>
                                  </SelectContent>
                                </Select>
                              </td>
                              <td className="p-2 text-right font-medium">
                                {totalHT.toFixed(2)} €
                              </td>
                              <td className="p-2 text-right font-medium">
                                {totalTTC.toFixed(2)} €
                              </td>
                              <td className="p-2">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => removeInvoiceItem(item.id)}
                                  className="h-8 w-8"
                                >
                                  <Trash2 className="h-4 w-4 text-destructive" />
                                </Button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </Card>
              ) : (
                <Card className="p-8 text-center">
                  <p className="text-muted-foreground">
                    Aucune ligne de facture. Cliquez sur "Ajouter une ligne" pour commencer.
                  </p>
                </Card>
              )}
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <Label>Notes / Conditions de paiement</Label>
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ex: Paiement sous 30 jours, escompte 2% si paiement sous 8 jours..."
                rows={3}
              />
            </div>

            {/* Totaux */}
            {invoiceItems.length > 0 && (
              <Card className="p-6 bg-gradient-to-br from-primary/5 to-primary/10 border-2">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Total HT</span>
                    <span className="text-xl font-medium">
                      {calculateTotal().toFixed(2)} €
                    </span>
                  </div>
                  
                  {/* Détail TVA par taux */}
                  {Array.from(
                    new Set(invoiceItems.map((item) => item.tva))
                  ).map((tvaRate, index) => {
                    const tvaForRate = invoiceItems
                      .filter((item) => item.tva === tvaRate)
                      .reduce(
                        (total, item) =>
                          total + item.quantity * item.unitPrice * (item.tva / 100),
                        0
                      );
                    return (
                      <div key={`tva-${tvaRate}-${index}`} className="flex justify-between items-center text-sm">
                        <span className="text-muted-foreground">TVA {tvaRate}%</span>
                        <span>{tvaForRate.toFixed(2)} €</span>
                      </div>
                    );
                  })}

                  <div className="border-t pt-3 flex justify-between items-center">
                    <span className="text-lg font-semibold">Total TTC</span>
                    <span className="text-2xl font-bold text-primary">
                      {calculateTTC().toFixed(2)} €
                    </span>
                  </div>
                </div>
              </Card>
            )}
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setShowCreateInvoice(false);
                resetForm();
              }}
            >
              Annuler
            </Button>
            <Button type="button" onClick={handleCreateInvoice} className="shadow-3d-strong">
              <FileText className="mr-2 h-4 w-4" />
              Créer la facture
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}