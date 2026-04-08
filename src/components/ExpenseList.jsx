import { Trash2, Edit2, Search } from "lucide-react";
import { useState } from "react";
import { Button, Input } from "./ui/Input";
import { Card, CardTitle } from "./ui/Card";

export const ExpenseList = ({ expenses, onDelete, onEdit, categories }) => {
  const [search, setSearch] = useState("");

  const filteredExpenses = expenses.filter((exp) =>
    exp.title.toLowerCase().includes(search.toLowerCase()) ||
    exp.category.toLowerCase().includes(search.toLowerCase())
  ).sort((a, b) => new Date(b.date) - new Date(a.date));

  const getCategoryColor = (catName) => {
    return categories.find(c => c.name === catName)?.color || "#64748b";
  };

  return (
    <Card style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', minHeight: '500px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', marginBottom: '1.5rem' }}>
        <CardTitle style={{ marginBottom: 0 }}>Recent Expenses</CardTitle>
        <div style={{ position: 'relative', width: '100%', maxWidth: '300px' }}>
          <Search 
            style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} 
            size={18} 
          />
          <Input
            placeholder="Search expenses..."
            style={{ paddingLeft: '2.5rem' }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="expense-table-container">
        <table className="expense-table">
          <thead>
            <tr>
              <th>EXPENSE</th>
              <th>CATEGORY</th>
              <th>DATE</th>
              <th style={{ textAlign: 'right' }}>AMOUNT</th>
              <th style={{ textAlign: 'right' }}>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {filteredExpenses.map((expense) => (
              <tr key={expense.id}>
                <td style={{ fontWeight: 600, color: 'var(--text-main)' }}>{expense.title}</td>
                <td>
                  <span 
                    className="category-tag"
                    style={{ 
                      backgroundColor: `${getCategoryColor(expense.category)}15`, 
                      color: getCategoryColor(expense.category) 
                    }}
                  >
                    {expense.category}
                  </span>
                </td>
                <td style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                  {new Date(expense.date).toLocaleDateString()}
                </td>
                <td style={{ textAlign: 'right', fontWeight: 700, color: 'var(--text-main)' }}>
                  ${Number(expense.amount).toFixed(2)}
                </td>
                <td style={{ textAlign: 'right' }}>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                    <button 
                      onClick={() => onEdit(expense)}
                      className="btn btn-secondary"
                      style={{ padding: '0.5rem' }}
                    >
                      <Edit2 size={16} color="var(--secondary)" />
                    </button>
                    <button 
                      onClick={() => onDelete(expense.id)}
                      className="btn btn-secondary"
                      style={{ padding: '0.5rem' }}
                    >
                      <Trash2 size={16} color="var(--danger)" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredExpenses.length === 0 && (
              <tr>
                <td colSpan="5" style={{ padding: '5rem', textAlign: 'center', color: 'var(--text-light)' }}>
                  No expenses found. Add your first expense to get started!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
};
