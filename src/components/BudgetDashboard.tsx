import { useState } from "react";
import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Card3D } from "./Card3D";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { CompanyAccessPanel } from "./CompanyAccessPanel";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  Calendar,
  PieChart,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Edit2,
  Check,
  X,
  Plus,
  Trash2,
} from "lucide-react";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { toast } from "sonner@2.0.3";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "./ui/dialog";

export function BudgetDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState<"monthly" | "quarterly" | "annual">("monthly");
  const [monthlyBudget, setMonthlyBudget] = useState("5000");
  const [quarterlyBudget, setQuarterlyBudget] = useState("15000");
  const [annualBudget, setAnnualBudget] = useState("60000");
  const [isEditingMonthly, setIsEditingMonthly] = useState(false);
  const [isEditingQuarterly, setIsEditingQuarterly] = useState(false);
  const [isEditingAnnual, setIsEditingAnnual] = useState(false);
  const [tempBudget, setTempBudget] = useState("");

  const monthlyExpenses = 3245;
  const quarterlyExpenses = 10520;
  const annualExpenses = 42800;

  const monthlyRemaining = parseFloat(monthlyBudget) - monthlyExpenses;
  const quarterlyRemaining = parseFloat(quarterlyBudget) - quarterlyExpenses;
  const annualRemaining = parseFloat(annualBudget) - annualExpenses;

  const monthlyPercentage = (monthlyExpenses / parseFloat(monthlyBudget)) * 100;
  const quarterlyPercentage = (quarterlyExpenses / parseFloat(quarterlyBudget)) * 100;
  const annualPercentage = (annualExpenses / parseFloat(annualBudget)) * 100;

  const handleEditBudget = (type: "monthly" | "quarterly" | "annual") => {
    if (type === "monthly") {
      setTempBudget(monthlyBudget);
      setIsEditingMonthly(true);
    } else if (type === "quarterly") {
      setTempBudget(quarterlyBudget);
      setIsEditingQuarterly(true);
    } else {
      setTempBudget(annualBudget);
      setIsEditingAnnual(true);
    }
  };

  const handleSaveBudget = (type: "monthly" | "quarterly" | "annual") => {
    if (tempBudget && !isNaN(parseFloat(tempBudget.replace(",", ".")))) {
      const value = tempBudget.replace(",", ".");
      if (type === "monthly") {
        setMonthlyBudget(value);
        setIsEditingMonthly(false);
      } else if (type === "quarterly") {
        setQuarterlyBudget(value);
        setIsEditingQuarterly(false);
      } else {
        setAnnualBudget(value);
        setIsEditingAnnual(false);
      }
      toast.success("Budget mis à jour !");
    } else {
      toast.error("Veuillez entrer un montant valide");
    }
  };

  const handleCancelEdit = () => {
    setIsEditingMonthly(false);
    setIsEditingQuarterly(false);
    setIsEditingAnnual(false);
    setTempBudget("");
  };

  const [expenseCategories, setExpenseCategories] = useState([
    { id: "1", name: "Salaires", amount: 1800, color: "from-blue-500 to-blue-600", percentage: 55, period: "monthly" as "monthly" | "quarterly" | "annual", type: "expense" as "expense" | "income" },
    { id: "2", name: "Loyer & Charges", amount: 650, color: "from-purple-500 to-purple-600", percentage: 20, period: "monthly" as "monthly" | "quarterly" | "annual", type: "expense" as "expense" | "income" },
    { id: "3", name: "Marketing", amount: 400, color: "from-green-500 to-green-600", percentage: 12, period: "monthly" as "monthly" | "quarterly" | "annual", type: "expense" as "expense" | "income" },
    { id: "4", name: "Équipement", amount: 245, color: "from-orange-500 to-orange-600", percentage: 8, period: "monthly" as "monthly" | "quarterly" | "annual", type: "expense" as "expense" | "income" },
    { id: "5", name: "Divers", amount: 150, color: "from-pink-500 to-pink-600", percentage: 5, period: "monthly" as "monthly" | "quarterly" | "annual", type: "expense" as "expense" | "income" },
  ]);

  const [showExpenseDialog, setShowExpenseDialog] = useState(false);
  const [editingExpense, setEditingExpense] = useState<any>(null);
  const [expenseForm, setExpenseForm] = useState({
    name: "",
    amount: "",
    period: "monthly" as "monthly" | "quarterly" | "annual",
    type: "expense" as "expense" | "income",
  });

  const availableColors = [
    "from-blue-500 to-blue-600",
    "from-purple-500 to-purple-600",
    "from-green-500 to-green-600",
    "from-orange-500 to-orange-600",
    "from-pink-500 to-pink-600",
    "from-red-500 to-red-600",
    "from-yellow-500 to-yellow-600",
    "from-indigo-500 to-indigo-600",
    "from-teal-500 to-teal-600",
    "from-cyan-500 to-cyan-600",
  ];

  const handleAddExpense = () => {
    setEditingExpense(null);
    setExpenseForm({ name: "", amount: "", period: "monthly", type: "expense" });
    setShowExpenseDialog(true);
  };

  const handleEditExpense = (expense: any) => {
    setEditingExpense(expense);
    setExpenseForm({ name: expense.name, amount: expense.amount.toString(), period: expense.period, type: expense.type });
    setShowExpenseDialog(true);
  };

  const handleSaveExpense = () => {
    if (!expenseForm.name || !expenseForm.amount) {
      toast.error("Veuillez remplir tous les champs");
      return;
    }

    const amount = parseFloat(expenseForm.amount);
    if (isNaN(amount) || amount <= 0) {
      toast.error("Veuillez entrer un montant valide");
      return;
    }

    if (editingExpense) {
      // Modification
      setExpenseCategories(
        expenseCategories.map((cat) =>
          cat.id === editingExpense.id
            ? { ...cat, name: expenseForm.name, amount, period: expenseForm.period, type: expenseForm.type }
            : cat
        )
      );
      toast.success("Catégorie modifiée avec succès");
    } else {
      // Ajout
      const newExpense = {
        id: Date.now().toString(),
        name: expenseForm.name,
        amount,
        color: availableColors[expenseCategories.length % availableColors.length],
        percentage: 0,
        period: expenseForm.period,
        type: expenseForm.type,
      };
      setExpenseCategories([...expenseCategories, newExpense]);
      toast.success("Catégorie ajoutée avec succès");
    }

    setShowExpenseDialog(false);
    setExpenseForm({ name: "", amount: "", period: "monthly", type: "expense" });
  };

  const handleDeleteExpense = (id: string) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer cette catégorie ?")) {
      setExpenseCategories(expenseCategories.filter((cat) => cat.id !== id));
      toast.success("Catégorie supprimée");
    }
  };

  // Recalculer les pourcentages
  const totalExpenses = expenseCategories.reduce((sum, cat) => sum + cat.amount, 0);
  const categoriesWithPercentage = expenseCategories.map((cat) => ({
    ...cat,
    percentage: totalExpenses > 0 ? Math.round((cat.amount / totalExpenses) * 100) : 0,
  }));

  const [recentTransactions, setRecentTransactions] = useState([
    { id: "1", label: "Salaire équipe", amount: -1800, date: "01 Jan 2026", type: "expense" as "expense" | "income" },
    { id: "2", label: "Client ABC - Prestation", amount: 2400, date: "29 Déc 2025", type: "income" as "expense" | "income" },
    { id: "3", label: "Loyer bureaux", amount: -650, date: "28 Déc 2025", type: "expense" as "expense" | "income" },
    { id: "4", label: "Publicité Facebook", amount: -200, date: "27 Déc 2025", type: "expense" as "expense" | "income" },
    { id: "5", label: "Client XYZ - Formation", amount: 1500, date: "25 Déc 2025", type: "income" as "expense" | "income" },
  ]);

  const [showTransactionDialog, setShowTransactionDialog] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<any>(null);
  const [transactionForm, setTransactionForm] = useState({
    label: "",
    amount: "",
    date: "",
    type: "expense" as "expense" | "income",
  });

  const handleAddTransaction = () => {
    setEditingTransaction(null);
    const today = new Date().toISOString().split('T')[0];
    setTransactionForm({ label: "", amount: "", date: today, type: "expense" });
    setShowTransactionDialog(true);
  };

  const handleEditTransaction = (transaction: any) => {
    setEditingTransaction(transaction);
    // Convertir la date au format YYYY-MM-DD pour l'input date
    const dateParts = transaction.date.split(' ');
    const months = ["Jan", "Fév", "Mar", "Avr", "Mai", "Jun", "Jul", "Aoû", "Sep", "Oct", "Nov", "Déc"];
    const monthIndex = months.indexOf(dateParts[1]) !== -1 ? months.indexOf(dateParts[1]) : 0;
    const dateStr = `2026-${String(monthIndex + 1).padStart(2, '0')}-${dateParts[0].padStart(2, '0')}`;
    
    setTransactionForm({ 
      label: transaction.label, 
      amount: Math.abs(transaction.amount).toString(), 
      date: dateStr,
      type: transaction.type 
    });
    setShowTransactionDialog(true);
  };

  const handleSaveTransaction = () => {
    if (!transactionForm.label || !transactionForm.amount || !transactionForm.date) {
      toast.error("Veuillez remplir tous les champs");
      return;
    }

    const amount = parseFloat(transactionForm.amount);
    if (isNaN(amount) || amount <= 0) {
      toast.error("Veuillez entrer un montant valide");
      return;
    }

    // Formater la date
    const date = new Date(transactionForm.date);
    const months = ["Jan", "Fév", "Mar", "Avr", "Mai", "Jun", "Jul", "Aoû", "Sep", "Oct", "Nov", "Déc"];
    const formattedDate = `${String(date.getDate()).padStart(2, '0')} ${months[date.getMonth()]} ${date.getFullYear()}`;

    // Le montant est négatif pour les dépenses
    const finalAmount = transactionForm.type === "expense" ? -amount : amount;

    if (editingTransaction) {
      // Modification
      setRecentTransactions(
        recentTransactions.map((trans) =>
          trans.id === editingTransaction.id
            ? { ...trans, label: transactionForm.label, amount: finalAmount, date: formattedDate, type: transactionForm.type }
            : trans
        )
      );
      toast.success("Transaction modifiée avec succès");
    } else {
      // Ajout
      const newTransaction = {
        id: Date.now().toString(),
        label: transactionForm.label,
        amount: finalAmount,
        date: formattedDate,
        type: transactionForm.type,
      };
      setRecentTransactions([newTransaction, ...recentTransactions]);
      toast.success("Transaction ajoutée avec succès");
    }

    setShowTransactionDialog(false);
    setTransactionForm({ label: "", amount: "", date: "", type: "expense" });
  };

  const handleDeleteTransaction = (id: string) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer cette transaction ?")) {
      setRecentTransactions(recentTransactions.filter((trans) => trans.id !== id));
      toast.success("Transaction supprimée");
    }
  };

  return (
    <div className="space-y-6">
      {/* Company Access Panel - Admin Only */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0 }}
      >
        <CompanyAccessPanel userRole="admin" />
      </motion.div>

      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-3xl tracking-tight">Tableau de bord Budgétaire</h2>
          <p className="text-muted-foreground">Suivez vos finances en temps réel</p>
        </div>

        <Select value={selectedPeriod} onValueChange={(value: any) => setSelectedPeriod(value)}>
          <SelectTrigger className="w-48 shadow-3d-strong">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="monthly">Vue mensuelle</SelectItem>
            <SelectItem value="quarterly">Vue trimestrielle</SelectItem>
            <SelectItem value="annual">Vue annuelle</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Budget Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Monthly Budget */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card3D>
            <Card className={`p-6 shadow-3d-strong border-2 glass-morphism ${
              selectedPeriod === "monthly" ? "glow-effect-strong border-primary" : ""
            }`}>
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-3d-strong">
                  <Calendar className="h-5 w-5 text-white" />
                </div>
                <Badge className="bg-blue-500/10 text-blue-600 border-blue-500/20">
                  Mensuel
                </Badge>
              </div>

              <p className="text-sm text-muted-foreground mb-2">Budget du mois</p>
              
              {isEditingMonthly ? (
                <div className="flex items-center gap-2 mb-4">
                  <Input
                    type="text"
                    value={tempBudget}
                    onChange={(e) => setTempBudget(e.target.value)}
                    className="w-24 h-8 text-sm"
                    placeholder="5000"
                  />
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-8 w-8 p-0"
                    onClick={() => handleSaveBudget("monthly")}
                  >
                    <Check className="h-4 w-4 text-green-600" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-8 w-8 p-0"
                    onClick={handleCancelEdit}
                  >
                    <X className="h-4 w-4 text-red-600" />
                  </Button>
                </div>
              ) : (
                <div className="flex items-center gap-2 mb-4">
                  <p className="text-2xl tracking-tight">{monthlyBudget} €</p>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-8 w-8 p-0"
                    onClick={() => handleEditBudget("monthly")}
                  >
                    <Edit2 className="h-3 w-3" />
                  </Button>
                </div>
              )}

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Dépensé</span>
                  <span className="font-medium">{monthlyExpenses} €</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Restant</span>
                  <span className={`font-medium ${monthlyRemaining >= 0 ? "text-green-600" : "text-red-600"}`}>
                    {monthlyRemaining} €
                  </span>
                </div>
                <div className="h-2 bg-accent rounded-full overflow-hidden mt-3">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(monthlyPercentage, 100)}%` }}
                    transition={{ duration: 0.5 }}
                    className={`h-full ${
                      monthlyPercentage > 90
                        ? "bg-gradient-to-r from-red-500 to-red-600"
                        : monthlyPercentage > 70
                        ? "bg-gradient-to-r from-orange-500 to-orange-600"
                        : "bg-gradient-to-r from-green-500 to-green-600"
                    }`}
                  />
                </div>
                <p className="text-xs text-muted-foreground text-right">
                  {monthlyPercentage.toFixed(1)}% utilisé
                </p>
              </div>
            </Card>
          </Card3D>
        </motion.div>

        {/* Quarterly Budget */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card3D>
            <Card className={`p-6 shadow-3d-strong border-2 glass-morphism ${
              selectedPeriod === "quarterly" ? "glow-effect-strong border-primary" : ""
            }`}>
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 shadow-3d-strong">
                  <PieChart className="h-5 w-5 text-white" />
                </div>
                <Badge className="bg-purple-500/10 text-purple-600 border-purple-500/20">
                  Trimestriel
                </Badge>
              </div>

              <p className="text-sm text-muted-foreground mb-2">Budget du trimestre</p>
              
              {isEditingQuarterly ? (
                <div className="flex items-center gap-2 mb-4">
                  <Input
                    type="text"
                    value={tempBudget}
                    onChange={(e) => setTempBudget(e.target.value)}
                    className="w-24 h-8 text-sm"
                    placeholder="15000"
                  />
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-8 w-8 p-0"
                    onClick={() => handleSaveBudget("quarterly")}
                  >
                    <Check className="h-4 w-4 text-green-600" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-8 w-8 p-0"
                    onClick={handleCancelEdit}
                  >
                    <X className="h-4 w-4 text-red-600" />
                  </Button>
                </div>
              ) : (
                <div className="flex items-center gap-2 mb-4">
                  <p className="text-2xl tracking-tight">{quarterlyBudget} €</p>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-8 w-8 p-0"
                    onClick={() => handleEditBudget("quarterly")}
                  >
                    <Edit2 className="h-3 w-3" />
                  </Button>
                </div>
              )}

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Dépensé</span>
                  <span className="font-medium">{quarterlyExpenses} €</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Restant</span>
                  <span className={`font-medium ${quarterlyRemaining >= 0 ? "text-green-600" : "text-red-600"}`}>
                    {quarterlyRemaining} €
                  </span>
                </div>
                <div className="h-2 bg-accent rounded-full overflow-hidden mt-3">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(quarterlyPercentage, 100)}%` }}
                    transition={{ duration: 0.5 }}
                    className={`h-full ${
                      quarterlyPercentage > 90
                        ? "bg-gradient-to-r from-red-500 to-red-600"
                        : quarterlyPercentage > 70
                        ? "bg-gradient-to-r from-orange-500 to-orange-600"
                        : "bg-gradient-to-r from-green-500 to-green-600"
                    }`}
                  />
                </div>
                <p className="text-xs text-muted-foreground text-right">
                  {quarterlyPercentage.toFixed(1)}% utilisé
                </p>
              </div>
            </Card>
          </Card3D>
        </motion.div>

        {/* Annual Budget */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card3D>
            <Card className={`p-6 shadow-3d-strong border-2 glass-morphism ${
              selectedPeriod === "annual" ? "glow-effect-strong border-primary" : ""
            }`}>
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-green-500 to-green-600 shadow-3d-strong">
                  <TrendingUp className="h-5 w-5 text-white" />
                </div>
                <Badge className="bg-green-500/10 text-green-600 border-green-500/20">
                  Annuel
                </Badge>
              </div>

              <p className="text-sm text-muted-foreground mb-2">Budget de l'année</p>
              
              {isEditingAnnual ? (
                <div className="flex items-center gap-2 mb-4">
                  <Input
                    type="text"
                    value={tempBudget}
                    onChange={(e) => setTempBudget(e.target.value)}
                    className="w-24 h-8 text-sm"
                    placeholder="60000"
                  />
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-8 w-8 p-0"
                    onClick={() => handleSaveBudget("annual")}
                  >
                    <Check className="h-4 w-4 text-green-600" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-8 w-8 p-0"
                    onClick={handleCancelEdit}
                  >
                    <X className="h-4 w-4 text-red-600" />
                  </Button>
                </div>
              ) : (
                <div className="flex items-center gap-2 mb-4">
                  <p className="text-2xl tracking-tight">{annualBudget} €</p>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-8 w-8 p-0"
                    onClick={() => handleEditBudget("annual")}
                  >
                    <Edit2 className="h-3 w-3" />
                  </Button>
                </div>
              )}

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Dépensé</span>
                  <span className="font-medium">{annualExpenses} €</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Restant</span>
                  <span className={`font-medium ${annualRemaining >= 0 ? "text-green-600" : "text-red-600"}`}>
                    {annualRemaining} €
                  </span>
                </div>
                <div className="h-2 bg-accent rounded-full overflow-hidden mt-3">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(annualPercentage, 100)}%` }}
                    transition={{ duration: 0.5 }}
                    className={`h-full ${
                      annualPercentage > 90
                        ? "bg-gradient-to-r from-red-500 to-red-600"
                        : annualPercentage > 70
                        ? "bg-gradient-to-r from-orange-500 to-orange-600"
                        : "bg-gradient-to-r from-green-500 to-green-600"
                    }`}
                  />
                </div>
                <p className="text-xs text-muted-foreground text-right">
                  {annualPercentage.toFixed(1)}% utilisé
                </p>
              </div>
            </Card>
          </Card3D>
        </motion.div>
      </div>

      {/* Expense Categories & Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Expense Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card3D>
            <Card className="p-6 shadow-3d-strong border-2 glass-morphism">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-3d-strong">
                  <PieChart className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="text-xl">Catégories de dépenses</h3>
                  <p className="text-sm text-muted-foreground">Répartition mensuelle</p>
                </div>
              </div>

              <div className="space-y-4">
                {categoriesWithPercentage.map((category, index) => (
                  <motion.div
                    key={category.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.05 }}
                    className="p-3 rounded-lg border bg-card/50"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">{category.name}</span>
                        <Badge variant="outline" className="text-xs">
                          {category.period === "monthly" ? "Mensuel" : category.period === "quarterly" ? "Trimestriel" : "Annuel"}
                        </Badge>
                        {category.type === "income" ? (
                          <Badge className="text-xs bg-green-500/10 text-green-600 border-green-500/20">
                            <ArrowUpRight className="h-3 w-3 mr-1" />
                            Revenu
                          </Badge>
                        ) : (
                          <Badge className="text-xs bg-red-500/10 text-red-600 border-red-500/20">
                            <ArrowDownRight className="h-3 w-3 mr-1" />
                            Dépense
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`text-sm font-medium ${category.type === "income" ? "text-green-600" : "text-red-600"}`}>
                          {category.type === "income" ? "+" : "-"}{category.amount} €
                        </span>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-6 w-6 p-0"
                          onClick={() => handleEditExpense(category)}
                        >
                          <Edit2 className="h-3 w-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-6 w-6 p-0"
                          onClick={() => handleDeleteExpense(category.id)}
                        >
                          <Trash2 className="h-3 w-3 text-red-600" />
                        </Button>
                      </div>
                    </div>
                    <div className="h-2 bg-accent rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${category.percentage}%` }}
                        transition={{ delay: 0.6 + index * 0.05, duration: 0.5 }}
                        className={`h-full bg-gradient-to-r ${category.color}`}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{category.percentage}% du total</p>
                  </motion.div>
                ))}
              </div>

              <div className="mt-6">
                <Button
                  onClick={handleAddExpense}
                  className="w-full shadow-3d-strong"
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Ajouter une catégorie
                </Button>
              </div>
            </Card>
          </Card3D>
        </motion.div>

        {/* Recent Transactions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card3D>
            <Card className="p-6 shadow-3d-strong border-2 glass-morphism">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-3d-strong">
                  <DollarSign className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="text-xl">Transactions récentes</h3>
                  <p className="text-sm text-muted-foreground">Dernières opérations</p>
                </div>
              </div>

              <div className="space-y-3">
                {recentTransactions.map((transaction, index) => (
                  <motion.div
                    key={transaction.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.05 }}
                    className="flex items-center justify-between p-3 rounded-lg border bg-card/50"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-2 rounded-lg ${
                          transaction.type === "income"
                            ? "bg-green-500/10"
                            : "bg-red-500/10"
                        }`}
                      >
                        {transaction.type === "income" ? (
                          <ArrowUpRight className="h-4 w-4 text-green-600" />
                        ) : (
                          <ArrowDownRight className="h-4 w-4 text-red-600" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{transaction.label}</p>
                        <p className="text-xs text-muted-foreground">{transaction.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-medium ${
                          transaction.type === "income" ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {transaction.amount > 0 ? "+" : ""}
                        {transaction.amount} €
                      </span>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-6 w-6 p-0"
                        onClick={() => handleEditTransaction(transaction)}
                      >
                        <Edit2 className="h-3 w-3" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-6 w-6 p-0"
                        onClick={() => handleDeleteTransaction(transaction.id)}
                      >
                        <Trash2 className="h-3 w-3 text-red-600" />
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-6">
                <Button
                  onClick={handleAddTransaction}
                  className="w-full shadow-3d-strong"
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Ajouter une transaction
                </Button>
              </div>
            </Card>
          </Card3D>
        </motion.div>
      </div>

      {/* Expense Dialog */}
      <Dialog open={showExpenseDialog} onOpenChange={setShowExpenseDialog}>
        <DialogContent className="shadow-3d-strong border-2 glass-morphism">
          <DialogHeader>
            <DialogTitle>
              {editingExpense ? "Modifier" : "Ajouter"} une catégorie de dépenses
            </DialogTitle>
            <DialogDescription>
              {editingExpense ? "Modifiez les détails de la catégorie de dépenses." : "Ajoutez une nouvelle catégorie de dépenses."}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="expenseName">Nom de la catégorie</Label>
              <Input
                type="text"
                id="expenseName"
                value={expenseForm.name}
                onChange={(e) => setExpenseForm({ ...expenseForm, name: e.target.value })}
                placeholder="Ex: Restaurant, Abonnement, Essence..."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="expenseAmount">Montant (€)</Label>
              <Input
                type="number"
                id="expenseAmount"
                value={expenseForm.amount}
                onChange={(e) => setExpenseForm({ ...expenseForm, amount: e.target.value })}
                placeholder="Ex: 250"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="expensePeriod">Période</Label>
              <Select value={expenseForm.period} onValueChange={(value: any) => setExpenseForm({ ...expenseForm, period: value })}>
                <SelectTrigger id="expensePeriod">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="monthly">Mensuel</SelectItem>
                  <SelectItem value="quarterly">Trimestriel</SelectItem>
                  <SelectItem value="annual">Annuel</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="expenseType">Type</Label>
              <Select value={expenseForm.type} onValueChange={(value: any) => setExpenseForm({ ...expenseForm, type: value })}>
                <SelectTrigger id="expenseType">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="expense">
                    <div className="flex items-center gap-2">
                      <ArrowDownRight className="h-4 w-4 text-red-600" />
                      <span>Dépense (en moins)</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="income">
                    <div className="flex items-center gap-2">
                      <ArrowUpRight className="h-4 w-4 text-green-600" />
                      <span>Revenu (en plus)</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => setShowExpenseDialog(false)}
            >
              Annuler
            </Button>
            <Button
              onClick={handleSaveExpense}
              className="shadow-3d-strong"
            >
              {editingExpense ? "Modifier" : "Ajouter"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Transaction Dialog */}
      <Dialog open={showTransactionDialog} onOpenChange={setShowTransactionDialog}>
        <DialogContent className="shadow-3d-strong border-2 glass-morphism">
          <DialogHeader>
            <DialogTitle>
              {editingTransaction ? "Modifier" : "Ajouter"} une transaction
            </DialogTitle>
            <DialogDescription>
              {editingTransaction ? "Modifiez les détails de la transaction." : "Ajoutez une nouvelle transaction."}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="transactionLabel">Label</Label>
              <Input
                type="text"
                id="transactionLabel"
                value={transactionForm.label}
                onChange={(e) => setTransactionForm({ ...transactionForm, label: e.target.value })}
                placeholder="Ex: Salaire équipe, Client ABC - Prestation..."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="transactionAmount">Montant (€)</Label>
              <Input
                type="number"
                id="transactionAmount"
                value={transactionForm.amount}
                onChange={(e) => setTransactionForm({ ...transactionForm, amount: e.target.value })}
                placeholder="Ex: 250"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="transactionDate">Date</Label>
              <Input
                type="date"
                id="transactionDate"
                value={transactionForm.date}
                onChange={(e) => setTransactionForm({ ...transactionForm, date: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="transactionType">Type</Label>
              <Select value={transactionForm.type} onValueChange={(value: any) => setTransactionForm({ ...transactionForm, type: value })}>
                <SelectTrigger id="transactionType">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="expense">
                    <div className="flex items-center gap-2">
                      <ArrowDownRight className="h-4 w-4 text-red-600" />
                      <span>Dépense (en moins)</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="income">
                    <div className="flex items-center gap-2">
                      <ArrowUpRight className="h-4 w-4 text-green-600" />
                      <span>Revenu (en plus)</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => setShowTransactionDialog(false)}
            >
              Annuler
            </Button>
            <Button
              onClick={handleSaveTransaction}
              className="shadow-3d-strong"
            >
              {editingTransaction ? "Modifier" : "Ajouter"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}