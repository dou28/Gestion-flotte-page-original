import { useState, useRef, useEffect } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { ThemeToggle } from "./ThemeToggle";
import {
  Bell,
  Sun,
  Moon,
  User,
  Edit3,
  Users,
  Settings,
  Building2,
  LogOut,
  History,
  Shield,
  Wifi,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface UserMenuProps {
  onChangeCompany?: () => void;
  onLogout?: () => void;
  userName?: string;
  userEmail?: string;
  notificationCount?: number;
  onMyAccount?: () => void;
  onEditMode?: () => void;
  onUserManagement?: () => void;
  onSettings?: () => void;
  onHistory?: () => void;
  onAccess?: () => void;
  onOnlineUsers?: () => void;
  userRole?: "admin" | "manager" | "user";
}

export function UserMenu({
  onChangeCompany,
  onLogout,
  userName = "Duncan Cordier",
  userEmail = "duncan.cordier1@gmail.com",
  notificationCount = 3,
  onMyAccount,
  onEditMode,
  onUserManagement,
  onSettings,
  onHistory,
  onAccess,
  onOnlineUsers,
  userRole = "user",
}: UserMenuProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Fermer le menu si on clique en dehors
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const menuItems = [
    {
      icon: User,
      label: "Mon compte",
      onClick: () => {
        onMyAccount?.();
        setIsMenuOpen(false);
      },
    },
    {
      icon: Edit3,
      label: "Mode édition",
      onClick: () => {
        onEditMode?.();
        setIsMenuOpen(false);
      },
    },
    ...(userRole === "admin"
      ? [
          {
            icon: Users,
            label: "Gestion utilisateurs",
            onClick: () => {
              onUserManagement?.();
              setIsMenuOpen(false);
            },
            isAdmin: true,
          },
        ]
      : []),
    ...(userRole === "admin"
      ? [
          {
            icon: History,
            label: "Historique",
            onClick: () => {
              onHistory?.();
              setIsMenuOpen(false);
            },
            isAdmin: true,
          },
        ]
      : []),
    ...(userRole === "admin"
      ? [
          {
            icon: Shield,
            label: "Gérer les accès",
            onClick: () => {
              onAccess?.();
              setIsMenuOpen(false);
            },
            isAdmin: true,
          },
        ]
      : []),
    {
      icon: Settings,
      label: "Paramètres",
      onClick: () => {
        onSettings?.();
        setIsMenuOpen(false);
      },
    },
    {
      icon: Building2,
      label: "Changer d'entreprise",
      onClick: () => {
        onChangeCompany?.();
        setIsMenuOpen(false);
      },
    },
    {
      icon: LogOut,
      label: "Déconnexion",
      onClick: () => {
        onLogout?.();
        setIsMenuOpen(false);
      },
      isDanger: true,
    },
    ...(userRole === "admin"
      ? [
          {
            icon: Wifi,
            label: "Utilisateurs en ligne",
            onClick: () => {
              onOnlineUsers?.();
              setIsMenuOpen(false);
            },
            isAdmin: true,
          },
        ]
      : []),
  ];

  return (
    <div className="flex items-center gap-2" ref={menuRef}>
      {/* Notifications */}
      <div className="relative">
        <Button
          variant="ghost"
          size="icon"
          className="relative rounded-full hover:bg-accent transition-all"
        >
          <Bell className="h-5 w-5" />
          {notificationCount > 0 && (
            <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-red-500 text-white text-xs">
              {notificationCount}
            </Badge>
          )}
        </Button>
      </div>

      {/* Theme Toggle */}
      <ThemeToggle />

      {/* User Avatar & Menu */}
      <div className="relative">
        <Button
          variant="ghost"
          className="rounded-full px-3 py-2 hover:bg-accent transition-all flex items-center gap-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white shadow-3d-strong">
            {userName
              .split(" ")
              .map((n) => n[0])
              .join("")
              .toUpperCase()}
          </div>
          <span className="hidden md:inline-block">DU</span>
        </Button>

        {/* Dropdown Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 top-full mt-2 z-50"
            >
              <Card className="w-64 shadow-3d-strong border-2 overflow-hidden">
                {/* User Info Header */}
                <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-slate-800 dark:to-slate-900 border-b">
                  <p className="font-medium">{userName}</p>
                  <p className="text-sm text-muted-foreground">{userEmail}</p>
                </div>

                {/* Menu Items */}
                <div className="p-2">
                  {menuItems.map((item, index) => (
                    <button
                      key={index}
                      onClick={item.onClick}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all hover:bg-accent ${
                        item.isDanger
                          ? "text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950"
                          : ""
                      }`}
                    >
                      <item.icon className="h-4 w-4" />
                      <span className="text-sm">{item.label}</span>
                    </button>
                  ))}
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}