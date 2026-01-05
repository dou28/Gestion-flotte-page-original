import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Card } from "./ui/card";
import { Card3D } from "./Card3D";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import {
  Plus,
  Edit2,
  Trash2,
  Save,
  X,
  Users,
  Mail,
  Shield,
  Search,
  UserCog,
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "manager" | "user";
  status: "active" | "inactive";
  joinDate: string;
  lastLogin: string;
}

const roleLabels = {
  admin: "Administrateur",
  manager: "Gestionnaire",
  user: "Utilisateur",
};

const roleColors = {
  admin: "bg-red-500/10 text-red-600 border-red-500/20",
  manager: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  user: "bg-green-500/10 text-green-600 border-green-500/20",
};

const statusColors = {
  active: "bg-green-500/10 text-green-600 border-green-500/20",
  inactive: "bg-gray-500/10 text-gray-600 border-gray-500/20",
};

export function UserManagement() {
  const [users, setUsers] = useState<User[]>([
    {
      id: "1",
      name: "Duncan Cordier",
      email: "duncan.cordier1@gmail.com",
      role: "admin",
      status: "active",
      joinDate: "15 Mars 2024",
      lastLogin: "04 Jan 2026",
    },
    {
      id: "2",
      name: "Sophie Martin",
      email: "sophie.martin@example.com",
      role: "manager",
      status: "active",
      joinDate: "20 Avril 2024",
      lastLogin: "03 Jan 2026",
    },
    {
      id: "3",
      name: "Thomas Dubois",
      email: "thomas.dubois@example.com",
      role: "user",
      status: "active",
      joinDate: "10 Mai 2024",
      lastLogin: "02 Jan 2026",
    },
    {
      id: "4",
      name: "Marie Lefebvre",
      email: "marie.lefebvre@example.com",
      role: "user",
      status: "inactive",
      joinDate: "05 Juin 2024",
      lastLogin: "15 Déc 2025",
    },
  ]);

  const [showDialog, setShowDialog] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "user" as "admin" | "manager" | "user",
    status: "active" as "active" | "inactive",
  });

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = () => {
    setEditingUser(null);
    setFormData({
      name: "",
      email: "",
      password: "",
      role: "user",
      status: "active",
    });
    setShowDialog(true);
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      password: "",
      role: user.role,
      status: user.status,
    });
    setShowDialog(true);
  };

  const handleSave = () => {
    if (!formData.name || !formData.email) {
      toast.error("Veuillez remplir tous les champs obligatoires");
      return;
    }

    if (!editingUser && !formData.password) {
      toast.error("Le mot de passe est obligatoire pour créer un utilisateur");
      return;
    }

    if (editingUser) {
      setUsers(
        users.map((u) =>
          u.id === editingUser.id
            ? { ...u, ...formData }
            : u
        )
      );
      toast.success("Utilisateur modifié avec succès");
    } else {
      const newUser: User = {
        id: Date.now().toString(),
        ...formData,
        joinDate: new Date().toLocaleDateString("fr-FR", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        }),
        lastLogin: "Jamais",
      };
      setUsers([...users, newUser]);
      toast.success("Utilisateur créé avec succès");
    }

    setShowDialog(false);
  };

  const handleDelete = (id: string) => {
    const user = users.find((u) => u.id === id);
    if (user?.role === "admin") {
      toast.error("Impossible de supprimer un administrateur");
      return;
    }
    
    if (confirm("Êtes-vous sûr de vouloir supprimer cet utilisateur ?")) {
      setUsers(users.filter((u) => u.id !== id));
      toast.success("Utilisateur supprimé");
    }
  };

  const handleToggleStatus = (id: string) => {
    setUsers(
      users.map((u) =>
        u.id === id
          ? { ...u, status: u.status === "active" ? "inactive" : "active" }
          : u
      )
    );
    toast.success("Statut mis à jour");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl tracking-tight">Gestion des utilisateurs</h2>
          <p className="text-muted-foreground">
            Gérez les accès et permissions de votre équipe
          </p>
        </div>
        <Button onClick={handleAdd} className="shadow-3d-strong">
          <Plus className="mr-2 h-4 w-4" />
          Nouvel utilisateur
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card3D>
          <Card className="p-4 shadow-3d-strong border-2 glass-morphism">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-3d-strong">
                <Users className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total</p>
                <p className="text-2xl">{users.length}</p>
              </div>
            </div>
          </Card>
        </Card3D>

        <Card3D>
          <Card className="p-4 shadow-3d-strong border-2 glass-morphism">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-3d-strong">
                <UserCog className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Actifs</p>
                <p className="text-2xl">
                  {users.filter((u) => u.status === "active").length}
                </p>
              </div>
            </div>
          </Card>
        </Card3D>

        <Card3D>
          <Card className="p-4 shadow-3d-strong border-2 glass-morphism">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-br from-red-500 to-red-600 rounded-xl shadow-3d-strong">
                <Shield className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Admins</p>
                <p className="text-2xl">
                  {users.filter((u) => u.role === "admin").length}
                </p>
              </div>
            </div>
          </Card>
        </Card3D>

        <Card3D>
          <Card className="p-4 shadow-3d-strong border-2 glass-morphism">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-3d-strong">
                <Mail className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Managers</p>
                <p className="text-2xl">
                  {users.filter((u) => u.role === "manager").length}
                </p>
              </div>
            </div>
          </Card>
        </Card3D>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Rechercher un utilisateur..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Users List */}
      <div className="space-y-4">
        <AnimatePresence>
          {filteredUsers.map((user, index) => (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card3D>
                <Card className="p-6 shadow-3d-strong border-2 glass-morphism">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white shadow-3d-strong">
                        {user.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .toUpperCase()}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-medium">{user.name}</p>
                          <Badge className={`${roleColors[user.role]} border`}>
                            {roleLabels[user.role]}
                          </Badge>
                          <Badge className={`${statusColors[user.status]} border`}>
                            {user.status === "active" ? "Actif" : "Inactif"}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            {user.email}
                          </div>
                          <span>•</span>
                          <span>Membre depuis le {user.joinDate}</span>
                          <span>•</span>
                          <span>Dernière connexion: {user.lastLogin}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleToggleStatus(user.id)}
                      >
                        {user.status === "active" ? "Désactiver" : "Activer"}
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleEdit(user)}
                      >
                        <Edit2 className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDelete(user.id)}
                        disabled={user.role === "admin"}
                      >
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </Button>
                    </div>
                  </div>
                </Card>
              </Card3D>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Dialog */}
      <AnimatePresence>
        {showDialog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setShowDialog(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md"
            >
              <Card className="p-6 shadow-3d-strong border-2">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl">
                    {editingUser ? "Modifier l'utilisateur" : "Nouvel utilisateur"}
                  </h3>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowDialog(false)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">
                      Nom complet <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="name"
                      placeholder="Ex: Sophie Martin"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">
                      Email <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="sophie.martin@example.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">
                      Mot de passe {!editingUser && <span className="text-red-500">*</span>}
                    </Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder={editingUser ? "Laisser vide pour ne pas modifier" : "••••••••"}
                      value={formData.password}
                      onChange={(e) =>
                        setFormData({ ...formData, password: e.target.value })
                      }
                    />
                    {editingUser && (
                      <p className="text-xs text-muted-foreground">
                        Laissez vide pour conserver le mot de passe actuel
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="role">Rôle</Label>
                    <Select
                      value={formData.role}
                      onValueChange={(value: "admin" | "manager" | "user") =>
                        setFormData({ ...formData, role: value })
                      }
                    >
                      <SelectTrigger id="role">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="admin">Administrateur</SelectItem>
                        <SelectItem value="manager">Gestionnaire</SelectItem>
                        <SelectItem value="user">Utilisateur</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="status">Statut</Label>
                    <Select
                      value={formData.status}
                      onValueChange={(value: "active" | "inactive") =>
                        setFormData({ ...formData, status: value })
                      }
                    >
                      <SelectTrigger id="status">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="active">Actif</SelectItem>
                        <SelectItem value="inactive">Inactif</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex justify-end gap-3 mt-6">
                  <Button variant="outline" onClick={() => setShowDialog(false)}>
                    Annuler
                  </Button>
                  <Button onClick={handleSave} className="shadow-3d-strong">
                    <Save className="mr-2 h-4 w-4" />
                    {editingUser ? "Modifier" : "Créer"}
                  </Button>
                </div>
              </Card>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}