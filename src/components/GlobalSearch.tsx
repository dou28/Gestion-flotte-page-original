import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, X, Car, Users, Building2, MapPin, Wrench, Calendar, ChevronRight, FileText, File, FileSpreadsheet, FileImage } from "lucide-react";
import { Input } from "./ui/input";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card3D } from "./Card3D";

interface SearchResult {
  id: string;
  type: "vehicle" | "driver" | "company" | "trip" | "maintenance" | "document";
  title: string;
  subtitle: string;
  details: string[];
  metadata?: Record<string, string>;
  source?: string; // Nouveau: indique la source du résultat
  documentType?: string; // Nouveau: type de document (pdf, word, excel, etc.)
}

// Données mock pour la recherche
const mockData: SearchResult[] = [
  // Véhicules
  {
    id: "v1",
    type: "vehicle",
    title: "ABC-123-FR",
    subtitle: "Renault Master - Fourgon",
    details: ["Actif", "Dernière révision: 15/12/2025", "Prochain entretien: 15/01/2026"],
    metadata: { chauffeur: "Jean Dupont", km: "45,230 km", statut: "En service", photo: "https://images.unsplash.com/photo-1620455800201-7f00aeef12ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWxpdmVyeSUyMHZhbiUyMHRydWNrfGVufDF8fHx8MTc2NzQ5NTY3MHww&ixlib=rb-4.1.0&q=80&w=1080" },
    source: "Base de données véhicules"
  },
  {
    id: "v2",
    type: "vehicle",
    title: "XYZ-456-FR",
    subtitle: "Mercedes Sprinter - Van",
    details: ["En maintenance", "Réparation freins", "Retour prévu: 10/01/2026"],
    metadata: { chauffeur: "Marie Martin", km: "82,450 km", statut: "Maintenance", photo: "https://images.unsplash.com/photo-1742858492775-8f58f645aa12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMGNhcmdvJTIwdmFufGVufDF8fHx8MTc2NzQ5NTY3MHww&ixlib=rb-4.1.0&q=80&w=1080" },
    source: "Base de données véhicules"
  },
  {
    id: "v3",
    type: "vehicle",
    title: "DEF-789-FR",
    subtitle: "Peugeot Boxer - Utilitaire",
    details: ["Actif", "Dernière révision: 20/12/2025", "Excellent état"],
    metadata: { chauffeur: "Pierre Durand", km: "23,100 km", statut: "En service", photo: "https://images.unsplash.com/photo-1759671934974-a4928e049dec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tZXJjaWFsJTIwdHJ1Y2slMjB0cmFuc3BvcnR8ZW58MXx8fHwxNzY3NDk1NjcxfDA&ixlib=rb-4.1.0&q=80&w=1080" },
    source: "Base de données véhicules"
  },
  
  // Chauffeurs
  {
    id: "d1",
    type: "driver",
    title: "Jean Dupont",
    subtitle: "Chauffeur Senior - 8 ans d'expérience",
    details: ["Permis C, CE", "Véhicule: ABC-123-FR", "342 trajets ce mois"],
    metadata: { tel: "06 12 34 56 78", email: "j.dupont@fleet.com", statut: "Disponible" },
    source: "Base de données chauffeurs"
  },
  {
    id: "d2",
    type: "driver",
    title: "Marie Martin",
    subtitle: "Chauffeur - 3 ans d'expérience",
    details: ["Permis B, C", "Véhicule: XYZ-456-FR", "189 trajets ce mois"],
    metadata: { tel: "06 98 76 54 32", email: "m.martin@fleet.com", statut: "En congé" },
    source: "Base de données chauffeurs"
  },
  {
    id: "d3",
    type: "driver",
    title: "Pierre Durand",
    subtitle: "Chauffeur - 5 ans d'expérience",
    details: ["Permis C", "Véhicule: DEF-789-FR", "267 trajets ce mois"],
    metadata: { tel: "06 55 44 33 22", email: "p.durand@fleet.com", statut: "En route" },
    source: "Base de données chauffeurs"
  },
  
  // Entreprises
  {
    id: "c1",
    type: "company",
    title: "Transport Express",
    subtitle: "Client Premium - Paris",
    details: ["12 véhicules assignés", "8 chauffeurs", "1250 trajets/mois"],
    metadata: { contact: "Sophie Bernard", tel: "01 23 45 67 89", statut: "Actif" },
    source: "Base de données clients"
  },
  {
    id: "c2",
    type: "company",
    title: "Logistique Pro",
    subtitle: "Client Standard - Lyon",
    details: ["5 véhicules assignés", "4 chauffeurs", "450 trajets/mois"],
    metadata: { contact: "Marc Dubois", tel: "04 56 78 90 12", statut: "Actif" },
    source: "Base de données clients"
  },
  
  // Trajets
  {
    id: "t1",
    type: "trip",
    title: "Paris → Lyon",
    subtitle: "ABC-123-FR - Jean Dupont",
    details: ["Départ: 03/01/2026 08:00", "Arrivée: 03/01/2026 12:30", "465 km"],
    metadata: { statut: "Terminé", client: "Transport Express", revenus: "380 €" },
    source: "Historique des trajets"
  },
  {
    id: "t2",
    type: "trip",
    title: "Lyon → Marseille",
    subtitle: "DEF-789-FR - Pierre Durand",
    details: ["Départ: 04/01/2026 06:00", "Arrivée estimée: 04/01/2026 09:30", "315 km"],
    metadata: { statut: "En cours", client: "Logistique Pro", revenus: "250 €" },
    source: "Historique des trajets"
  },
  
  // Maintenance
  {
    id: "m1",
    type: "maintenance",
    title: "Révision complète - ABC-123-FR",
    subtitle: "Effectuée le 15/12/2025",
    details: ["Vidange", "Freins vérifiés", "Pneus OK", "Coût: 450 €"],
    metadata: { garage: "Auto Service Plus", technicien: "Laurent Petit", statut: "Terminé" },
    source: "Historique maintenance"
  },
  {
    id: "m2",
    type: "maintenance",
    title: "Réparation freins - XYZ-456-FR",
    subtitle: "En cours - Garage Mécanique Pro",
    details: ["Remplacement plaquettes", "Disques à changer", "Coût estimé: 680 €"],
    metadata: { garage: "Mécanique Pro", technicien: "Ahmed Karim", statut: "En cours" },
    source: "Historique maintenance"
  },

  // DOCUMENTS - Nouveau !
  {
    id: "doc1",
    type: "document",
    title: "Contrat_ABC-123-FR_2026.pdf",
    subtitle: "Contrat de location véhicule ABC-123-FR",
    details: ["Contient: ABC-123-FR, Jean Dupont, Transport Express", "Signé le 02/01/2026", "Durée: 12 mois"],
    metadata: { taille: "2.3 MB", dossier: "Contrats 2026", statut: "Actif" },
    source: "Documents/Contrats 2026",
    documentType: "pdf"
  },
  {
    id: "doc2",
    type: "document",
    title: "Facture_ABC-123_Janvier.pdf",
    subtitle: "Facture mensuelle pour ABC-123-FR",
    details: ["Contient: ABC-123-FR, 1250 km parcourus", "Montant: 2,450 €", "Date: 31/01/2026"],
    metadata: { taille: "456 KB", dossier: "Factures", statut: "Payée" },
    source: "Documents/Factures",
    documentType: "pdf"
  },
  {
    id: "doc3",
    type: "document",
    title: "Planning_Chauffeurs_ABC-123.xlsx",
    subtitle: "Planning de Jean Dupont sur ABC-123-FR",
    details: ["Contient: ABC-123-FR, Jean Dupont, 24 missions planifiées", "Période: Janvier 2026"],
    metadata: { taille: "890 KB", dossier: "Rapports mensuels", statut: "Actif" },
    source: "Documents/Rapports mensuels",
    documentType: "excel"
  },
  {
    id: "doc4",
    type: "document",
    title: "Contrat_XYZ-456-FR_Client.pdf",
    subtitle: "Contrat client pour véhicule XYZ-456-FR",
    details: ["Contient: XYZ-456-FR, Marie Martin, Logistique Pro", "Signé le 15/12/2025", "Durée: 6 mois"],
    metadata: { taille: "1.8 MB", dossier: "Contrats 2026", statut: "Actif" },
    source: "Documents/Contrats 2026",
    documentType: "pdf"
  },
  {
    id: "doc5",
    type: "document",
    title: "Rapport_Maintenance_ABC-123.docx",
    subtitle: "Historique maintenance ABC-123-FR",
    details: ["Contient: ABC-123-FR, 5 interventions en 2025", "Dernière révision: 15/12/2025", "Prochaine: 15/01/2026"],
    metadata: { taille: "234 KB", dossier: "Documents légaux", statut: "À jour" },
    source: "Documents/Documents légaux",
    documentType: "word"
  },
  {
    id: "doc6",
    type: "document",
    title: "Photo_ABC-123_Avant.jpg",
    subtitle: "Photo du véhicule ABC-123-FR",
    details: ["Contient: ABC-123-FR", "Prise le: 02/01/2026", "Lieu: Garage principal"],
    metadata: { taille: "3.2 MB", dossier: "Photos véhicules", statut: "Archive" },
    source: "Documents/Photos véhicules",
    documentType: "image"
  },
  {
    id: "doc7",
    type: "document",
    title: "Devis_Reparation_XYZ-456.pdf",
    subtitle: "Devis réparation pour XYZ-456-FR",
    details: ["Contient: XYZ-456-FR, freins à remplacer", "Montant: 680 €", "Garage: Mécanique Pro"],
    metadata: { taille: "512 KB", dossier: "Factures", statut: "Accepté" },
    source: "Documents/Factures",
    documentType: "pdf"
  },
  {
    id: "doc8",
    type: "document",
    title: "Transport_Express_Contrat_Global.pdf",
    subtitle: "Contrat global Transport Express",
    details: ["Contient: Transport Express, 12 véhicules dont ABC-123-FR", "Montant annuel: 145,000 €", "Valide jusqu'au 31/12/2026"],
    metadata: { taille: "4.1 MB", dossier: "Contrats 2026", statut: "Actif" },
    source: "Documents/Contrats 2026",
    documentType: "pdf"
  },
];

