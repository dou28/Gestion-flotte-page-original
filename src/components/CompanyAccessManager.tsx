import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Users,
  Plus,
  Trash2,
  Edit2,
  Mail,
  Clock,
  Shield,
  UserCheck,
  Circle,
  Search,
  Settings,
  Lock,
  Building2,
  History,
  RotateCcw,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { useHistory } from "../contexts/HistoryContext";

interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "member" | "creator";
  isOnline: boolean;
  lastSeen: Date;
  avatar?: string;
}

interface HistoryEntry {
  id: string;
  action: "add" | "edit" | "delete";
  targetType: "user" | "organization";
  timestamp: Date;
  performedBy: string;
  targetUser: string;
  details: string;
  previousData?: Partial<User> | { name?: string; type?: string };
  newData?: Partial<User> | { name?: string; type?: string };
}

interface CompanyAccessManagerProps {
  companyName: string;
  companyId: string;
  currentUserRole: "admin" | "member" | "creator";
  onRestoreOrg?: (org: any) => void;
}

export function CompanyAccessManager({
  companyName,
  companyId,
  currentUserRole,
  onRestoreOrg,
}: CompanyAccessManagerProps) {
  // Utiliser l'historique global depuis le contexte
  const { history, clearHistory } = useHistory();
  
  // Données d'exemple
  const [users, setUsers] = useState<User[]>([
    {
      id: "1",
      name: "Duncan Cordier",
      email: "duncan.cordier1@gmail.com",
      role: "creator",
      isOnline: true,
      lastSeen: new Date(),
    },
    {
      id: "2",
      name: "Marie Martin",
      email: "marie.martin@example.com",
      role: "admin",
      isOnline: true,
      lastSeen: new Date(),
    },
    {
      id: "3",
      name: "Jean Dupont",
      email: "jean.dupont@example.com",
      role: "member",
      isOnline: false,
      lastSeen: new Date(Date.now() - 1000 * 60 * 15), // 15 minutes ago
    },
    {
      id: "4",
      name: "Sophie Laurent",
      email: "sophie.laurent@example.com",
      role: "member",
      isOnline: false,
      lastSeen: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    },
    {
      id: "5",
      name: "Pierre Dubois",
      email: "pierre.dubois@example.com",
      role: "admin",
      isOnline: true,
      lastSeen: new Date(),
    },
  ]);

  const [showAddUser, setShowAddUser] = useState(false);
  const [showEditUser, setShowEditUser] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "member" as "admin" | "member",
    password: "",
    assignedCompanies: [] as string[],
  });

  const [showHistory, setShowHistory] = useState(false);
  const [showDeleteHistoryConfirm, setShowDeleteHistoryConfirm] = useState(false);

  const isAdminOrCreator = currentUserRole === "admin" || currentUserRole === "creator";

  // Format last seen time
  const formatLastSeen = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (minutes < 1) return "À l'instant";
    if (minutes < 60) return `Il y a ${minutes} min`;
    if (hours < 24) return `Il y a ${hours}h`;
    return `Il y a ${days}j`;
  };

  const handleAddUser = () => {
    if (!formData.name.trim() || !formData.email.trim()) {
      toast.error("Veuillez remplir tous les champs");
      return;
    }

    const newUser: User = {
      id: Date.now().toString(),
      name: formData.name,
      email: formData.email,
      role: formData.role,
      isOnline: false,
      lastSeen: new Date(),
    };

    setUsers([...users, newUser]);
    toast.success(`Utilisateur ${formData.name} ajouté avec succès`);
    setFormData({ name: "", email: "", role: "member", password: "", assignedCompanies: [] });
    setShowAddUser(false);
  };

  const handleEditUser = () => {
    if (!selectedUser) return;

    setUsers(
      users.map((u) =>
        u.id === selectedUser.id
          ? { ...u, name: formData.name, email: formData.email, role: formData.role }
          : u
      )
    );
    toast.success(`Utilisateur ${formData.name} modifié avec succès`);
    setShowEditUser(false);
    setSelectedUser(null);
  };

  const handleDeleteUser = (user: User) => {
    if (user.role === "creator") {
      toast.error("Impossible de supprimer le créateur de l'entreprise");
      return;
    }

    if (confirm(`Êtes-vous sûr de vouloir supprimer ${user.name} ?`)) {
      setUsers(users.filter((u) => u.id !== user.id));
      toast.success(`Utilisateur ${user.name} supprimé`);
    }
  };

  const openEditDialog = (user: User) => {
    setSelectedUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      role: user.role === "creator" ? "admin" : user.role,
      password: "",
      assignedCompanies: [],
    });
    setShowEditUser(true);
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case "creator":
        return "bg-purple-500/10 text-purple-600 border-purple-500/20";
      case "admin":
        return "bg-blue-500/10 text-blue-600 border-blue-500/20";
      default:
        return "bg-gray-500/10 text-gray-600 border-gray-500/20";
    }
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case "creator":
        return "Créateur";
      case "admin":
        return "Administrateur";
      default:
        return "Membre";
    }
  };

  // Filter users based on search
  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Statistics
  const stats = {
    total: users.length,
    online: users.filter((u) => u.isOnline).length,
    admins: users.filter((u) => u.role === "admin" || u.role === "creator").length,
    members: users.filter((u) => u.role === "member").length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h3 className="text-2xl tracking-tight">Gestion des accès</h3>
          <p className="text-muted-foreground">{companyName}</p>
        </div>
        <div className="flex gap-2">
          {/* Historique accessible uniquement aux administrateurs */}
          {(currentUserRole === "admin" || currentUserRole === "creator") && (
            <Button
              onClick={() => setShowHistory(true)}
              variant="outline"
              className="shadow-3d-strong"
            >
              <History className="mr-2 h-4 w-4" />
              Historique
            </Button>
          )}
          {isAdminOrCreator && (
            <Button onClick={() => setShowAddUser(true)} className="shadow-3d-strong">
              <Plus className="mr-2 h-4 w-4" />
              Ajouter un utilisateur
            </Button>
          )}
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4 shadow-3d-strong border-2 glass-morphism">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl">
              <Users className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="text-2xl">{stats.total}</div>
              <div className="text-xs text-muted-foreground">Total</div>
            </div>
          </div>
        </Card>

        <Card className="p-4 shadow-3d-strong border-2 glass-morphism">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-br from-green-500 to-green-600 rounded-xl">
              <Circle className="h-5 w-5 text-white fill-white" />
            </div>
            <div>
              <div className="text-2xl">{stats.online}</div>
              <div className="text-xs text-muted-foreground">En ligne</div>
            </div>
          </div>
        </Card>

        <Card className="p-4 shadow-3d-strong border-2 glass-morphism">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl">
              <Shield className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="text-2xl">{stats.admins}</div>
              <div className="text-xs text-muted-foreground">Admins</div>
            </div>
          </div>
        </Card>

        <Card className="p-4 shadow-3d-strong border-2 glass-morphism">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl">
              <UserCheck className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="text-2xl">{stats.members}</div>
              <div className="text-xs text-muted-foreground">Membres</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Rechercher un utilisateur..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 shadow-3d-strong"
        />
      </div>

      {/* Users Table */}
      <Card className="shadow-3d-strong border-2 glass-morphism overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-accent/50 border-b">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-medium">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    Utilisateur
                  </div>
                </th>
                <th className="text-left px-6 py-4 text-sm font-medium">
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4" />
                    Rôle
                  </div>
                </th>
                <th className="text-left px-6 py-4 text-sm font-medium">
                  <div className="flex items-center gap-2">
                    <Circle className="h-4 w-4" />
                    Statut
                  </div>
                </th>
                <th className="text-left px-6 py-4 text-sm font-medium">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    Dernière activité
                  </div>
                </th>
                {isAdminOrCreator && (
                  <th className="text-right px-6 py-4 text-sm font-medium">
                    <div className="flex items-center justify-end gap-2">
                      <Settings className="h-4 w-4" />
                      Actions
                    </div>
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              <AnimatePresence mode="popLayout">
                {filteredUsers.map((user, index) => (
                  <motion.tr
                    key={user.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b hover:bg-accent/30 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-medium">{user.name}</div>
                        <div className="text-sm text-muted-foreground flex items-center gap-1">
                          <Mail className="h-3 w-3" />
                          {user.email}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge className={getRoleColor(user.role)}>
                        {getRoleLabel(user.role)}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <motion.div
                          animate={
                            user.isOnline
                              ? { scale: [1, 1.2, 1] }
                              : { scale: 1 }
                          }
                          transition={{
                            duration: 2,
                            repeat: user.isOnline ? Infinity : 0,
                          }}
                        >
                          <Circle
                            className={`h-3 w-3 ${
                              user.isOnline
                                ? "text-green-500 fill-green-500"
                                : "text-gray-400 fill-gray-400"
                            }`}
                          />
                        </motion.div>
                        <span className="text-sm">
                          {user.isOnline ? "En ligne" : "Hors ligne"}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-muted-foreground">
                        {formatLastSeen(user.lastSeen)}
                      </div>
                    </td>
                    {isAdminOrCreator && (
                      <td className="px-6 py-4">
                        <div className="flex justify-end gap-2">
                          {user.role !== "creator" && (
                            <>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => openEditDialog(user)}
                                className="h-8 w-8 p-0"
                              >
                                <Edit2 className="h-4 w-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => handleDeleteUser(user)}
                                className="h-8 w-8 p-0"
                              >
                                <Trash2 className="h-4 w-4 text-red-600" />
                              </Button>
                            </>
                          )}
                          {user.role === "creator" && (
                            <Badge
                              variant="outline"
                              className="bg-purple-500/10 text-purple-600 border-purple-500/20"
                            >
                              Protégé
                            </Badge>
                          )}
                        </div>
                      </td>
                    )}
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        {filteredUsers.length === 0 && (
          <div className="text-center py-12">
            <Users className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground">
              {searchQuery
                ? "Aucun utilisateur trouvé"
                : "Aucun utilisateur pour le moment"}
            </p>
          </div>
        )}
      </Card>

      {/* Add User Dialog */}
      <Dialog open={showAddUser} onOpenChange={setShowAddUser}>
        <DialogContent className="shadow-3d-strong max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Ajouter un utilisateur</DialogTitle>
            <DialogDescription>
              Invitez un nouvel utilisateur à rejoindre votre entreprise
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="userName">Nom complet *</Label>
                <Input
                  id="userName"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Jean Dupont"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="userEmail">Email *</Label>
                <Input
                  id="userEmail"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="jean.dupont@example.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="userPassword" className="flex items-center gap-2">
                <Lock className="h-4 w-4" />
                Mot de passe *
              </Label>
              <Input
                id="userPassword"
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="••••••••"
              />
              <p className="text-xs text-muted-foreground">
                Minimum 8 caractères
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="userRole">Rôle *</Label>
              <Select
                value={formData.role}
                onValueChange={(value: "admin" | "member") =>
                  setFormData({ ...formData, role: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="member">Membre</SelectItem>
                  <SelectItem value="admin">Administrateur</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Building2 className="h-4 w-4" />
                Affecter à des sociétés
              </Label>
              <div className="border rounded-lg p-4 space-y-3 bg-accent/10">
                <div className="flex items-center justify-between p-3 rounded-md bg-background hover:bg-accent/20 transition-colors">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="company-current"
                      checked={formData.assignedCompanies.includes(companyId)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFormData({
                            ...formData,
                            assignedCompanies: [...formData.assignedCompanies, companyId],
                          });
                        } else {
                          setFormData({
                            ...formData,
                            assignedCompanies: formData.assignedCompanies.filter(
                              (id) => id !== companyId
                            ),
                          });
                        }
                      }}
                      className="h-4 w-4 rounded border-gray-300 cursor-pointer"
                    />
                    <label htmlFor="company-current" className="cursor-pointer">
                      <div className="font-medium">{companyName}</div>
                      <div className="text-xs text-muted-foreground">Entreprise actuelle</div>
                    </label>
                  </div>
                  <Badge variant="outline" className="bg-primary/10">
                    Actuelle
                  </Badge>
                </div>

                <div className="flex items-center justify-between p-3 rounded-md bg-background hover:bg-accent/20 transition-colors">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="company-transport"
                      checked={formData.assignedCompanies.includes("company-2")}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFormData({
                            ...formData,
                            assignedCompanies: [...formData.assignedCompanies, "company-2"],
                          });
                        } else {
                          setFormData({
                            ...formData,
                            assignedCompanies: formData.assignedCompanies.filter(
                              (id) => id !== "company-2"
                            ),
                          });
                        }
                      }}
                      className="h-4 w-4 rounded border-gray-300 cursor-pointer"
                    />
                    <label htmlFor="company-transport" className="cursor-pointer">
                      <div className="font-medium">Transport Express</div>
                      <div className="text-xs text-muted-foreground">Gestion de Flotte</div>
                    </label>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 rounded-md bg-background hover:bg-accent/20 transition-colors">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="company-mecanique"
                      checked={formData.assignedCompanies.includes("company-3")}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFormData({
                            ...formData,
                            assignedCompanies: [...formData.assignedCompanies, "company-3"],
                          });
                        } else {
                          setFormData({
                            ...formData,
                            assignedCompanies: formData.assignedCompanies.filter(
                              (id) => id !== "company-3"
                            ),
                          });
                        }
                      }}
                      className="h-4 w-4 rounded border-gray-300 cursor-pointer"
                    />
                    <label htmlFor="company-mecanique" className="cursor-pointer">
                      <div className="font-medium">Garage Martin</div>
                      <div className="text-xs text-muted-foreground">Mécanique et Carrosserie</div>
                    </label>
                  </div>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">
                Sélectionnez les sociétés auxquelles cet utilisateur aura accès
              </p>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddUser(false)}>
              Annuler
            </Button>
            <Button onClick={handleAddUser}>Ajouter l'utilisateur</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit User Dialog */}
      <Dialog open={showEditUser} onOpenChange={setShowEditUser}>
        <DialogContent className="shadow-3d-strong">
          <DialogHeader>
            <DialogTitle>Modifier l'utilisateur</DialogTitle>
            <DialogDescription>
              Modifiez les informations de l'utilisateur
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="editUserName">Nom complet *</Label>
              <Input
                id="editUserName"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Jean Dupont"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="editUserEmail">Email *</Label>
              <Input
                id="editUserEmail"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="jean.dupont@example.com"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="editUserRole">Rôle *</Label>
              <Select
                value={formData.role}
                onValueChange={(value: "admin" | "member") =>
                  setFormData({ ...formData, role: value })
                }
                disabled={selectedUser?.role === "creator"}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="member">Membre</SelectItem>
                  <SelectItem value="admin">Administrateur</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditUser(false)}>
              Annuler
            </Button>
            <Button onClick={handleEditUser}>Enregistrer</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* History Dialog */}
      <Dialog open={showHistory} onOpenChange={setShowHistory}>
        <DialogContent className="shadow-3d-strong !max-w-[90vw] w-[90vw] !max-h-[90vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <div>
                <DialogTitle className="flex items-center gap-2">
                  <History className="h-5 w-5" />
                  Historique des modifications
                </DialogTitle>
                <DialogDescription>
                  Toutes les modifications effectuées sur les utilisateurs
                </DialogDescription>
              </div>
              {history.length > 0 && (
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => setShowDeleteHistoryConfirm(true)}
                  className="shadow-3d-strong"
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Supprimer l'historique
                </Button>
              )}
            </div>
          </DialogHeader>

          <div className="flex-1 overflow-y-auto py-4">
            {history.length === 0 ? (
              <div className="text-center py-12">
                <History className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                <p className="text-muted-foreground">Aucun historique disponible</p>
              </div>
            ) : (
              <div className="space-y-4">
                <AnimatePresence>
                  {history.map((entry, index) => {
                    const getActionColor = (action: string) => {
                      switch (action) {
                        case "add":
                          return "from-green-500 to-green-600";
                        case "edit":
                          return "from-blue-500 to-blue-600";
                        case "delete":
                          return "from-red-500 to-red-600";
                        default:
                          return "from-gray-500 to-gray-600";
                      }
                    };

                    const getActionIcon = (action: string) => {
                      switch (action) {
                        case "add":
                          return <Plus className="h-4 w-4 text-white" />;
                        case "edit":
                          return <Edit2 className="h-4 w-4 text-white" />;
                        case "delete":
                          return <Trash2 className="h-4 w-4 text-white" />;
                        default:
                          return <AlertCircle className="h-4 w-4 text-white" />;
                      }
                    };

                    const getActionLabel = (action: string) => {
                      switch (action) {
                        case "add":
                          return "Ajout";
                        case "edit":
                          return "Modification";
                        case "delete":
                          return "Suppression";
                        default:
                          return "Action";
                      }
                    };

                    return (
                      <motion.div
                        key={entry.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <Card className="shadow-3d-strong border-2 glass-morphism overflow-hidden hover:glow-effect transition-all">
                          <div className="p-4">
                            <div className="flex items-start gap-4">
                              {/* Icon */}
                              <div
                                className={`p-3 bg-gradient-to-br ${getActionColor(
                                  entry.action
                                )} rounded-xl shadow-lg flex-shrink-0`}
                              >
                                {getActionIcon(entry.action)}
                              </div>

                              {/* Content */}
                              <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between gap-4 mb-2">
                                  <div>
                                    <div className="flex items-center gap-2 mb-1">
                                      <Badge className={getRoleColor("admin")}>
                                        {getActionLabel(entry.action)}
                                      </Badge>
                                      {entry.targetType === "organization" && (
                                        <Badge variant="outline" className="bg-orange-500/10 text-orange-600 border-orange-500/20">
                                          <Building2 className="h-3 w-3 mr-1" />
                                          Entreprise
                                        </Badge>
                                      )}
                                      {entry.targetType === "user" && (
                                        <Badge variant="outline" className="bg-cyan-500/10 text-cyan-600 border-cyan-500/20">
                                          <Users className="h-3 w-3 mr-1" />
                                          Utilisateur
                                        </Badge>
                                      )}
                                      <span className="font-medium">{entry.targetUser}</span>
                                    </div>
                                    <p className="text-sm text-muted-foreground">
                                      {entry.details}
                                    </p>
                                  </div>
                                  <div className="text-right flex-shrink-0">
                                    <div className="text-sm text-muted-foreground flex items-center gap-1">
                                      <Clock className="h-3 w-3" />
                                      {formatLastSeen(entry.timestamp)}
                                    </div>
                                    <div className="text-xs text-muted-foreground mt-1">
                                      Par {entry.performedBy}
                                    </div>
                                    {/* Badge spécial pour les suppressions */}
                                    {entry.action === "delete" && (
                                      <Badge 
                                        variant="outline" 
                                        className="bg-red-500/10 text-red-600 border-red-500/20 mt-2"
                                      >
                                        <Shield className="h-3 w-3 mr-1" />
                                        Supprimé par {entry.performedBy.split(" ")[0]}
                                      </Badge>
                                    )}
                                  </div>
                                </div>

                                {/* Previous/New Data */}
                                {(entry.previousData || entry.newData) && (
                                  <div className="mt-3 p-3 bg-accent/10 rounded-lg border border-border">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                      {entry.previousData && (
                                        <div>
                                          <div className="text-xs font-medium text-muted-foreground mb-1">
                                            Avant :
                                          </div>
                                          <div className="text-sm space-y-1">
                                            {entry.previousData.name && (
                                              <div>Nom: {entry.previousData.name}</div>
                                            )}
                                            {entry.previousData.email && (
                                              <div>Email: {entry.previousData.email}</div>
                                            )}
                                            {entry.previousData.role && (
                                              <div>Rôle: {getRoleLabel(entry.previousData.role)}</div>
                                            )}
                                          </div>
                                        </div>
                                      )}
                                      {entry.newData && (
                                        <div>
                                          <div className="text-xs font-medium text-muted-foreground mb-1">
                                            Après :
                                          </div>
                                          <div className="text-sm space-y-1">
                                            {entry.newData.name && (
                                              <div>Nom: {entry.newData.name}</div>
                                            )}
                                            {entry.newData.email && (
                                              <div>Email: {entry.newData.email}</div>
                                            )}
                                            {entry.newData.role && (
                                              <div>Rôle: {getRoleLabel(entry.newData.role)}</div>
                                            )}
                                          </div>
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                )}

                                {/* Restore button for delete actions */}
                                {entry.action === "delete" && entry.previousData && (
                                  <div className="mt-3">
                                    {entry.targetType === "user" && (
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        className="shadow-3d-strong"
                                        onClick={() => {
                                          if (entry.previousData && entry.previousData.name && entry.previousData.email) {
                                            const restoredUser: User = {
                                              id: Date.now().toString(),
                                              name: entry.previousData.name || "",
                                              email: entry.previousData.email || "",
                                              role: entry.previousData.role || "member",
                                              isOnline: false,
                                              lastSeen: new Date(),
                                            };
                                            setUsers([...users, restoredUser]);
                                            toast.success(`Utilisateur ${restoredUser.name} restauré`);
                                          }
                                        }}
                                      >
                                        <RotateCcw className="mr-2 h-4 w-4" />
                                        Restaurer cet utilisateur
                                      </Button>
                                    )}
                                    {entry.targetType === "organization" && onRestoreOrg && (
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        className="shadow-3d-strong bg-green-500/10 hover:bg-green-500/20 border-green-500/20"
                                        onClick={() => {
                                          if (entry.previousData && entry.previousData.id && entry.previousData.name) {
                                            // Convertir le type en OrganizationType
                                            const getOrgTypeValue = (typeLabel: string) => {
                                              switch (typeLabel) {
                                                case "Gestion de Flotte": return "fleet";
                                                case "Gestion Multi": return "multi-management";
                                                case "Mécanique et Carrosserie": return "mechanic";
                                                case "Gestion Budgétaire": return "budget";
                                                case "Flotte de Taxi": return "taxi-fleet";
                                                default: return "entreprise";
                                              }
                                            };

                                            const restoredOrg = {
                                              id: entry.previousData.id,
                                              name: entry.previousData.name,
                                              type: getOrgTypeValue(entry.previousData.type || "Entreprise"),
                                              role: entry.previousData.role || "member",
                                            };
                                            
                                            onRestoreOrg(restoredOrg);
                                            toast.success(`Entreprise "${restoredOrg.name}" restaurée avec succès !`);
                                          }
                                        }}
                                      >
                                        <RotateCcw className="mr-2 h-4 w-4 text-green-600" />
                                        <span className="text-green-600 font-medium">Restaurer cette entreprise</span>
                                      </Button>
                                    )}
                                    {entry.targetType === "organization" && !onRestoreOrg && (
                                      <div className="flex items-center gap-2 p-3 bg-orange-500/10 rounded-lg border border-orange-500/20">
                                        <AlertCircle className="h-4 w-4 text-orange-600" />
                                        <span className="text-sm text-orange-600">
                                          La restauration d'entreprises n'est pas disponible dans ce contexte
                                        </span>
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </Card>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button onClick={() => setShowHistory(false)}>Fermer</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete History Confirmation Dialog */}
      <Dialog open={showDeleteHistoryConfirm} onOpenChange={setShowDeleteHistoryConfirm}>
        <DialogContent className="shadow-3d-strong">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-destructive" />
              Supprimer l'historique
            </DialogTitle>
            <DialogDescription>
              Êtes-vous sûr de vouloir supprimer tout l'historique ? Cette action est irréversible.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowDeleteHistoryConfirm(false)}
            >
              Annuler
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                clearHistory();
                setShowDeleteHistoryConfirm(false);
                toast.success("Historique supprimé");
              }}
            >
              Supprimer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}