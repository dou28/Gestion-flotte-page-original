import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import {
  GripVertical,
  Trash2,
  Edit,
  Plus,
  TrendingUp,
  Calendar,
  Wrench,
  FileText,
  Save,
  X,
  StickyNote,
} from "lucide-react";
import { Badge } from "./ui/badge";
import { toast } from "sonner@2.0.3";

export interface Category {
  id: string;
  label: string;
  icon: any;
  order: number;
  isDefault: boolean;
  isActive: boolean;
}

interface CategoryEditorProps {
  categories: Category[];
  onUpdateCategories: (categories: Category[]) => void;
}

export function CategoryEditor({ categories, onUpdateCategories }: CategoryEditorProps) {
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [showAddDialog, setShowAddDialog] = useState(false);

  // Catégories prédéfinies disponibles
  const availableCategories = [
    { id: "statistics", label: "Statistiques", icon: TrendingUp },
    { id: "planning", label: "Planning", icon: Calendar },
    { id: "maintenance", label: "Maintenance", icon: Wrench },
    { id: "invoicing", label: "Facturation", icon: FileText },
    { id: "notes", label: "Notes", icon: StickyNote },
  ];

  const handleToggleCategory = (categoryId: string) => {
    const updated = categories.map((cat) =>
      cat.id === categoryId ? { ...cat, isActive: !cat.isActive } : cat
    );
    onUpdateCategories(updated);
    toast.success("Catégorie mise à jour");
  };

  const handleRenameCategory = (categoryId: string, newLabel: string) => {
    if (!newLabel.trim()) {
      toast.error("Le nom ne peut pas être vide");
      return;
    }
    const updated = categories.map((cat) =>
      cat.id === categoryId ? { ...cat, label: newLabel } : cat
    );
    onUpdateCategories(updated);
    setEditingCategory(null);
    toast.success("Catégorie renommée");
  };

  const handleAddCategory = (categoryId: string) => {
    const categoryTemplate = availableCategories.find((c) => c.id === categoryId);
    if (!categoryTemplate) return;

    const existing = categories.find((c) => c.id === categoryId);
    if (existing) {
      toast.error("Cette catégorie existe déjà");
      return;
    }

    const newCategory: Category = {
      id: categoryTemplate.id,
      label: categoryTemplate.label,
      icon: categoryTemplate.icon,
      order: categories.length,
      isDefault: false,
      isActive: true,
    };

    onUpdateCategories([...categories, newCategory]);
    setShowAddDialog(false);
    toast.success("Catégorie ajoutée");
  };

  const handleRemoveCategory = (categoryId: string) => {
    const category = categories.find((c) => c.id === categoryId);
    if (category?.isDefault) {
      toast.error("Impossible de supprimer une catégorie par défaut");
      return;
    }
    const updated = categories.filter((cat) => cat.id !== categoryId);
    onUpdateCategories(updated);
    toast.success("Catégorie supprimée");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl tracking-tight">Gestion des catégories</h2>
          <p className="text-muted-foreground">
            Personnalisez votre menu de navigation
          </p>
        </div>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            className="shadow-3d-strong hover:glow-effect-strong"
            onClick={() => setShowAddDialog(true)}
          >
            <Plus className="mr-2 h-4 w-4" />
            Ajouter une catégorie
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="p-6 shadow-3d-strong border-2 glass-morphism">
          <h3 className="text-xl mb-4">Catégories actives</h3>
          <div className="space-y-3">
            <AnimatePresence>
              {categories.map((category, index) => (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="p-4 hover:shadow-3d-strong transition-all group">
                    <div className="flex items-center gap-4">
                      <GripVertical className="h-5 w-5 text-muted-foreground cursor-move" />

                      <div className="p-3 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600">
                        <category.icon className="h-5 w-5 text-white" />
                      </div>

                      <div className="flex-1">
                        {editingCategory?.id === category.id ? (
                          <div className="flex items-center gap-2">
                            <Input
                              defaultValue={category.label}
                              onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                  handleRenameCategory(
                                    category.id,
                                    e.currentTarget.value
                                  );
                                } else if (e.key === "Escape") {
                                  setEditingCategory(null);
                                }
                              }}
                              autoFocus
                              className="max-w-xs"
                            />
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() =>
                                handleRenameCategory(
                                  category.id,
                                  (document.querySelector('input[defaultValue="' + category.label + '"]') as HTMLInputElement)?.value || category.label
                                )
                              }
                            >
                              <Save className="h-4 w-4" />
                            </Button>
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => setEditingCategory(null)}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium">{category.label}</h4>
                            {category.isDefault && (
                              <Badge variant="outline" className="text-xs">
                                Par défaut
                              </Badge>
                            )}
                            {!category.isActive && (
                              <Badge variant="outline" className="text-xs bg-red-500/10 text-red-600">
                                Masqué
                              </Badge>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => setEditingCategory(category)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => handleToggleCategory(category.id)}
                        >
                          {category.isActive ? (
                            <X className="h-4 w-4" />
                          ) : (
                            <Plus className="h-4 w-4" />
                          )}
                        </Button>
                        {!category.isDefault && (
                          <Button
                            variant="outline"
                            size="icon"
                            className="text-destructive"
                            onClick={() => handleRemoveCategory(category.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </Card>
      </motion.div>

      {/* Dialogue d'ajout de catégorie */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="shadow-3d-strong">
          <DialogHeader>
            <DialogTitle>Ajouter une catégorie</DialogTitle>
            <DialogDescription>
              Choisissez une catégorie prédéfinie à ajouter à votre menu
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-2 gap-4 py-4">
            {availableCategories
              .filter((cat) => !categories.find((c) => c.id === cat.id))
              .map((category) => (
                <motion.div
                  key={category.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Card
                    className="p-4 cursor-pointer hover:shadow-3d-strong transition-all text-center"
                    onClick={() => handleAddCategory(category.id)}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <div className="p-3 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600">
                        <category.icon className="h-6 w-6 text-white" />
                      </div>
                      <p className="font-medium">{category.label}</p>
                    </div>
                  </Card>
                </motion.div>
              ))}

            {availableCategories.filter(
              (cat) => !categories.find((c) => c.id === cat.id)
            ).length === 0 && (
              <div className="col-span-2 text-center text-muted-foreground py-8">
                Toutes les catégories disponibles sont déjà ajoutées
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddDialog(false)}>
              Fermer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}