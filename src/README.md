# Guide d'intégration Supabase - Système de Gestion de Véhicules

## 📋 Table des matières
1. [Vue d'ensemble](#vue-densemble)
2. [Architecture de l'application](#architecture-de-lapplication)
3. [Schéma de base de données](#schéma-de-base-de-données)
4. [Tables Supabase](#tables-supabase)
5. [Politiques de sécurité (RLS)](#politiques-de-sécurité-rls)
6. [Fonctions et Triggers](#fonctions-et-triggers)
7. [Intégration Frontend](#intégration-frontend)
8. [Variables d'environnement](#variables-denvironnement)

---

## 🎯 Vue d'ensemble

Application moderne de gestion de véhicules, chauffeurs et entreprises avec :
- **Design 3D** : Glassmorphism, animations fluides, cartes interactives
- **Multi-entreprises** : Gestion de plusieurs types d'entreprises (Flotte, Taxi, Mécanique, etc.)
- **Système d'accès** : Rôles (Creator, Admin, Member) avec permissions granulaires
- **Historique complet** : Traçabilité de toutes les actions avec restauration
- **Documents** : Gestion de documents (Excel, Word, PDF)
- **Facturation** : Système de facturation professionnel
- **Fiches clients** : Gestion des clients et de leurs véhicules

---

## 🏗️ Architecture de l'application

### Flux de navigation
```
Login → Sélection d'entreprise → Dashboard
```

### Entités principales
1. **Organizations** (Entreprises)
2. **Users** (Utilisateurs)
3. **Vehicles** (Véhicules)
4. **Drivers** (Chauffeurs)
5. **Clients** (Clients pour les garages)
6. **Invoices** (Factures)
7. **Documents** (Documents)
8. **History** (Historique global)

### Types d'entreprises
- `fleet` : Gestion de Flotte
- `multi-management` : Gestion Multi
- `mechanic` : Mécanique et Carrosserie
- `budget` : Gestion Budgétaire
- `taxi-fleet` : Flotte de Taxi
- `entreprise` : Entreprise générique

---

## 🗄️ Schéma de base de données

### 1. Table `organizations`
Stocke toutes les entreprises du système.

```sql
CREATE TABLE organizations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('fleet', 'multi-management', 'mechanic', 'budget', 'taxi-fleet', 'entreprise')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_by UUID REFERENCES auth.users(id),
  is_deleted BOOLEAN DEFAULT FALSE,
  deleted_at TIMESTAMP WITH TIME ZONE,
  deleted_by UUID REFERENCES auth.users(id)
);

-- Index pour les performances
CREATE INDEX idx_organizations_type ON organizations(type);
CREATE INDEX idx_organizations_created_by ON organizations(created_by);
CREATE INDEX idx_organizations_deleted ON organizations(is_deleted);
```

---

### 2. Table `organization_members`
Gère l'appartenance des utilisateurs aux organisations avec leurs rôles.

```sql
CREATE TABLE organization_members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('creator', 'admin', 'member')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Un utilisateur ne peut avoir qu'un seul rôle par organisation
  UNIQUE(organization_id, user_id)
);

-- Index pour les performances
CREATE INDEX idx_org_members_org ON organization_members(organization_id);
CREATE INDEX idx_org_members_user ON organization_members(user_id);
CREATE INDEX idx_org_members_role ON organization_members(role);
```

---

### 3. Table `user_profiles`
Informations étendues des utilisateurs (complète auth.users).

```sql
CREATE TABLE user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  avatar_url TEXT,
  phone TEXT,
  is_online BOOLEAN DEFAULT FALSE,
  last_seen TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Trigger pour créer automatiquement le profil après l'inscription
CREATE OR REPLACE FUNCTION create_user_profile()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO user_profiles (id, name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'name', NEW.email));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION create_user_profile();
```

---

### 4. Table `vehicles`
Gestion des véhicules.

```sql
CREATE TABLE vehicles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  
  -- Informations du véhicule
  name TEXT NOT NULL,
  brand TEXT NOT NULL,
  model TEXT NOT NULL,
  year INTEGER,
  license_plate TEXT,
  vin TEXT, -- Vehicle Identification Number
  color TEXT,
  
  -- Statut
  status TEXT CHECK (status IN ('available', 'in-use', 'maintenance', 'out-of-service')) DEFAULT 'available',
  
  -- Données techniques
  fuel_type TEXT CHECK (fuel_type IN ('gasoline', 'diesel', 'electric', 'hybrid')),
  mileage INTEGER DEFAULT 0,
  last_maintenance_date DATE,
  next_maintenance_date DATE,
  insurance_expiry DATE,
  
  -- Assignation
  assigned_driver_id UUID REFERENCES drivers(id) ON DELETE SET NULL,
  
  -- Métadonnées
  notes TEXT,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_by UUID REFERENCES auth.users(id),
  is_deleted BOOLEAN DEFAULT FALSE,
  deleted_at TIMESTAMP WITH TIME ZONE,
  deleted_by UUID REFERENCES auth.users(id)
);

-- Index
CREATE INDEX idx_vehicles_org ON vehicles(organization_id);
CREATE INDEX idx_vehicles_status ON vehicles(status);
CREATE INDEX idx_vehicles_driver ON vehicles(assigned_driver_id);
CREATE INDEX idx_vehicles_deleted ON vehicles(is_deleted);
```

---

### 5. Table `drivers`
Gestion des chauffeurs.

```sql
CREATE TABLE drivers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  
  -- Informations personnelles
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  date_of_birth DATE,
  address TEXT,
  
  -- Licence
  license_number TEXT,
  license_expiry DATE,
  license_category TEXT,
  
  -- Statut
  status TEXT CHECK (status IN ('active', 'inactive', 'on-leave', 'terminated')) DEFAULT 'active',
  hire_date DATE,
  
  -- Assignation véhicule
  assigned_vehicle_id UUID REFERENCES vehicles(id) ON DELETE SET NULL,
  
  -- Métadonnées
  notes TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_by UUID REFERENCES auth.users(id),
  is_deleted BOOLEAN DEFAULT FALSE,
  deleted_at TIMESTAMP WITH TIME ZONE,
  deleted_by UUID REFERENCES auth.users(id)
);

-- Index
CREATE INDEX idx_drivers_org ON drivers(organization_id);
CREATE INDEX idx_drivers_status ON drivers(status);
CREATE INDEX idx_drivers_vehicle ON drivers(assigned_vehicle_id);
CREATE INDEX idx_drivers_deleted ON drivers(is_deleted);
```

---

### 6. Table `clients`
Gestion des clients (pour les garages mécaniques).

```sql
CREATE TABLE clients (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  
  -- Informations client
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT NOT NULL,
  address TEXT,
  company_name TEXT,
  
  -- Statut
  status TEXT CHECK (status IN ('active', 'inactive', 'blocked')) DEFAULT 'active',
  
  -- Métadonnées
  notes TEXT,
  total_invoices NUMERIC(10, 2) DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_by UUID REFERENCES auth.users(id),
  is_deleted BOOLEAN DEFAULT FALSE,
  deleted_at TIMESTAMP WITH TIME ZONE,
  deleted_by UUID REFERENCES auth.users(id)
);

-- Index
CREATE INDEX idx_clients_org ON clients(organization_id);
CREATE INDEX idx_clients_status ON clients(status);
CREATE INDEX idx_clients_deleted ON clients(is_deleted);
```

---

### 7. Table `client_vehicles`
Véhicules associés aux clients (pour les garages).

```sql
CREATE TABLE client_vehicles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  client_id UUID NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  
  -- Informations véhicule
  brand TEXT NOT NULL,
  model TEXT NOT NULL,
  year INTEGER,
  license_plate TEXT NOT NULL,
  vin TEXT,
  color TEXT,
  mileage INTEGER,
  
  -- Métadonnées
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  is_deleted BOOLEAN DEFAULT FALSE
);

-- Index
CREATE INDEX idx_client_vehicles_client ON client_vehicles(client_id);
CREATE INDEX idx_client_vehicles_org ON client_vehicles(organization_id);
CREATE INDEX idx_client_vehicles_deleted ON client_vehicles(is_deleted);
```

---

### 8. Table `mechanic_categories`
Catégories de services pour les garages mécaniques.

```sql
CREATE TABLE mechanic_categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  icon TEXT, -- Nom de l'icône Lucide
  color TEXT, -- Couleur hex pour l'UI
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Données par défaut pour les garages mécaniques
INSERT INTO mechanic_categories (organization_id, name, description, icon, color)
SELECT 
  id,
  category.name,
  category.description,
  category.icon,
  category.color
FROM organizations,
LATERAL (VALUES
  ('Réparations Mécaniques', 'Moteur, transmission, freins', 'Wrench', '#3b82f6'),
  ('Carrosserie et Peinture', 'Débosselage, peinture, réparations', 'PaintBucket', '#ef4444'),
  ('Diagnostics Électroniques', 'Analyse électronique, diagnostic OBD', 'Cpu', '#10b981'),
  ('Entretien Préventif', 'Révisions, vidanges, contrôles', 'ClipboardCheck', '#f59e0b')
) AS category(name, description, icon, color)
WHERE organizations.type = 'mechanic';
```

---

### 9. Table `work_orders`
Ordres de travail / Interventions (pour les garages).

```sql
CREATE TABLE work_orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  client_id UUID NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
  client_vehicle_id UUID NOT NULL REFERENCES client_vehicles(id) ON DELETE CASCADE,
  category_id UUID REFERENCES mechanic_categories(id) ON DELETE SET NULL,
  
  -- Informations de l'ordre
  order_number TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  
  -- Statut
  status TEXT CHECK (status IN ('pending', 'in-progress', 'completed', 'cancelled')) DEFAULT 'pending',
  priority TEXT CHECK (priority IN ('low', 'medium', 'high', 'urgent')) DEFAULT 'medium',
  
  -- Dates
  scheduled_date TIMESTAMP WITH TIME ZONE,
  started_at TIMESTAMP WITH TIME ZONE,
  completed_at TIMESTAMP WITH TIME ZONE,
  
  -- Financier
  estimated_cost NUMERIC(10, 2),
  actual_cost NUMERIC(10, 2),
  
  -- Assignation
  assigned_to UUID REFERENCES user_profiles(id),
  
  -- Métadonnées
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_by UUID REFERENCES auth.users(id),
  is_deleted BOOLEAN DEFAULT FALSE
);

-- Index
CREATE INDEX idx_work_orders_org ON work_orders(organization_id);
CREATE INDEX idx_work_orders_client ON work_orders(client_id);
CREATE INDEX idx_work_orders_status ON work_orders(status);
CREATE INDEX idx_work_orders_deleted ON work_orders(is_deleted);

-- Séquence pour les numéros d'ordre
CREATE SEQUENCE work_order_number_seq START 1000;
```

---

### 10. Table `invoices`
Système de facturation.

```sql
CREATE TABLE invoices (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  
  -- Client (peut être lié à un client ou être externe)
  client_id UUID REFERENCES clients(id) ON DELETE SET NULL,
  client_name TEXT NOT NULL,
  client_email TEXT,
  client_phone TEXT,
  client_address TEXT,
  
  -- Informations facture
  invoice_number TEXT UNIQUE NOT NULL,
  invoice_date DATE NOT NULL DEFAULT CURRENT_DATE,
  due_date DATE NOT NULL,
  
  -- Statut
  status TEXT CHECK (status IN ('draft', 'sent', 'paid', 'overdue', 'cancelled')) DEFAULT 'draft',
  
  -- Montants
  subtotal NUMERIC(10, 2) NOT NULL DEFAULT 0,
  tax_rate NUMERIC(5, 2) DEFAULT 20.0, -- TVA 20%
  tax_amount NUMERIC(10, 2) NOT NULL DEFAULT 0,
  discount_amount NUMERIC(10, 2) DEFAULT 0,
  total_amount NUMERIC(10, 2) NOT NULL DEFAULT 0,
  
  -- Paiement
  payment_method TEXT CHECK (payment_method IN ('cash', 'card', 'bank-transfer', 'check')),
  payment_date DATE,
  
  -- Métadonnées
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_by UUID REFERENCES auth.users(id),
  is_deleted BOOLEAN DEFAULT FALSE
);

-- Index
CREATE INDEX idx_invoices_org ON invoices(organization_id);
CREATE INDEX idx_invoices_client ON invoices(client_id);
CREATE INDEX idx_invoices_status ON invoices(status);
CREATE INDEX idx_invoices_date ON invoices(invoice_date DESC);
CREATE INDEX idx_invoices_deleted ON invoices(is_deleted);

-- Séquence pour les numéros de facture
CREATE SEQUENCE invoice_number_seq START 1000;
```

---

### 11. Table `invoice_items`
Lignes de facture.

```sql
CREATE TABLE invoice_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  invoice_id UUID NOT NULL REFERENCES invoices(id) ON DELETE CASCADE,
  
  -- Article/Service
  description TEXT NOT NULL,
  quantity NUMERIC(10, 2) NOT NULL DEFAULT 1,
  unit_price NUMERIC(10, 2) NOT NULL,
  total_price NUMERIC(10, 2) NOT NULL,
  
  -- Ordre d'affichage
  position INTEGER NOT NULL DEFAULT 0,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index
CREATE INDEX idx_invoice_items_invoice ON invoice_items(invoice_id);

-- Trigger pour recalculer le total de la facture
CREATE OR REPLACE FUNCTION recalculate_invoice_total()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE invoices
  SET 
    subtotal = (SELECT COALESCE(SUM(total_price), 0) FROM invoice_items WHERE invoice_id = NEW.invoice_id),
    updated_at = NOW()
  WHERE id = NEW.invoice_id;
  
  UPDATE invoices
  SET 
    tax_amount = subtotal * (tax_rate / 100),
    total_amount = subtotal + (subtotal * (tax_rate / 100)) - discount_amount
  WHERE id = NEW.invoice_id;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER on_invoice_item_change
  AFTER INSERT OR UPDATE OR DELETE ON invoice_items
  FOR EACH ROW
  EXECUTE FUNCTION recalculate_invoice_total();
```

---

### 12. Table `documents`
Gestion des documents (Excel, Word, PDF).

```sql
CREATE TABLE documents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  
  -- Informations document
  name TEXT NOT NULL,
  type TEXT CHECK (type IN ('excel', 'word', 'pdf', 'image', 'other')) NOT NULL,
  file_url TEXT NOT NULL, -- URL Supabase Storage
  file_size INTEGER, -- Taille en octets
  mime_type TEXT,
  
  -- Catégorisation
  category TEXT CHECK (category IN ('invoice', 'contract', 'report', 'maintenance', 'insurance', 'other')) DEFAULT 'other',
  
  -- Associations
  related_to_type TEXT CHECK (related_to_type IN ('vehicle', 'driver', 'client', 'invoice', 'work_order')),
  related_to_id UUID,
  
  -- Métadonnées
  tags TEXT[], -- Array de tags pour la recherche
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_by UUID REFERENCES auth.users(id),
  is_deleted BOOLEAN DEFAULT FALSE
);

-- Index
CREATE INDEX idx_documents_org ON documents(organization_id);
CREATE INDEX idx_documents_type ON documents(type);
CREATE INDEX idx_documents_category ON documents(category);
CREATE INDEX idx_documents_related ON documents(related_to_type, related_to_id);
CREATE INDEX idx_documents_tags ON documents USING GIN(tags);
CREATE INDEX idx_documents_deleted ON documents(is_deleted);
```

---

### 13. Table `activity_history`
Historique global de toutes les actions.

```sql
CREATE TABLE activity_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
  
  -- Action
  action TEXT CHECK (action IN ('add', 'edit', 'delete')) NOT NULL,
  target_type TEXT CHECK (target_type IN ('user', 'organization', 'vehicle', 'driver', 'client', 'invoice', 'document', 'work_order')) NOT NULL,
  target_id UUID,
  target_name TEXT NOT NULL,
  
  -- Détails
  details TEXT NOT NULL,
  previous_data JSONB, -- Données avant modification
  new_data JSONB, -- Nouvelles données
  
  -- Métadonnées
  performed_by UUID NOT NULL REFERENCES auth.users(id),
  performed_by_name TEXT NOT NULL,
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- IP et user agent pour l'audit
  ip_address INET,
  user_agent TEXT
);

-- Index pour les performances
CREATE INDEX idx_activity_org ON activity_history(organization_id);
CREATE INDEX idx_activity_type ON activity_history(target_type);
CREATE INDEX idx_activity_timestamp ON activity_history(timestamp DESC);
CREATE INDEX idx_activity_user ON activity_history(performed_by);
```

---

## 🔒 Politiques de sécurité (RLS)

### Activation de RLS
```sql
-- Activer RLS sur toutes les tables
ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE organization_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE vehicles ENABLE ROW LEVEL SECURITY;
ALTER TABLE drivers ENABLE ROW LEVEL SECURITY;
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE client_vehicles ENABLE ROW LEVEL SECURITY;
ALTER TABLE mechanic_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE work_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoice_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_history ENABLE ROW LEVEL SECURITY;
```

---

### Politiques pour `organizations`
```sql
-- Les utilisateurs peuvent voir les organisations dont ils sont membres
CREATE POLICY "Users can view their organizations"
  ON organizations FOR SELECT
  USING (
    id IN (
      SELECT organization_id FROM organization_members
      WHERE user_id = auth.uid()
    )
  );

-- Les créateurs et admins peuvent modifier leurs organisations
CREATE POLICY "Admins can update their organizations"
  ON organizations FOR UPDATE
  USING (
    id IN (
      SELECT organization_id FROM organization_members
      WHERE user_id = auth.uid() AND role IN ('creator', 'admin')
    )
  );

-- Les utilisateurs authentifiés peuvent créer des organisations
CREATE POLICY "Authenticated users can create organizations"
  ON organizations FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

-- Les créateurs peuvent supprimer leurs organisations
CREATE POLICY "Creators can delete their organizations"
  ON organizations FOR DELETE
  USING (
    id IN (
      SELECT organization_id FROM organization_members
      WHERE user_id = auth.uid() AND role = 'creator'
    )
  );
```

---

### Politiques pour `organization_members`
```sql
-- Les membres peuvent voir les autres membres de leur organisation
CREATE POLICY "Members can view organization members"
  ON organization_members FOR SELECT
  USING (
    organization_id IN (
      SELECT organization_id FROM organization_members
      WHERE user_id = auth.uid()
    )
  );

-- Les admins peuvent ajouter des membres
CREATE POLICY "Admins can add members"
  ON organization_members FOR INSERT
  WITH CHECK (
    organization_id IN (
      SELECT organization_id FROM organization_members
      WHERE user_id = auth.uid() AND role IN ('creator', 'admin')
    )
  );

-- Les admins peuvent modifier les rôles
CREATE POLICY "Admins can update member roles"
  ON organization_members FOR UPDATE
  USING (
    organization_id IN (
      SELECT organization_id FROM organization_members
      WHERE user_id = auth.uid() AND role IN ('creator', 'admin')
    )
  );

-- Les admins peuvent supprimer des membres (sauf le créateur)
CREATE POLICY "Admins can delete members"
  ON organization_members FOR DELETE
  USING (
    organization_id IN (
      SELECT organization_id FROM organization_members
      WHERE user_id = auth.uid() AND role IN ('creator', 'admin')
    )
    AND role != 'creator'
  );
```

---

### Politiques pour `vehicles`, `drivers`, `clients`, etc.
```sql
-- Exemple pour vehicles (répéter pour drivers, clients, etc.)
CREATE POLICY "Members can view organization vehicles"
  ON vehicles FOR SELECT
  USING (
    organization_id IN (
      SELECT organization_id FROM organization_members
      WHERE user_id = auth.uid()
    )
    AND is_deleted = FALSE
  );

CREATE POLICY "Admins can manage vehicles"
  ON vehicles FOR ALL
  USING (
    organization_id IN (
      SELECT organization_id FROM organization_members
      WHERE user_id = auth.uid() AND role IN ('creator', 'admin')
    )
  );

CREATE POLICY "Members can insert vehicles"
  ON vehicles FOR INSERT
  WITH CHECK (
    organization_id IN (
      SELECT organization_id FROM organization_members
      WHERE user_id = auth.uid()
    )
  );
```

---

### Politiques pour `activity_history`
```sql
-- Seuls les admins et créateurs peuvent voir l'historique
CREATE POLICY "Admins can view activity history"
  ON activity_history FOR SELECT
  USING (
    organization_id IN (
      SELECT organization_id FROM organization_members
      WHERE user_id = auth.uid() AND role IN ('creator', 'admin')
    )
  );

-- Tous les membres peuvent ajouter à l'historique
CREATE POLICY "Members can add activity history"
  ON activity_history FOR INSERT
  WITH CHECK (
    organization_id IN (
      SELECT organization_id FROM organization_members
      WHERE user_id = auth.uid()
    )
  );

-- Seuls les créateurs peuvent supprimer l'historique
CREATE POLICY "Creators can delete activity history"
  ON activity_history FOR DELETE
  USING (
    organization_id IN (
      SELECT organization_id FROM organization_members
      WHERE user_id = auth.uid() AND role = 'creator'
    )
  );
```

---

## ⚙️ Fonctions et Triggers

### Fonction: Créer le créateur de l'organisation automatiquement
```sql
CREATE OR REPLACE FUNCTION create_organization_creator()
RETURNS TRIGGER AS $$
BEGIN
  -- Ajouter l'utilisateur créateur comme membre avec le rôle 'creator'
  INSERT INTO organization_members (organization_id, user_id, role)
  VALUES (NEW.id, NEW.created_by, 'creator');
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_organization_created
  AFTER INSERT ON organizations
  FOR EACH ROW
  EXECUTE FUNCTION create_organization_creator();
```

---

### Fonction: Logger automatiquement dans l'historique
```sql
CREATE OR REPLACE FUNCTION log_activity()
RETURNS TRIGGER AS $$
DECLARE
  v_action TEXT;
  v_target_type TEXT;
  v_target_name TEXT;
  v_user_name TEXT;
  v_org_id UUID;
BEGIN
  -- Déterminer l'action
  IF (TG_OP = 'INSERT') THEN
    v_action := 'add';
  ELSIF (TG_OP = 'UPDATE') THEN
    v_action := 'edit';
  ELSIF (TG_OP = 'DELETE') THEN
    v_action := 'delete';
  END IF;
  
  -- Déterminer le type de cible selon la table
  v_target_type := TG_TABLE_NAME;
  
  -- Récupérer le nom de l'utilisateur
  SELECT name INTO v_user_name FROM user_profiles WHERE id = auth.uid();
  
  -- Récupérer l'organization_id et le nom selon le contexte
  IF (TG_OP = 'DELETE') THEN
    v_org_id := OLD.organization_id;
    v_target_name := OLD.name;
  ELSE
    v_org_id := NEW.organization_id;
    v_target_name := NEW.name;
  END IF;
  
  -- Insérer dans l'historique
  INSERT INTO activity_history (
    organization_id,
    action,
    target_type,
    target_id,
    target_name,
    details,
    previous_data,
    new_data,
    performed_by,
    performed_by_name
  )
  VALUES (
    v_org_id,
    v_action,
    v_target_type,
    COALESCE(NEW.id, OLD.id),
    v_target_name,
    format('%s %s: %s', v_action, v_target_type, v_target_name),
    CASE WHEN TG_OP IN ('UPDATE', 'DELETE') THEN row_to_json(OLD) ELSE NULL END,
    CASE WHEN TG_OP IN ('INSERT', 'UPDATE') THEN row_to_json(NEW) ELSE NULL END,
    auth.uid(),
    v_user_name
  );
  
  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Appliquer le trigger sur les tables importantes
CREATE TRIGGER log_vehicle_activity
  AFTER INSERT OR UPDATE OR DELETE ON vehicles
  FOR EACH ROW EXECUTE FUNCTION log_activity();

CREATE TRIGGER log_driver_activity
  AFTER INSERT OR UPDATE OR DELETE ON drivers
  FOR EACH ROW EXECUTE FUNCTION log_activity();

CREATE TRIGGER log_client_activity
  AFTER INSERT OR UPDATE OR DELETE ON clients
  FOR EACH ROW EXECUTE FUNCTION log_activity();

CREATE TRIGGER log_invoice_activity
  AFTER INSERT OR UPDATE OR DELETE ON invoices
  FOR EACH ROW EXECUTE FUNCTION log_activity();
```

---

### Fonction: Mise à jour automatique de `updated_at`
```sql
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Appliquer sur toutes les tables avec updated_at
CREATE TRIGGER update_organizations_updated_at
  BEFORE UPDATE ON organizations
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_vehicles_updated_at
  BEFORE UPDATE ON vehicles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_drivers_updated_at
  BEFORE UPDATE ON drivers
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Répéter pour toutes les tables...
```

---

## 🔧 Intégration Frontend

### 1. Installation des dépendances
```bash
npm install @supabase/supabase-js
```

---

### 2. Configuration Supabase
Créer `/lib/supabase.ts` :

```typescript
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types
export type Organization = {
  id: string;
  name: string;
  type: 'fleet' | 'multi-management' | 'mechanic' | 'budget' | 'taxi-fleet' | 'entreprise';
  created_at: string;
  updated_at: string;
  created_by: string;
  is_deleted: boolean;
};

export type OrganizationMember = {
  id: string;
  organization_id: string;
  user_id: string;
  role: 'creator' | 'admin' | 'member';
  created_at: string;
};

export type Vehicle = {
  id: string;
  organization_id: string;
  name: string;
  brand: string;
  model: string;
  year?: number;
  license_plate?: string;
  status: 'available' | 'in-use' | 'maintenance' | 'out-of-service';
  mileage: number;
  // ... autres champs
};

// ... autres types
```

---

### 3. Hook d'authentification
Créer `/hooks/useAuth.ts` :

```typescript
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { User } from '@supabase/supabase-js';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Vérifier la session actuelle
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Écouter les changements d'authentification
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signIn = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return { data, error };
  };

  const signUp = async (email: string, password: string, name: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
        },
      },
    });
    return { data, error };
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    return { error };
  };

  return { user, loading, signIn, signUp, signOut };
}
```

---

### 4. Hook pour les organisations
Créer `/hooks/useOrganizations.ts` :

```typescript
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Organization } from '../lib/supabase';

export function useOrganizations(userId: string | undefined) {
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    fetchOrganizations();

    // S'abonner aux changements en temps réel
    const subscription = supabase
      .channel('organizations_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'organizations',
        },
        () => {
          fetchOrganizations();
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, [userId]);

  const fetchOrganizations = async () => {
    const { data, error } = await supabase
      .from('organizations')
      .select(`
        *,
        organization_members!inner(role)
      `)
      .eq('organization_members.user_id', userId)
      .eq('is_deleted', false);

    if (error) {
      console.error('Error fetching organizations:', error);
    } else {
      setOrganizations(data || []);
    }
    setLoading(false);
  };

  const createOrganization = async (name: string, type: Organization['type']) => {
    const { data, error } = await supabase
      .from('organizations')
      .insert({
        name,
        type,
        created_by: userId,
      })
      .select()
      .single();

    if (!error) {
      await fetchOrganizations();
    }

    return { data, error };
  };

  const updateOrganization = async (id: string, updates: Partial<Organization>) => {
    const { data, error } = await supabase
      .from('organizations')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (!error) {
      await fetchOrganizations();
    }

    return { data, error };
  };

  const deleteOrganization = async (id: string) => {
    const { data, error } = await supabase
      .from('organizations')
      .update({
        is_deleted: true,
        deleted_at: new Date().toISOString(),
        deleted_by: userId,
      })
      .eq('id', id);

    if (!error) {
      await fetchOrganizations();
    }

    return { data, error };
  };

  return {
    organizations,
    loading,
    createOrganization,
    updateOrganization,
    deleteOrganization,
    refresh: fetchOrganizations,
  };
}
```

---

### 5. Hook pour les véhicules
Créer `/hooks/useVehicles.ts` :

```typescript
import { useEffect, useState } from 'react';
import { supabase, Vehicle } from '../lib/supabase';

export function useVehicles(organizationId: string | undefined) {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!organizationId) {
      setLoading(false);
      return;
    }

    fetchVehicles();

    // Temps réel
    const subscription = supabase
      .channel(`vehicles_${organizationId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'vehicles',
          filter: `organization_id=eq.${organizationId}`,
        },
        () => {
          fetchVehicles();
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, [organizationId]);

  const fetchVehicles = async () => {
    const { data, error } = await supabase
      .from('vehicles')
      .select('*')
      .eq('organization_id', organizationId)
      .eq('is_deleted', false)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching vehicles:', error);
    } else {
      setVehicles(data || []);
    }
    setLoading(false);
  };

  const createVehicle = async (vehicle: Partial<Vehicle>) => {
    const { data, error } = await supabase
      .from('vehicles')
      .insert({
        ...vehicle,
        organization_id: organizationId,
      })
      .select()
      .single();

    if (!error) {
      await fetchVehicles();
    }

    return { data, error };
  };

  const updateVehicle = async (id: string, updates: Partial<Vehicle>) => {
    const { data, error } = await supabase
      .from('vehicles')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (!error) {
      await fetchVehicles();
    }

    return { data, error };
  };

  const deleteVehicle = async (id: string, userId: string) => {
    const { data, error } = await supabase
      .from('vehicles')
      .update({
        is_deleted: true,
        deleted_at: new Date().toISOString(),
        deleted_by: userId,
      })
      .eq('id', id);

    if (!error) {
      await fetchVehicles();
    }

    return { data, error };
  };

  return {
    vehicles,
    loading,
    createVehicle,
    updateVehicle,
    deleteVehicle,
    refresh: fetchVehicles,
  };
}
```

---

### 6. Configuration du Storage (pour les documents)
```sql
-- Créer un bucket pour les documents
INSERT INTO storage.buckets (id, name, public)
VALUES ('documents', 'documents', false);

-- Politique pour uploader des documents
CREATE POLICY "Users can upload documents to their organization"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'documents' AND
    auth.uid() IN (
      SELECT user_id FROM organization_members
      WHERE organization_id::text = (storage.foldername(name))[1]
    )
  );

-- Politique pour télécharger des documents
CREATE POLICY "Users can download their organization documents"
  ON storage.objects FOR SELECT
  USING (
    bucket_id = 'documents' AND
    auth.uid() IN (
      SELECT user_id FROM organization_members
      WHERE organization_id::text = (storage.foldername(name))[1]
    )
  );

-- Politique pour supprimer des documents
CREATE POLICY "Admins can delete documents"
  ON storage.objects FOR DELETE
  USING (
    bucket_id = 'documents' AND
    auth.uid() IN (
      SELECT user_id FROM organization_members
      WHERE organization_id::text = (storage.foldername(name))[1]
      AND role IN ('creator', 'admin')
    )
  );
```

---

## 🔐 Variables d'environnement

Créer un fichier `.env` à la racine du projet :

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

---

## 📝 Étapes d'intégration

### Phase 1: Configuration Supabase
1. ✅ Créer un projet Supabase
2. ✅ Exécuter les scripts SQL de création de tables
3. ✅ Configurer les politiques RLS
4. ✅ Créer les fonctions et triggers
5. ✅ Configurer le Storage pour les documents

### Phase 2: Migration Frontend
1. ✅ Installer `@supabase/supabase-js`
2. ✅ Créer `/lib/supabase.ts` avec les types
3. ✅ Créer les hooks personnalisés (useAuth, useOrganizations, etc.)
4. ✅ Remplacer les données mock par les appels Supabase
5. ✅ Implémenter l'authentification réelle
6. ✅ Tester toutes les fonctionnalités

### Phase 3: Fonctionnalités avancées
1. ✅ Implémenter les subscriptions temps réel
2. ✅ Ajouter l'upload de documents vers Storage
3. ✅ Intégrer le système d'historique avec Supabase
4. ✅ Optimiser les requêtes et performances
5. ✅ Ajouter la gestion d'erreurs complète

---

## 🎯 Points d'attention

### Sécurité
- ✅ RLS activé sur toutes les tables
- ✅ Politiques strictes par rôle (creator, admin, member)
- ✅ Authentification requise pour toutes les opérations
- ✅ Soft delete (is_deleted) au lieu de DELETE physique

### Performance
- ✅ Index sur toutes les foreign keys
- ✅ Index sur les champs de recherche fréquents
- ✅ Subscriptions temps réel ciblées par organization_id
- ✅ Pagination pour les grandes listes

### Intégrité des données
- ✅ Foreign keys avec ON DELETE CASCADE ou SET NULL
- ✅ Contraintes CHECK pour les énumérations
- ✅ Triggers pour maintenir la cohérence (totaux factures, etc.)
- ✅ Validation au niveau base de données

---

## 📚 Ressources

- [Documentation Supabase](https://supabase.com/docs)
- [Supabase Auth](https://supabase.com/docs/guides/auth)
- [Supabase Realtime](https://supabase.com/docs/guides/realtime)
- [Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)
- [Supabase Storage](https://supabase.com/docs/guides/storage)

---

## 🚀 Commandes utiles

```bash
# Installer les dépendances
npm install @supabase/supabase-js

# Démarrer le projet
npm run dev

# Build pour production
npm run build
```

---

## 💡 Notes pour trae.ai

**Priorités d'intégration:**
1. Commencer par les tables de base (organizations, users, vehicles)
2. Implémenter l'authentification
3. Migrer progressivement les fonctionnalités
4. Tester chaque module avant de passer au suivant
5. Activer le temps réel en dernier

**Données de test:**
- Créer au moins 2 organisations de types différents
- Ajouter 5-10 véhicules par organisation
- Créer des utilisateurs avec différents rôles
- Générer des factures et historique de test

**Performance:**
- Utiliser `select('*')` avec parcimonie
- Préférer `.select('id, name, status')` pour lister
- Implémenter la pagination dès 100+ enregistrements
- Utiliser les index pour les recherches

Bonne intégration ! 🎉