const typeConfig = {
  vehicle: { icon: Car, label: "Véhicule", color: "from-blue-500 to-blue-600" },
  driver: { icon: Users, label: "Chauffeur", color: "from-green-500 to-green-600" },
  company: { icon: Building2, label: "Entreprise", color: "from-purple-500 to-purple-600" },
  trip: { icon: MapPin, label: "Trajet", color: "from-orange-500 to-orange-600" },
  maintenance: { icon: Wrench, label: "Maintenance", color: "from-red-500 to-red-600" },
  document: { icon: FileText, label: "Document", color: "from-indigo-500 to-indigo-600" },
};

const documentIcons: Record<string, any> = {
  pdf: FileText,
  word: File,
  excel: FileSpreadsheet,
  image: FileImage,
};

export function GlobalSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedResult, setSelectedResult] = useState<SearchResult | null>(null);

  useEffect(() => {
    if (query.length >= 2) {
      const filtered = mockData.filter((item) => {
        const searchStr = query.toLowerCase();
        return (
          item.title.toLowerCase().includes(searchStr) ||
          item.subtitle.toLowerCase().includes(searchStr) ||
          item.details.some((d) => d.toLowerCase().includes(searchStr)) ||
          Object.values(item.metadata || {}).some((v) =>
            v.toLowerCase().includes(searchStr)
          )
        );
      });
      setResults(filtered);
      setIsOpen(true);
    } else {
      setResults([]);
      setIsOpen(false);
    }
  }, [query]);

  const groupedResults = results.reduce((acc, result) => {
    if (!acc[result.type]) {
      acc[result.type] = [];
    }
    acc[result.type].push(result);
    return acc;
  }, {} as Record<string, SearchResult[]>);

  const handleClear = () => {
    setQuery("");
    setResults([]);
    setIsOpen(false);
    setSelectedResult(null);
  };

  const handleSelectResult = (result: SearchResult) => {
    setSelectedResult(result);
  };

  return (
    <>
      <div className="relative w-full max-w-2xl">
        <motion.div
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          className="relative"
        >
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground z-10" />
          <Input
            type="text"
            placeholder="Rechercher (immatriculation, chauffeur, entreprise, trajet...)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-12 pr-12 h-12 shadow-3d-strong glass-morphism border-2 focus:glow-effect-strong transition-all"
          />
          {query && (
            <motion.button
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleClear}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10"
            >
              <X className="h-5 w-5 text-muted-foreground hover:text-foreground transition-colors" />
            </motion.button>
          )}
        </motion.div>

        {/* Résultats de recherche */}
        <AnimatePresence>
          {isOpen && results.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              className="absolute top-full mt-2 w-full z-50"
            >
              <Card className="max-h-[600px] overflow-y-auto shadow-3d-strong glass-morphism border-2">
                <div className="p-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground">
                      {results.length} résultat{results.length > 1 ? "s" : ""} trouvé{results.length > 1 ? "s" : ""}
                    </p>
                    <Button variant="ghost" size="sm" onClick={handleClear}>
                      Fermer
                    </Button>
                  </div>

                  {Object.entries(groupedResults).map(([type, items]) => {
                    const config = typeConfig[type as keyof typeof typeConfig];
                    return (
                      <div key={type} className="space-y-2">
                        <div className="flex items-center gap-2 px-2">
                          <div className={`p-2 rounded-lg bg-gradient-to-br ${config.color}`}>
                            <config.icon className="h-4 w-4 text-white" />
                          </div>
                          <h3 className="font-medium">{config.label}s</h3>
                          <Badge variant="secondary">{items.length}</Badge>
                        </div>

                        <div className="space-y-2">
                          {items.map((item) => (
                            <motion.div
                              key={item.id}
                              whileHover={{ scale: 1.01, x: 5 }}
                              className="cursor-pointer"
                              onClick={() => handleSelectResult(item)}
                            >
                              <Card className="p-3 hover:bg-accent transition-colors border">
                                <div className="flex items-start justify-between gap-3">
                                  {/* Photo du véhicule pour les véhicules */}
                                  {item.type === "vehicle" && item.metadata?.photo && (
                                    <div className="flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden bg-secondary">
                                      <img
                                        src={item.metadata.photo}
                                        alt={item.title}
                                        className="w-full h-full object-cover"
                                      />
                                    </div>
                                  )}
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                                      {item.type === "document" && item.documentType && (
                                        <div className={`p-1.5 rounded-md bg-gradient-to-br ${
                                          item.documentType === "pdf" ? "from-red-500 to-red-600" :
                                          item.documentType === "word" ? "from-blue-500 to-blue-600" :
                                          item.documentType === "excel" ? "from-green-500 to-green-600" :
                                          "from-purple-500 to-purple-600"
                                        }`}>
                                          {(() => {
                                            const DocIcon = documentIcons[item.documentType] || FileText;
                                            return <DocIcon className="h-3 w-3 text-white" />;
                                          })()}
                                        </div>
                                      )}
                                      <p className="font-medium truncate">{item.title}</p>
                                      {item.metadata?.statut && (
                                        <Badge
                                          variant="outline"
                                          className={`text-xs ${
                                            item.metadata.statut === "Actif" || item.metadata.statut === "En service" || item.metadata.statut === "Disponible"
                                              ? "bg-green-500/10 text-green-600 border-green-500/20"
                                              : item.metadata.statut === "En cours" || item.metadata.statut === "En route"
                                              ? "bg-blue-500/10 text-blue-600 border-blue-500/20"
                                              : "bg-orange-500/10 text-orange-600 border-orange-500/20"
                                          }`}
                                        >
                                          {item.metadata.statut}
                                        </Badge>
                                      )}
                                    </div>
                                    <p className="text-sm text-muted-foreground mb-2">
                                      {item.subtitle}
                                    </p>
                                    {/* Badge source pour les documents */}
                                    {item.source && (
                                      <div className="mb-2">
                                        <Badge variant="outline" className="text-xs bg-indigo-500/10 text-indigo-600 border-indigo-500/20">
                                          📁 {item.source}
                                        </Badge>
                                      </div>
                                    )}
                                    <div className="flex flex-wrap gap-2">
                                      {item.details.slice(0, 2).map((detail, idx) => (
                                        <span
                                          key={idx}
                                          className="text-xs px-2 py-1 rounded-md bg-secondary text-secondary-foreground"
                                        >
                                          {detail}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                  <ChevronRight className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                                </div>
                              </Card>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </motion.div>
          )}

          {isOpen && results.length === 0 && query.length >= 2 && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full mt-2 w-full z-50"
            >
              <Card className="p-8 text-center shadow-3d-strong glass-morphism border-2">
                <Search className="h-12 w-12 mx-auto mb-3 text-muted-foreground opacity-50" />
                <p className="text-muted-foreground">Aucun résultat pour "{query}"</p>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Détails du résultat sélectionné */}
      <AnimatePresence>
        {selectedResult && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedResult(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl"
            >
              <Card3D intensity="high">
                <Card className="shadow-3d-strong glass-morphism border-2 overflow-hidden">
                  {/* Header */}
                  <div className={`p-6 bg-gradient-to-br ${typeConfig[selectedResult.type].color} text-white`}>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                          {(() => {
                            const Icon = typeConfig[selectedResult.type].icon;
                            return <Icon className="h-6 w-6" />;
                          })()}
                        </div>
                        <div>
                          <Badge variant="secondary" className="mb-2">
                            {typeConfig[selectedResult.type].label}
                          </Badge>
                          <h2 className="text-2xl mb-1">{selectedResult.title}</h2>
                          <p className="text-white/90">{selectedResult.subtitle}</p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setSelectedResult(null)}
                        className="text-white hover:bg-white/20"
                      >
                        <X className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-6">
                    {/* Détails */}
                    <div>
                      <h3 className="font-medium mb-3 flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        Détails
                      </h3>
                      <div className="space-y-2">
                        {selectedResult.details.map((detail, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-2 p-3 rounded-lg bg-accent/50"
                          >
                            <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                            <p className="text-sm flex-1">{detail}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Métadonnées */}
                    {selectedResult.metadata && Object.keys(selectedResult.metadata).length > 0 && (
                      <div>
                        <h3 className="font-medium mb-3">Informations complémentaires</h3>
                        <div className="grid grid-cols-2 gap-4">
                          {Object.entries(selectedResult.metadata).map(([key, value]) => (
                            <div key={key} className="p-3 rounded-lg bg-secondary/50">
                              <p className="text-xs text-muted-foreground mb-1 capitalize">
                                {key}
                              </p>
                              <p className="text-sm font-medium">{value}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex gap-2 pt-4 border-t">
                      <Button className="flex-1 shadow-3d-strong hover:glow-effect-strong">
                        Voir les détails complets
                      </Button>
                      <Button variant="outline" className="flex-1 shadow-3d-strong">
                        Modifier
                      </Button>
                    </div>
                  </div>
                </Card>
              </Card3D>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}