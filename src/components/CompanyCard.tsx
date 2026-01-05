import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Eye, Edit, Trash2, Users, Car } from "lucide-react";
import { Card3D } from "./Card3D";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface CompanyCardProps {
  id: string;
  name: string;
  address: string;
  contact: string;
  vehicles: number;
  drivers: number;
  status: "active" | "inactive";
  image: string;
  onView?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

export function CompanyCard({
  name,
  address,
  contact,
  vehicles,
  drivers,
  status,
  image,
  onView,
  onEdit,
  onDelete,
}: CompanyCardProps) {
  const statusColors = {
    active: "bg-green-500",
    inactive: "bg-gray-500",
  };

  const statusLabels = {
    active: "Active",
    inactive: "Inactive",
  };

  return (
    <Card3D>
      <Card className="overflow-hidden shadow-3d border-2 hover:glow-effect transition-all duration-300 bg-card/50 backdrop-blur-sm">
        <div className="relative h-48 overflow-hidden">
          <motion.div
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.4 }}
            className="w-full h-full"
          >
            <ImageWithFallback
              src={image}
              alt={name}
              className="w-full h-full object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <h3 className="text-white mb-1">{name}</h3>
          </div>
          <div className="absolute top-4 right-4">
            <Badge className={`${statusColors[status]} text-white border-0`}>
              {statusLabels[status]}
            </Badge>
          </div>
        </div>
        
        <div className="p-6 space-y-4">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">{address}</p>
            <p className="text-sm text-muted-foreground">Contact: {contact}</p>
          </div>

          <div className="flex gap-4 py-2">
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary/10">
              <div className="p-1.5 rounded-md bg-primary/20">
                <Car className="h-4 w-4" />
              </div>
              <div>
                <p className="text-lg">{vehicles}</p>
                <p className="text-xs text-muted-foreground">Véhicules</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary/10">
              <div className="p-1.5 rounded-md bg-primary/20">
                <Users className="h-4 w-4" />
              </div>
              <div>
                <p className="text-lg">{drivers}</p>
                <p className="text-xs text-muted-foreground">Chauffeurs</p>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onView}
              className="flex-1 group"
            >
              <Eye className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform" />
              Voir
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onEdit}
              className="group"
            >
              <Edit className="h-4 w-4 group-hover:scale-110 transition-transform" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onDelete}
              className="group text-destructive hover:text-destructive"
            >
              <Trash2 className="h-4 w-4 group-hover:scale-110 transition-transform" />
            </Button>
          </div>
        </div>
      </Card>
    </Card3D>
  );
}
