import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Card } from "./ui/card";
import { Card3D } from "./Card3D";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  FileText,
  Upload,
  Download,
  Trash2,
  Eye,
  Search,
  Filter,
  FolderOpen,
  File,
  FileSpreadsheet,
  FileImage,
  Plus,
  X,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "./ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { toast } from "sonner@2.0.3";

interface Document {
  id: string;
  name: string;
  category: string;
  type: string;
  size: string;
  uploadDate: string;
  uploadedBy: string;
  url?: string;
}

interface DocumentManagerProps {
  organizationType: "fleet" | "garage" | "budget" | "taxi-fleet";
}

export function DocumentManager({ organizationType }: DocumentManagerProps) {
  const [documents, setDocuments] = useState<Document[]>([
    {
      id: "1",
      name: "Carte grise Véhicule AB-123-CD.pdf",
      category: getDefaultCategory(organizationType, 0),
      type: "pdf",
      size: "245 Ko",
      uploadDate: "2026-01-03",
      uploadedBy: "Admin",
    },
    {
      id: "2",
      name: "Assurance Flotte 2026.pdf",
      category: getDefaultCategory(organizationType, 1),
      type: "pdf",
      size: "1.2 Mo",
      uploadDate: "2026-01-02",
      uploadedBy: "Admin",
    },
    {
      id: "3",
      name: "Facture réparation Janvier.xlsx",
      category: getDefaultCategory(organizationType, 2),
      type: "excel",
      size: "85 Ko",
      uploadDate: "2026-01-01",
      uploadedBy: "Comptable",
    },
  ]);

  const [showUploadDialog, setShowUploadDialog] = useState(false);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("all");

  const [uploadForm, setUploadForm] = useState({
    name: "",
    category: "",
    file: null as File | null,
  });

  const categories = getCategoriesByType(organizationType);

  const handleUpload = () => {
    if (!uploadForm.name || !uploadForm.category) {
      toast.error("Veuillez remplir tous les champs");
      return;
    }

    const newDoc: Document = {
      id: Date.now().toString(),
      name: uploadForm.name,
      category: uploadForm.category,
      type: uploadForm.name.split(".").pop() || "file",
      size: "125 Ko",
      uploadDate: new Date().toISOString().split("T")[0],
      uploadedBy: "Vous",
    };

    setDocuments([newDoc, ...documents]);
    toast.success("Document ajouté avec succès");
    setShowUploadDialog(false);
    setUploadForm({ name: "", category: "", file: null });
  };

  const handleDelete = (id: string) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer ce document ?")) {
      setDocuments(documents.filter((doc) => doc.id !== id));
      toast.success("Document supprimé");
    }
  };

  const handleView = (doc: Document) => {
    setSelectedDocument(doc);
    setShowViewDialog(true);
  };

  const getFileIcon = (type: string) => {
    const lowerType = type.toLowerCase();
    if (lowerType.includes("pdf")) return FileText;
    if (lowerType.includes("xls") || lowerType.includes("excel")) return FileSpreadsheet;
    if (lowerType.includes("jpg") || lowerType.includes("png") || lowerType.includes("image"))
      return FileImage;
    return File;
  };

  const getFileColor = (type: string) => {
    const lowerType = type.toLowerCase();
    if (lowerType.includes("pdf")) return "text-red-600";
    if (lowerType.includes("xls") || lowerType.includes("excel")) return "text-green-600";
    if (lowerType.includes("jpg") || lowerType.includes("png") || lowerType.includes("image"))
      return "text-blue-600";
    return "text-gray-600";
  };

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === "all" || doc.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-3xl tracking-tight">Gestion des documents</h2>
          <p className="text-muted-foreground">
            Organisez et gérez vos documents importants
          </p>
        </div>

        <Button onClick={() => setShowUploadDialog(true)} className="shadow-3d-strong">
          <Upload className="mr-2 h-4 w-4" />
          Ajouter un document
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          {
            label: "Total documents",
            value: documents.length.toString(),
            icon: FileText,
            color: "from-blue-500 to-blue-600",
          },
          {
            label: "Ajoutés ce mois",
            value: documents.filter((d) =>
              d.uploadDate.startsWith("2026-01")
            ).length.toString(),
            icon: Plus,
            color: "from-green-500 to-green-600",
          },
          {
            label: "Catégories",
            value: categories.length.toString(),
            icon: FolderOpen,
            color: "from-purple-500 to-purple-600",
          },
          {
            label: "Stockage utilisé",
            value: "2.5 Mo",
            icon: FileSpreadsheet,
            color: "from-orange-500 to-orange-600",
          },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card3D>
              <Card className="p-4 shadow-3d-strong border-2 glass-morphism">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                    <p className="text-2xl tracking-tight">{stat.value}</p>
                  </div>
                  <div
                    className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} shadow-3d-strong`}
                  >
                    <stat.icon className="h-5 w-5 text-white" />
                  </div>
                </div>
              </Card>
            </Card3D>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card3D>
          <Card className="p-4 shadow-3d-strong border-2 glass-morphism">
            <div className="flex items-center gap-4 flex-wrap">
              {/* Search */}
              <div className="flex-1 min-w-[200px]">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Rechercher un document..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Category Filter */}
              <div className="w-48">
                <Select value={filterCategory} onValueChange={setFilterCategory}>
                  <SelectTrigger className="shadow-3d-strong">
                    <Filter className="mr-2 h-4 w-4" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Toutes les catégories</SelectItem>
                    {categories.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>
        </Card3D>
      </motion.div>

      {/* Documents List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card3D>
          <Card className="shadow-3d-strong border-2 glass-morphism">
            {filteredDocuments.length > 0 ? (
              <div className="divide-y">
                {filteredDocuments.map((doc, index) => {
                  const FileIcon = getFileIcon(doc.type);
                  const fileColor = getFileColor(doc.type);

                  return (
                    <motion.div
                      key={doc.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + index * 0.05 }}
                      className="p-4 hover:bg-accent/50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        {/* Icon */}
                        <div
                          className={`p-3 rounded-lg bg-accent/50 ${fileColor}`}
                        >
                          <FileIcon className="h-6 w-6" />
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{doc.name}</p>
                          <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
                            <Badge className="bg-blue-500/10 text-blue-600 border-blue-500/20">
                              {doc.category}
                            </Badge>
                            <span>{doc.size}</span>
                            <span>{doc.uploadDate}</span>
                            <span>Par {doc.uploadedBy}</span>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleView(doc)}
                            className="shadow-3d-strong"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="shadow-3d-strong"
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDelete(doc.id)}
                            className="shadow-3d-strong"
                          >
                            <Trash2 className="h-4 w-4 text-red-600" />
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            ) : (
              <div className="p-12 text-center">
                <FileText className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground mb-4">Aucun document trouvé</p>
                <Button onClick={() => setShowUploadDialog(true)}>
                  <Upload className="mr-2 h-4 w-4" />
                  Ajouter votre premier document
                </Button>
              </div>
            )}
          </Card>
        </Card3D>
      </motion.div>

      {/* Upload Dialog */}
      <Dialog open={showUploadDialog} onOpenChange={setShowUploadDialog}>
        <DialogContent className="shadow-3d-strong">
          <DialogHeader>
            <DialogTitle>Ajouter un document</DialogTitle>
            <DialogDescription>
              Remplissez les informations ci-dessous pour ajouter un nouveau document
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="doc-name">Nom du document *</Label>
              <Input
                id="doc-name"
                value={uploadForm.name}
                onChange={(e) =>
                  setUploadForm({ ...uploadForm, name: e.target.value })
                }
                placeholder="Exemple: Facture-2026-01.pdf"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="doc-category">Catégorie *</Label>
              <Select
                value={uploadForm.category}
                onValueChange={(value) =>
                  setUploadForm({ ...uploadForm, category: value })
                }
              >
                <SelectTrigger id="doc-category">
                  <SelectValue placeholder="Sélectionnez une catégorie" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="doc-file">Fichier *</Label>
              <div className="border-2 border-dashed rounded-lg p-8 text-center hover:bg-accent/50 transition-colors cursor-pointer">
                <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground mb-1">
                  Cliquez ou glissez-déposez votre fichier ici
                </p>
                <p className="text-xs text-muted-foreground">
                  PDF, Excel, Word, Images
                </p>
                <input
                  type="file"
                  className="hidden"
                  id="doc-file"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      setUploadForm({ ...uploadForm, file });
                    }
                  }}
                />
              </div>
              {uploadForm.file && (
                <p className="text-sm text-green-600">
                  ✓ Fichier sélectionné: {uploadForm.file.name}
                </p>
              )}
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowUploadDialog(false)}>
              Annuler
            </Button>
            <Button onClick={handleUpload}>Ajouter</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Dialog */}
      <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] shadow-3d-strong">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <DialogTitle>{selectedDocument?.name}</DialogTitle>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setShowViewDialog(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <DialogDescription>
              Informations et aperçu du document sélectionné
            </DialogDescription>
          </DialogHeader>

          <div className="py-4">
            {selectedDocument && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Catégorie</p>
                    <p className="font-medium">{selectedDocument.category}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Taille</p>
                    <p className="font-medium">{selectedDocument.size}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Date d'upload</p>
                    <p className="font-medium">{selectedDocument.uploadDate}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Uploadé par</p>
                    <p className="font-medium">{selectedDocument.uploadedBy}</p>
                  </div>
                </div>

                {/* Document Preview */}
                <div className="border rounded-lg p-8 bg-accent/20 min-h-[400px] flex items-center justify-center">
                  <div className="text-center">
                    <FileText className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground mb-4">
                      Aperçu du document
                    </p>
                    <p className="text-sm text-muted-foreground">
                      L'aperçu complet sera disponible prochainement
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Télécharger
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Helper functions
function getCategoriesByType(type: string): string[] {
  switch (type) {
    case "fleet":
      return [
        "Cartes grises",
        "Assurances",
        "Contrôles techniques",
        "Contrats chauffeurs",
        "Factures",
        "Autres",
      ];
    case "garage":
      return [
        "Devis",
        "Factures",
        "Fiches d'intervention",
        "Bons de commande",
        "Garanties",
        "Autres",
      ];
    case "budget":
      return [
        "Factures fournisseurs",
        "Justificatifs",
        "Relevés bancaires",
        "Bulletins de salaire",
        "Déclarations fiscales",
        "Autres",
      ];
    case "taxi-fleet":
      return [
        "Licences taxi",
        "Cartes professionnelles",
        "ADS",
        "Assurances",
        "Cartes grises",
        "Contrôles techniques",
        "Visites médicales",
        "Autres",
      ];
    default:
      return ["Général", "Autres"];
  }
}

function getDefaultCategory(type: string, index: number): string {
  const categories = getCategoriesByType(type);
  return categories[index % categories.length];
}