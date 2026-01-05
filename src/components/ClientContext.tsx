import { createContext, useContext, useState, ReactNode } from "react";

export interface Vehicle {
  id: string;
  immatriculation: string;
  marque: string;
  modele: string;
  annee: string;
  vin?: string;
  dateAjout: string;
}

export interface Client {
  id: string;
  type: "particulier" | "professionnel";
  nom: string;
  prenom?: string;
  tel: string;
  email: string;
  adresse: string;
  codePostal: string;
  ville: string;
  raisonSociale?: string;
  siret?: string;
  numeroTVA?: string;
  notes?: string;
  dateCreation: string;
  vehicules: Vehicle[];
}

interface ClientContextType {
  clients: Client[];
  addClient: (client: Client) => void;
  updateClient: (id: string, client: Partial<Client>) => void;
  deleteClient: (id: string) => void;
  getClientDisplayName: (client: Client) => string;
  addVehicleToClient: (clientId: string, vehicle: Vehicle) => void;
  updateClientVehicle: (clientId: string, vehicleId: string, vehicle: Partial<Vehicle>) => void;
  deleteClientVehicle: (clientId: string, vehicleId: string) => void;
  getClientVehicles: (clientId: string) => Vehicle[];
  getAllVehicles: () => { vehicle: Vehicle; client: Client }[];
}

const ClientContext = createContext<ClientContextType | undefined>(undefined);

export function useClients() {
  const context = useContext(ClientContext);
  if (!context) {
    throw new Error("useClients must be used within a ClientProvider");
  }
  return context;
}

interface ClientProviderProps {
  children: ReactNode;
}

export function ClientProvider({ children }: ClientProviderProps) {
  const [clients, setClients] = useState<Client[]>([
    {
      id: "1",
      type: "particulier",
      nom: "Dupont",
      prenom: "Jean",
      tel: "06 12 34 56 78",
      email: "j.dupont@gmail.com",
      adresse: "15 rue de la Paix",
      codePostal: "75001",
      ville: "Paris",
      dateCreation: "2024-01-15",
      vehicules: [
        {
          id: "v1",
          immatriculation: "AB-123-CD",
          marque: "Renault",
          modele: "Clio",
          annee: "2020",
          vin: "VF1RJ000123456789",
          dateAjout: "2024-01-15",
        },
        {
          id: "v2",
          immatriculation: "EF-456-GH",
          marque: "Peugeot",
          modele: "308",
          annee: "2019",
          vin: "VF3LC000987654321",
          dateAjout: "2024-03-20",
        },
      ],
    },
    {
      id: "2",
      type: "professionnel",
      nom: "Martin",
      prenom: "Sophie",
      raisonSociale: "Transport Martin SARL",
      siret: "123 456 789 00012",
      numeroTVA: "FR12345678901",
      tel: "01 23 45 67 89",
      email: "contact@transport-martin.fr",
      adresse: "45 avenue des Entreprises",
      codePostal: "92000",
      ville: "Nanterre",
      dateCreation: "2023-06-20",
      notes: "Client régulier - Flotte de 5 véhicules",
      vehicules: [
        {
          id: "v3",
          immatriculation: "IJ-789-KL",
          marque: "Renault",
          modele: "Master",
          annee: "2021",
          vin: "VF1MA000555666777",
          dateAjout: "2023-06-20",
        },
        {
          id: "v4",
          immatriculation: "MN-012-OP",
          marque: "Citroën",
          modele: "Berlingo",
          annee: "2022",
          vin: "VF7BC000111222333",
          dateAjout: "2023-08-15",
        },
        {
          id: "v5",
          immatriculation: "QR-345-ST",
          marque: "Ford",
          modele: "Transit",
          annee: "2020",
          vin: "WF0XXXX1234567890",
          dateAjout: "2023-10-10",
        },
      ],
    },
    {
      id: "3",
      type: "particulier",
      nom: "Bernard",
      prenom: "Paul",
      tel: "06 98 76 54 32",
      email: "p.bernard@hotmail.fr",
      adresse: "8 boulevard Victor Hugo",
      codePostal: "69002",
      ville: "Lyon",
      dateCreation: "2025-11-10",
      vehicules: [
        {
          id: "v6",
          immatriculation: "UV-678-WX",
          marque: "BMW",
          modele: "Série 3",
          annee: "2018",
          vin: "WBA1234567890ABCD",
          dateAjout: "2025-11-10",
        },
      ],
    },
  ]);

  const addClient = (client: Client) => {
    setClients([...clients, client]);
  };

  const updateClient = (id: string, updatedClient: Partial<Client>) => {
    setClients(clients.map((c) => (c.id === id ? { ...c, ...updatedClient } : c)));
  };

  const deleteClient = (id: string) => {
    setClients(clients.filter((c) => c.id !== id));
  };

  const getClientDisplayName = (client: Client) => {
    if (client.type === "professionnel" && client.raisonSociale) {
      return client.raisonSociale;
    }
    return `${client.prenom || ""} ${client.nom}`.trim();
  };

  const addVehicleToClient = (clientId: string, vehicle: Vehicle) => {
    setClients(clients.map((c) => (c.id === clientId ? { ...c, vehicules: [...c.vehicules, vehicle] } : c)));
  };

  const updateClientVehicle = (clientId: string, vehicleId: string, vehicle: Partial<Vehicle>) => {
    setClients(clients.map((c) => (c.id === clientId ? { ...c, vehicules: c.vehicules.map((v) => (v.id === vehicleId ? { ...v, ...vehicle } : v)) } : c)));
  };

  const deleteClientVehicle = (clientId: string, vehicleId: string) => {
    setClients(clients.map((c) => (c.id === clientId ? { ...c, vehicules: c.vehicules.filter((v) => v.id !== vehicleId) } : c)));
  };

  const getClientVehicles = (clientId: string) => {
    const client = clients.find((c) => c.id === clientId);
    return client ? client.vehicules : [];
  };

  const getAllVehicles = () => {
    return clients.flatMap((client) => client.vehicules.map((vehicle) => ({ vehicle, client })));
  };

  return (
    <ClientContext.Provider
      value={{
        clients,
        addClient,
        updateClient,
        deleteClient,
        getClientDisplayName,
        addVehicleToClient,
        updateClientVehicle,
        deleteClientVehicle,
        getClientVehicles,
        getAllVehicles,
      }}
    >
      {children}
    </ClientContext.Provider>
  );
}