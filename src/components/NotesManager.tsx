import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Card } from "./ui/card";
import { Card3D } from "./Card3D";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import {
  StickyNote,
  Plus,
  Trash2,
  CheckCircle2,
  Circle,
  User,
  Calendar,
  X,
  AlertCircle,
  Car,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Label } from "./ui/label";
import { toast } from "sonner@2.0.3";

interface Note {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  priority: "low" | "medium" | "high" | "urgent";
  createdBy: string;
  createdAt: string;
  completedAt?: string;
  completedBy?: string;
  vehicleId?: string;
  vehiclePlate?: string;
}

interface Vehicle {
  id: string;
  plate: string;
  model: string;
  image: string;
}

export function NotesManager() {
  const [showAddNote, setShowAddNote] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [newNote, setNewNote] = useState({
    title: "",
    description: "",
    priority: "medium" as Note["priority"],
    vehicleId: "",
    vehiclePlate: "",
  });

  // Liste des véhicules disponibles
  const vehicles: Vehicle[] = [
    {
      id: "1",
      plate: "AB-123-CD",
      model: "Mercedes Classe E",
      image: "https://images.unsplash.com/photo-1758216383800-7023ee8ed42b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzZWRhbiUyMGNhcnxlbnwxfHx8fDE3Njc0NjcxMTJ8MA&ixlib=rb-4.1.0&q=80&w=400",
    },
    {
      id: "2",
      plate: "EF-456-GH",
      model: "BMW X5",
      image: "https://images.unsplash.com/photo-1758411898280-2dc7c95e0ba7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzdXYlMjBjYXJ8ZW58MXx8fHwxNzY3MzgzMTkxfDA&ixlib=rb-4.1.0&q=80&w=400",
    },
    {
      id: "3",
      plate: "IJ-789-KL",
      model: "Tesla Model 3",
      image: "https://images.unsplash.com/photo-1651688730796-151972ba8f87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpYyUyMGNhciUyMHZlaGljbGV8ZW58MXx8fHwxNzY3NDk5NTU3fDA&ixlib=rb-4.1.0&q=80&w=400",
    },
  ];

  const [notes, setNotes] = useState<Note[]>([
    {
      id: "1",
      title: "Renouveler l'assurance flotte",
      description: "Contacter l'assureur avant le 15 février pour renouveler l'assurance de la flotte. Comparer les devis.",
      completed: false,
      priority: "high",
      createdBy: "Admin",
      createdAt: "2026-01-02T10:30:00",
    },
    {
      id: "2",
      title: "Planifier formations chauffeurs",
      description: "Organiser les formations FCO pour Marie Martin et Pierre Durand avant fin mars.",
      completed: false,
      priority: "medium",
      createdBy: "RH Manager",
      createdAt: "2026-01-03T14:20:00",
    },
    {
      id: "3",
      title: "Commande GPS pour nouveaux véhicules",
      description: "Commander 5 nouveaux GPS pour équiper les véhicules récemment acquis.",
      completed: true,
      priority: "low",
      createdBy: "Fleet Manager",
      createdAt: "2025-12-28T09:15:00",
      completedAt: "2026-01-03T11:45:00",
      completedBy: "Admin",
    },
    {
      id: "4",
      title: "Vérifier contrôles techniques",
      description: "3 véhicules arrivent à échéance de contrôle technique ce mois-ci.",
      completed: false,
      priority: "urgent",
      createdBy: "Admin",
      createdAt: "2026-01-04T08:00:00",
    },
  ]);

  const handleAddNote = () => {
    if (!newNote.title.trim()) {
      toast.error("Le titre est obligatoire");
      return;
    }

    const selectedVehicle = vehicles.find((v) => v.id === newNote.vehicleId);

    const note: Note = {
      id: String(Date.now()),
      title: newNote.title,
      description: newNote.description,
      completed: false,
      priority: newNote.priority,
      createdBy: "Utilisateur actuel", // À remplacer par le vrai nom d'utilisateur
      createdAt: new Date().toISOString(),
      vehicleId: newNote.vehicleId || undefined,
      vehiclePlate: selectedVehicle?.plate || undefined,
    };

    setNotes([note, ...notes]);
    setNewNote({ title: "", description: "", priority: "medium", vehicleId: "", vehiclePlate: "" });
    setShowAddNote(false);
    toast.success("Note ajoutée avec succès");
  };

  const handleToggleComplete = (id: string) => {
    setNotes(
      notes.map((note) => {
        if (note.id === id) {
          if (!note.completed) {
            return {
              ...note,
              completed: true,
              completedAt: new Date().toISOString(),
              completedBy: "Utilisateur actuel",
            };
          } else {
            return {
              ...note,
              completed: false,
              completedAt: undefined,
              completedBy: undefined,
            };
          }
        }
        return note;
      })
    );
    toast.success("Statut mis à jour");
  };

  const handleDeleteNote = (id: string) => {
    setNotes(notes.filter((note) => note.id !== id));
    toast.success("Note supprimée");
  };

  const handleEditNote = () => {
    if (!editingNote || !editingNote.title.trim()) {
      toast.error("Le titre est obligatoire");
      return;
    }

    const selectedVehicle = vehicles.find((v) => v.id === editingNote.vehicleId);

    setNotes(
      notes.map((note) =>
        note.id === editingNote.id
          ? {
              ...note,
              title: editingNote.title,
              description: editingNote.description,
              priority: editingNote.priority,
              vehicleId: editingNote.vehicleId || undefined,
              vehiclePlate: selectedVehicle?.plate || undefined,
            }
          : note
      )
    );
    setEditingNote(null);
    toast.success("Note modifiée avec succès");
  };

  const handleOpenEditDialog = (note: Note) => {
    setEditingNote({ ...note });
  };

  const getPriorityColor = (priority: Note["priority"]) => {
    switch (priority) {
      case "urgent":
        return "bg-red-500/10 text-red-600 border-red-500/20";
      case "high":
        return "bg-orange-500/10 text-orange-600 border-orange-500/20";
      case "medium":
        return "bg-blue-500/10 text-blue-600 border-blue-500/20";
      case "low":
        return "bg-gray-500/10 text-gray-600 border-gray-500/20";
      default:
        return "";
    }
  };

  const getPriorityLabel = (priority: Note["priority"]) => {
    switch (priority) {
      case "urgent":
        return "Urgent";
      case "high":
        return "Haute";
      case "medium":
        return "Moyenne";
      case "low":
        return "Basse";
      default:
        return priority;
    }
  };

  const activeNotes = notes.filter((note) => !note.completed);
  const completedNotes = notes.filter((note) => note.completed);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl tracking-tight">Notes partagées</h2>
          <p className="text-muted-foreground">
            Tâches et notes visibles par toute l'organisation
          </p>
        </div>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            className="shadow-3d-strong hover:glow-effect-strong"
            onClick={() => setShowAddNote(true)}
          >
            <Plus className="mr-2 h-4 w-4" />
            Nouvelle note
          </Button>
        </motion.div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card3D>
            <Card className="p-6 shadow-3d-strong border-2 glass-morphism">
              <p className="text-sm text-muted-foreground mb-2">Total</p>
              <p className="text-3xl tracking-tight">{notes.length}</p>
            </Card>
          </Card3D>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card3D>
            <Card className="p-6 shadow-3d-strong border-2 glass-morphism">
              <p className="text-sm text-muted-foreground mb-2">À faire</p>
              <p className="text-3xl tracking-tight text-orange-600">{activeNotes.length}</p>
            </Card>
          </Card3D>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card3D>
            <Card className="p-6 shadow-3d-strong border-2 glass-morphism">
              <p className="text-sm text-muted-foreground mb-2">Terminées</p>
              <p className="text-3xl tracking-tight text-green-600">{completedNotes.length}</p>
            </Card>
          </Card3D>
        </motion.div>
      </div>

      {/* Notes actives */}
      {activeNotes.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card3D>
            <Card className="p-6 shadow-3d-strong border-2 glass-morphism">
              <h3 className="text-xl mb-4 flex items-center gap-2">
                <Circle className="h-5 w-5 text-orange-600" />
                À faire
              </h3>
              <div className="space-y-3">
                <AnimatePresence>
                  {activeNotes.map((note, index) => (
                    <motion.div
                      key={note.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Card 
                        className="p-4 hover:shadow-3d-strong transition-all group cursor-pointer"
                        onClick={() => handleOpenEditDialog(note)}
                      >
                        <div className="flex items-start gap-4">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleToggleComplete(note.id);
                            }}
                            className="mt-1 text-muted-foreground hover:text-green-600 transition-colors"
                          >
                            <Circle className="h-6 w-6" />
                          </button>

                          <div className="flex-1">
                            <div className="flex items-start justify-between gap-3 mb-2">
                              <h4 className="font-medium">{note.title}</h4>
                              <Badge className={getPriorityColor(note.priority)}>
                                {note.priority === "urgent" && (
                                  <AlertCircle className="h-3 w-3 mr-1" />
                                )}
                                {getPriorityLabel(note.priority)}
                              </Badge>
                            </div>

                            {note.description && (
                              <p className="text-sm text-muted-foreground mb-3">
                                {note.description}
                              </p>
                            )}

                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <User className="h-3 w-3" />
                                {note.createdBy}
                              </div>
                              <div className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {new Date(note.createdAt).toLocaleDateString("fr-FR", {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric",
                                })}
                              </div>
                              {note.vehiclePlate && (
                                <div className="flex items-center gap-1">
                                  <Car className="h-3 w-3" />
                                  {note.vehiclePlate}
                                </div>
                              )}
                            </div>
                          </div>

                          <Button
                            variant="ghost"
                            size="icon"
                            className="opacity-0 group-hover:opacity-100 transition-opacity text-destructive"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteNote(note.id);
                            }}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </Card>
          </Card3D>
        </motion.div>
      )}

      {/* Notes terminées */}
      {completedNotes.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card3D>
            <Card className="p-6 shadow-3d-strong border-2 glass-morphism">
              <h3 className="text-xl mb-4 flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                Terminées
              </h3>
              <div className="space-y-3">
                <AnimatePresence>
                  {completedNotes.map((note, index) => (
                    <motion.div
                      key={note.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Card 
                        className="p-4 hover:shadow-3d-strong transition-all group opacity-75 cursor-pointer"
                        onClick={() => handleOpenEditDialog(note)}
                      >
                        <div className="flex items-start gap-4">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleToggleComplete(note.id);
                            }}
                            className="mt-1 text-green-600 hover:text-muted-foreground transition-colors"
                          >
                            <CheckCircle2 className="h-6 w-6" />
                          </button>

                          <div className="flex-1">
                            <div className="flex items-start justify-between gap-3 mb-2">
                              <h4 className="font-medium line-through text-muted-foreground">
                                {note.title}
                              </h4>
                              <Badge className="bg-green-500/10 text-green-600 border-green-500/20">
                                Terminé
                              </Badge>
                            </div>

                            {note.description && (
                              <p className="text-sm text-muted-foreground mb-3 line-through">
                                {note.description}
                              </p>
                            )}

                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <User className="h-3 w-3" />
                                Créé par {note.createdBy}
                              </div>
                              {note.completedBy && (
                                <div className="flex items-center gap-1">
                                  <CheckCircle2 className="h-3 w-3" />
                                  Terminé par {note.completedBy}
                                </div>
                              )}
                              {note.completedAt && (
                                <div className="flex items-center gap-1">
                                  <Calendar className="h-3 w-3" />
                                  {new Date(note.completedAt).toLocaleDateString("fr-FR", {
                                    day: "numeric",
                                    month: "short",
                                    year: "numeric",
                                  })}
                                </div>
                              )}
                              {note.vehiclePlate && (
                                <div className="flex items-center gap-1">
                                  <Car className="h-3 w-3" />
                                  {note.vehiclePlate}
                                </div>
                              )}
                            </div>
                          </div>

                          <Button
                            variant="ghost"
                            size="icon"
                            className="opacity-0 group-hover:opacity-100 transition-opacity text-destructive"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteNote(note.id);
                            }}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </Card>
          </Card3D>
        </motion.div>
      )}

      {/* Empty State */}
      {notes.length === 0 && (
        <Card className="p-12 text-center shadow-3d-strong glass-morphism border-2">
          <StickyNote className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
          <p className="text-muted-foreground mb-4">Aucune note pour le moment</p>
          <Button
            className="shadow-3d-strong hover:glow-effect-strong"
            onClick={() => setShowAddNote(true)}
          >
            <Plus className="mr-2 h-4 w-4" />
            Créer la première note
          </Button>
        </Card>
      )}

      {/* Add Note Dialog */}
      <Dialog open={showAddNote} onOpenChange={setShowAddNote}>
        <DialogContent className="shadow-3d-strong">
          <DialogHeader>
            <DialogTitle>Nouvelle note</DialogTitle>
            <DialogDescription>
              Créez une note visible par tous les membres de l'organisation
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title">Titre *</Label>
              <Input
                id="title"
                placeholder="Ex: Renouveler l'assurance"
                value={newNote.title}
                onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
                className="shadow-3d-strong"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Ajoutez des détails sur cette tâche..."
                value={newNote.description}
                onChange={(e) => setNewNote({ ...newNote, description: e.target.value })}
                className="shadow-3d-strong min-h-[100px]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="priority">Priorité</Label>
              <div className="grid grid-cols-4 gap-2">
                {(["low", "medium", "high", "urgent"] as const).map((priority) => (
                  <button
                    key={priority}
                    onClick={() => setNewNote({ ...newNote, priority })}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      newNote.priority === priority
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <Badge className={`${getPriorityColor(priority)} w-full justify-center`}>
                      {getPriorityLabel(priority)}
                    </Badge>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="vehicleId">Véhicule concerné (optionnel)</Label>
              <Select
                value={newNote.vehicleId}
                onValueChange={(value) => setNewNote({ ...newNote, vehicleId: value })}
              >
                <SelectTrigger className="shadow-3d-strong">
                  <SelectValue placeholder="Sélectionnez un véhicule" />
                </SelectTrigger>
                <SelectContent className="shadow-3d-strong">
                  {vehicles.map((vehicle) => (
                    <SelectItem key={vehicle.id} value={vehicle.id}>
                      <div className="flex items-center gap-3">
                        <img
                          src={vehicle.image}
                          alt={vehicle.model}
                          className="w-12 h-8 object-cover rounded"
                        />
                        <div className="flex flex-col">
                          <span className="font-medium">{vehicle.plate}</span>
                          <span className="text-xs text-muted-foreground">{vehicle.model}</span>
                        </div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddNote(false)}>
              Annuler
            </Button>
            <Button onClick={handleAddNote} disabled={!newNote.title.trim()}>
              <Plus className="mr-2 h-4 w-4" />
              Ajouter
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Note Dialog */}
      <Dialog open={!!editingNote} onOpenChange={setEditingNote}>
        <DialogContent className="shadow-3d-strong">
          <DialogHeader>
            <DialogTitle>Modifier la note</DialogTitle>
            <DialogDescription>
              Modifiez une note visible par tous les membres de l'organisation
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title">Titre *</Label>
              <Input
                id="title"
                placeholder="Ex: Renouveler l'assurance"
                value={editingNote?.title || ""}
                onChange={(e) => setEditingNote({ ...editingNote!, title: e.target.value })}
                className="shadow-3d-strong"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Ajoutez des détails sur cette tâche..."
                value={editingNote?.description || ""}
                onChange={(e) => setEditingNote({ ...editingNote!, description: e.target.value })}
                className="shadow-3d-strong min-h-[100px]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="priority">Priorité</Label>
              <div className="grid grid-cols-4 gap-2">
                {(["low", "medium", "high", "urgent"] as const).map((priority) => (
                  <button
                    key={priority}
                    onClick={() => setEditingNote({ ...editingNote!, priority })}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      editingNote?.priority === priority
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <Badge className={`${getPriorityColor(priority)} w-full justify-center`}>
                      {getPriorityLabel(priority)}
                    </Badge>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="vehicleId">Véhicule concerné (optionnel)</Label>
              <Select
                value={editingNote?.vehicleId || ""}
                onValueChange={(value) => setEditingNote({ ...editingNote!, vehicleId: value })}
              >
                <SelectTrigger className="shadow-3d-strong">
                  <SelectValue placeholder="Sélectionnez un véhicule" />
                </SelectTrigger>
                <SelectContent className="shadow-3d-strong">
                  {vehicles.map((vehicle) => (
                    <SelectItem key={vehicle.id} value={vehicle.id}>
                      <div className="flex items-center gap-3">
                        <img
                          src={vehicle.image}
                          alt={vehicle.model}
                          className="w-12 h-8 object-cover rounded"
                        />
                        <div className="flex flex-col">
                          <span className="font-medium">{vehicle.plate}</span>
                          <span className="text-xs text-muted-foreground">{vehicle.model}</span>
                        </div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingNote(null)}>
              Annuler
            </Button>
            <Button onClick={handleEditNote} disabled={!editingNote?.title?.trim()}>
              <Plus className="mr-2 h-4 w-4" />
              Modifier
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}