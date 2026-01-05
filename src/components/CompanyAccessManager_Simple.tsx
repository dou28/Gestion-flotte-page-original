import { useState } from "react";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { X } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface CompanyMember {
  id: string;
  name: string;
  email: string;
  role: "admin" | "member";
}

interface CompanyAccessManagerSimpleProps {
  companyName: string;
  companyId: string;
}

// Utilisateurs disponibles dans le système (pas encore membres de cette entreprise)
const availableUsers = [
  { id: "user-1", name: "Sophie Martin", email: "sophie.martin@example.com" },
  { id: "user-2", name: "Thomas Dubois", email: "thomas.dubois@example.com" },
  { id: "user-3", name: "Marie Laurent", email: "marie.laurent@example.com" },
  { id: "user-4", name: "Pierre Leroy", email: "pierre.leroy@example.com" },
];

export function CompanyAccessManagerSimple({
  companyName,
  companyId,
}: CompanyAccessManagerSimpleProps) {
  const [members, setMembers] = useState<CompanyMember[]>([
    {
      id: "member-1",
      name: "Duncan",
      email: "duncan.cordier1@gmail.com",
      role: "admin",
    },
    {
      id: "member-2",
      name: "Emmanuelle",
      email: "emmanuelle.cordier1@gmail.com",
      role: "member",
    },
    {
      id: "member-3",
      name: "hello",
      email: "hellodu28@gmail.com",
      role: "member",
    },
  ]);

  const [selectedUser, setSelectedUser] = useState<string>("");
  const [selectedRole, setSelectedRole] = useState<"admin" | "member">("member");

  const handleAddMember = () => {
    if (!selectedUser) {
      toast.error("Veuillez sélectionner un utilisateur");
      return;
    }

    const user = availableUsers.find((u) => u.id === selectedUser);
    if (!user) return;

    // Vérifier si l'utilisateur est déjà membre
    if (members.some((m) => m.email === user.email)) {
      toast.error("Cet utilisateur est déjà membre de cette entreprise");
      return;
    }

    const newMember: CompanyMember = {
      id: `member-${Date.now()}`,
      name: user.name,
      email: user.email,
      role: selectedRole,
    };

    setMembers([...members, newMember]);
    toast.success(`${user.name} a été ajouté avec le rôle ${selectedRole === "admin" ? "Administrateur" : "Membre"}`);
    setSelectedUser("");
    setSelectedRole("member");
  };

  const handleRemoveMember = (memberId: string) => {
    const member = members.find((m) => m.id === memberId);
    if (!member) return;

    setMembers(members.filter((m) => m.id !== memberId));
    toast.success(`${member.name} a été retiré de l'entreprise`);
  };

  return (
    <div className="space-y-6">
      {/* Section Ajouter un utilisateur */}
      <div className="space-y-4 p-6 rounded-lg bg-accent/5 border">
        <h3 className="font-semibold">Ajouter un utilisateur</h3>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <Select value={selectedUser} onValueChange={setSelectedUser}>
              <SelectTrigger className="w-full bg-background">
                <SelectValue placeholder="Sélectionner un utilisateur" />
              </SelectTrigger>
              <SelectContent>
                {availableUsers.map((user) => (
                  <SelectItem key={user.id} value={user.id}>
                    {user.name} ({user.email})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="w-full sm:w-40">
            <Select
              value={selectedRole}
              onValueChange={(value: "admin" | "member") => setSelectedRole(value)}
            >
              <SelectTrigger className="bg-background">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="member">Membre</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button onClick={handleAddMember} className="sm:w-auto w-full">
            Ajouter
          </Button>
        </div>
      </div>

      {/* Section Membres */}
      <div className="space-y-4">
        <h3 className="font-semibold">
          Membres ({members.length})
        </h3>

        <div className="space-y-3">
          {members.map((member) => (
            <div
              key={member.id}
              className="flex items-center justify-between p-4 rounded-lg bg-accent/5 border hover:bg-accent/10 transition-colors"
            >
              <div className="flex-1">
                <div className="font-medium">{member.name}</div>
                <div className="text-sm text-muted-foreground">{member.email}</div>
              </div>

              <div className="flex items-center gap-3">
                <Badge
                  variant={member.role === "admin" ? "default" : "secondary"}
                  className={
                    member.role === "admin"
                      ? "bg-primary/20 text-primary hover:bg-primary/30"
                      : ""
                  }
                >
                  {member.role === "admin" ? "Admin" : "Membre"}
                </Badge>

                <Button
                  variant="ghost"
                  size="sm"
                  className="text-destructive hover:text-destructive hover:bg-destructive/10"
                  onClick={() => handleRemoveMember(member.id)}
                >
                  Supprimer
                </Button>
              </div>
            </div>
          ))}

          {members.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              Aucun membre pour le moment
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
