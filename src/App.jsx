import { useState } from "react";
import { Plus } from "lucide-react";
import { useExpenses } from "./hooks/useExpenses";
import { DashboardCards } from "./components/DashboardCards";
import { ChartsGrid } from "./components/ChartsGrid";
import { ExpenseList } from "./components/ExpenseList";
import { Dialog } from "./components/ui/Dialog";
import { ExpenseForm } from "./components/ExpenseForm";
import { Button } from "./components/ui/Input";

function App() {
  const {
    expenses,
    categories,
    addExpense,
    updateExpense,
    deleteExpense,
    stats,
  } = useExpenses();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);

  const handleAddClick = () => {
    setEditingExpense(null);
    setIsDialogOpen(true);
  };

  const handleEditClick = (expense) => {
    setEditingExpense(expense);
    setIsDialogOpen(true);
  };

  const handleSubmit = (formData) => {
    if (editingExpense) {
      updateExpense(editingExpense.id, formData);
    } else {
      addExpense(formData);
    }
    setIsDialogOpen(false);
  };

  return (
    <div style={{ minHeight: '100vh', paddingBottom: '5rem' }}>
      {/* Header */}
      <header className="app-header">
        <div className="container flex-between" style={{ height: '100%' }}>
          <div className="logo-container">
            <div className="logo-icon">
              <svg 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="3" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                style={{ width: '1.5rem', height: '1.5rem' }}
              >
                <line x1="12" y1="1" x2="12" y2="23"></line>
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
              </svg>
            </div>
            <h1 className="logo-text">SpendWise</h1>
          </div>
          <Button onClick={handleAddClick} style={{ padding: '0.75rem 1.5rem' }}>
            <Plus size={20} />
            <span style={{ marginLeft: '0.5rem' }}>Add Expense</span>
          </Button>
        </div>
      </header>

      <main className="container animate-fade-in" style={{ marginTop: '2.5rem' }}>
        {/* Overview Stats */}
        <DashboardCards stats={stats} />

        {/* Data Visualization */}
        <ChartsGrid stats={stats} />

        {/* Expense History */}
        <ExpenseList
          expenses={expenses}
          onDelete={deleteExpense}
          onEdit={handleEditClick}
          categories={categories}
        />
      </main>

      {/* Add/Edit Modal */}
      <Dialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        title={editingExpense ? "Edit Expense" : "New Expense"}
      >
        <ExpenseForm
          onSubmit={handleSubmit}
          categories={categories}
          initialData={editingExpense}
        />
      </Dialog>
    </div>
  );
}

export default App;
