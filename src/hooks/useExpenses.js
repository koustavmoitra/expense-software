import { useState, useEffect, useMemo } from 'react';
import { format, startOfMonth, endOfMonth, isWithinInterval, parseISO } from 'date-fns';
import { INITIAL_CATEGORIES } from '../constants/categories';

export const useExpenses = () => {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('expenses');
    return saved ? JSON.parse(saved) : [];
  });

  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem('categories');
    return saved ? JSON.parse(saved) : INITIAL_CATEGORIES;
  });

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem('categories', JSON.stringify(categories));
  }, [categories]);

  const addExpense = (expense) => {
    setExpenses((prev) => [...prev, { ...expense, id: Date.now().toString() }]);
  };

  const updateExpense = (id, updatedExpense) => {
    setExpenses((prev) =>
      prev.map((exp) => (exp.id === id ? { ...updatedExpense, id } : exp))
    );
  };

  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((exp) => exp.id !== id));
  };

  const addCategory = (category) => {
    setCategories((prev) => [...prev, { ...category, id: category.name.toLowerCase() }]);
  };

  const stats = useMemo(() => {
    const total = expenses.reduce((acc, curr) => acc + Number(curr.amount), 0);
    
    // Category distribution
    const categoryTotals = expenses.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + Number(curr.amount);
      return acc;
    }, {});

    const categoryData = categories.map(cat => ({
      name: cat.name,
      value: categoryTotals[cat.name] || 0,
      color: cat.color
    })).filter(cat => cat.value > 0);

    // Monthly spending (for bar chart)
    const monthlySpending = expenses.reduce((acc, curr) => {
      const monthYear = format(parseISO(curr.date), 'MMM yyyy');
      acc[monthYear] = (acc[monthYear] || 0) + Number(curr.amount);
      return acc;
    }, {});

    const barChartData = Object.entries(monthlySpending)
      .map(([name, amount]) => ({ name, amount }))
      .sort((a, b) => new Date(a.name) - new Date(b.name));

    // Daily trends (for line chart)
    const dailyTrends = expenses.reduce((acc, curr) => {
      const date = curr.date;
      acc[date] = (acc[date] || 0) + Number(curr.amount);
      return acc;
    }, {});

    const lineChartData = Object.entries(dailyTrends)
      .map(([date, amount]) => ({ date, amount }))
      .sort((a, b) => new Date(a.date) - new Date(b.date));

    // Current month total
    const now = new Date();
    const monthStart = startOfMonth(now);
    const monthEnd = endOfMonth(now);
    const currentMonthTotal = expenses
      .filter(exp => isWithinInterval(parseISO(exp.date), { start: monthStart, end: monthEnd }))
      .reduce((acc, curr) => acc + Number(curr.amount), 0);

    // Top Category
    const topCategoryEntry = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];
    const topCategory = topCategoryEntry ? { name: topCategoryEntry[0], amount: topCategoryEntry[1] } : null;

    return {
      total,
      currentMonthTotal,
      categoryData,
      barChartData,
      lineChartData,
      topCategory
    };
  }, [expenses, categories]);

  return {
    expenses,
    categories,
    addExpense,
    updateExpense,
    deleteExpense,
    addCategory,
    stats,
  };
};
