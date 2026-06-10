import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { Wallet, Plus, ReceiptText, Menu, X, BarChart3, Filter, Home } from 'lucide-react';
import ExpenseModal from './components/ExpenseModal';
import ExpenseCard from './components/ExpenseCard';
import FilterBar from './components/FilterBar';
import SummaryCards from './components/SummaryCards';
import ExpenseCharts from './components/ExpenseCharts';
import ConfirmDialog from './components/ConfirmDialog';

// Seed data so the UI isn't empty on first load
const SEED_EXPENSES = [
  { id: '1', title: 'Weekly Groceries',       amount: '124.50', category: 'Food',          date: '2026-06-09', notes: 'Bought fruits, vegetables, and dairy from the farmers market.' },
  { id: '2', title: 'Uber to Airport',        amount: '38.75',  category: 'Transport',     date: '2026-06-08', notes: '' },
  { id: '3', title: 'Netflix Subscription',   amount: '15.99',  category: 'Entertainment', date: '2026-06-07', notes: 'Monthly subscription renewal.' },
  { id: '4', title: 'Electricity Bill',       amount: '89.00',  category: 'Utilities',     date: '2026-06-06', notes: 'June billing cycle.' },
  { id: '5', title: 'New Running Shoes',      amount: '149.99', category: 'Shopping',      date: '2026-06-05', notes: 'Nike Air Zoom Pegasus 41.' },
  { id: '6', title: 'Dentist Appointment',    amount: '200.00', category: 'Health',        date: '2026-06-04', notes: 'Regular checkup and cleaning.' },
  { id: '7', title: 'Coffee & Snacks',        amount: '12.30',  category: 'Food',          date: '2026-06-03', notes: '' },
  { id: '8', title: 'Domain Renewal',         amount: '14.99',  category: 'Other',         date: '2026-06-02', notes: 'Annual .com domain renewal.' },
];

const STORAGE_KEY = 'spendsmart_expenses';

/** Load expenses from localStorage, falling back to seed data */
function loadExpenses() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // corrupt data — ignore and use seed
  }
  return SEED_EXPENSES;
}

/** Persist expenses to localStorage */
function saveExpenses(expenses) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  } catch {
    // quota exceeded — silently fail
  }
}

function App() {
  const [expenses, setExpenses] = useState(loadExpenses);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [filters, setFilters] = useState({ search: '', category: '', dateFrom: '', dateTo: '' });

  // Mobile hamburger menu state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef(null);

  // Confirm-delete dialog state
  const [deleteTarget, setDeleteTarget] = useState(null);

  // ---------- Persist to localStorage whenever expenses change ----------
  useEffect(() => {
    saveExpenses(expenses);
  }, [expenses]);

  // ---------- Close mobile menu on outside click ----------
  useEffect(() => {
    const handler = (e) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target)) {
        setIsMobileMenuOpen(false);
      }
    };
    if (isMobileMenuOpen) {
      document.addEventListener('mousedown', handler);
      document.addEventListener('touchstart', handler);
    }
    return () => {
      document.removeEventListener('mousedown', handler);
      document.removeEventListener('touchstart', handler);
    };
  }, [isMobileMenuOpen]);

  // ---------- Lock body scroll when mobile menu is open ----------
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  // ---------- Modal handlers ----------
  const handleOpenAdd = useCallback(() => {
    setEditingExpense(null);
    setIsModalOpen(true);
    setIsMobileMenuOpen(false);
  }, []);

  const handleOpenEdit = useCallback((expense) => {
    setEditingExpense(expense);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setEditingExpense(null);
  }, []);

  const handleSaveExpense = useCallback((data) => {
    if (editingExpense) {
      setExpenses(prev =>
        prev.map(e => (e.id === editingExpense.id ? { ...e, ...data } : e))
      );
    } else {
      const newExpense = { ...data, id: crypto.randomUUID() };
      setExpenses(prev => [newExpense, ...prev]);
    }
  }, [editingExpense]);

  // ---------- Delete (with confirmation) ----------
  const handleRequestDelete = useCallback((id) => {
    setDeleteTarget(id);
  }, []);

  const handleConfirmDelete = useCallback(() => {
    if (deleteTarget) {
      setExpenses(prev => prev.filter(e => e.id !== deleteTarget));
    }
    setDeleteTarget(null);
  }, [deleteTarget]);

  const handleCancelDelete = useCallback(() => {
    setDeleteTarget(null);
  }, []);

  // ---------- Filtering + Sorting ----------
  const filteredExpenses = useMemo(() => {
    let result = [...expenses];

    // Search by title
    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(e => e.title.toLowerCase().includes(q));
    }

    // Category filter
    if (filters.category) {
      result = result.filter(e => e.category === filters.category);
    }

    // Date range
    if (filters.dateFrom) {
      result = result.filter(e => e.date >= filters.dateFrom);
    }
    if (filters.dateTo) {
      result = result.filter(e => e.date <= filters.dateTo);
    }

    // Sort by date descending (most recent first)
    result.sort((a, b) => b.date.localeCompare(a.date));

    return result;
  }, [expenses, filters]);

  // Find expense title for delete dialog
  const deleteExpenseTitle = deleteTarget
    ? expenses.find(e => e.id === deleteTarget)?.title || 'this expense'
    : '';

  // ---------- Render ----------
  return (
    <div className="app-container">
      {/* Navbar */}
      <header className="navbar">
        <div className="navbar-inner">
          <div className="navbar-brand">
            <div className="navbar-logo-icon">
              <Wallet className="w-6 h-6" />
            </div>
            <h1 className="navbar-title">SpendSmart</h1>
          </div>

          {/* Desktop nav actions */}
          <div className="navbar-actions-desktop">
            <button onClick={handleOpenAdd} className="btn btn-outline-orange" id="add-expense-desktop">
              <Plus className="w-4 h-4" />
              Add Expense
            </button>
            <button className="btn btn-primary-orange" id="sign-in-btn">
              Sign In
            </button>
          </div>

          {/* Mobile hamburger toggle */}
          <button
            className="hamburger-btn"
            onClick={() => setIsMobileMenuOpen(prev => !prev)}
            aria-label="Toggle mobile menu"
            id="hamburger-toggle"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile slide-out menu */}
        <div className={`mobile-menu-overlay ${isMobileMenuOpen ? 'open' : ''}`}>
          <nav className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`} ref={mobileMenuRef}>
            <div className="mobile-menu-header">
              <div className="navbar-brand">
                <div className="navbar-logo-icon">
                  <Wallet className="w-5 h-5" />
                </div>
                <span className="navbar-title" style={{ fontSize: '1.25rem' }}>SpendSmart</span>
              </div>
              <button
                className="mobile-menu-close"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mobile-menu-links">
              <button className="mobile-menu-link" onClick={() => setIsMobileMenuOpen(false)}>
                <Home className="w-5 h-5" />
                Dashboard
              </button>
              <button className="mobile-menu-link" onClick={() => setIsMobileMenuOpen(false)}>
                <BarChart3 className="w-5 h-5" />
                Analytics
              </button>
              <button className="mobile-menu-link" onClick={() => setIsMobileMenuOpen(false)}>
                <Filter className="w-5 h-5" />
                Filters
              </button>
            </div>

            <div className="mobile-menu-actions">
              <button onClick={handleOpenAdd} className="btn btn-primary-orange w-full" id="add-expense-mobile">
                <Plus className="w-5 h-5" />
                Add New Expense
              </button>
              <button className="btn btn-outline-light w-full" id="sign-in-mobile">
                Sign In
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">

        {/* Summary Cards */}
        <section className="animate-fade-in-up stagger-1">
          <SummaryCards expenses={expenses} />
        </section>

        {/* Charts */}
        <section className="animate-fade-in-up stagger-2">
          <ExpenseCharts expenses={expenses} />
        </section>

        {/* Filter Bar */}
        <section className="animate-fade-in-up stagger-3">
          <FilterBar filters={filters} onChange={setFilters} />
        </section>

        {/* Results summary */}
        <div className="results-summary animate-fade-in-up stagger-4">
          <p className="results-count">
            Showing <span className="results-count-highlight">{filteredExpenses.length}</span>{' '}
            of <span className="results-count-highlight">{expenses.length}</span> expenses
          </p>

          {/* Mobile-only add button */}
          <button
            onClick={handleOpenAdd}
            className="btn btn-primary-orange btn-mobile-add"
            id="add-expense-inline"
          >
            <Plus className="w-4 h-4" />
            Add
          </button>
        </div>

        {/* Expense Cards Grid */}
        {filteredExpenses.length > 0 ? (
          <div className="expense-grid">
            {filteredExpenses.map((expense, index) => (
              <div key={expense.id} className="animate-fade-in-up" style={{ animationDelay: `${0.04 * index}s` }}>
                <ExpenseCard
                  expense={expense}
                  onEdit={handleOpenEdit}
                  onDelete={handleRequestDelete}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state animate-fade-in-up">
            {/* SVG Illustration */}
            <div className="empty-state-illustration">
              <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="empty-state-svg">
                {/* Background circle */}
                <circle cx="100" cy="100" r="90" fill="#141414" stroke="#262626" strokeWidth="2" />
                {/* Wallet body */}
                <rect x="50" y="70" width="100" height="70" rx="12" fill="#1e3a8a" opacity="0.3" stroke="#1e3a8a" strokeWidth="2"/>
                <rect x="55" y="75" width="90" height="60" rx="10" fill="#0a0a0a" stroke="#333" strokeWidth="1.5"/>
                {/* Wallet flap */}
                <path d="M55 90 C55 82 62 75 70 75 L145 75 L145 90 Z" fill="#1e3a8a" opacity="0.5"/>
                {/* Coin slot */}
                <circle cx="130" cy="105" r="10" fill="#1e3a8a" opacity="0.2" stroke="#f97316" strokeWidth="1.5" strokeDasharray="3 2"/>
                <text x="127" y="109" fill="#f97316" fontSize="12" fontWeight="bold">$</text>
                {/* Floating coins */}
                <g className="animate-float">
                  <circle cx="70" cy="50" r="14" fill="#f97316" opacity="0.15" stroke="#f97316" strokeWidth="1"/>
                  <text x="66" y="55" fill="#f97316" fontSize="14" fontWeight="bold">$</text>
                </g>
                <g className="animate-float" style={{ animationDelay: '0.5s' }}>
                  <circle cx="140" cy="42" r="10" fill="#f97316" opacity="0.1" stroke="#f97316" strokeWidth="1"/>
                  <text x="137" y="46" fill="#f97316" fontSize="10" fontWeight="bold">$</text>
                </g>
                {/* Sparkles */}
                <g opacity="0.4">
                  <path d="M40 60 L43 55 L46 60 L43 65 Z" fill="#f97316"/>
                  <path d="M160 55 L162 51 L164 55 L162 59 Z" fill="#f97316"/>
                  <path d="M100 160 L102 156 L104 160 L102 164 Z" fill="#f97316"/>
                </g>
              </svg>
            </div>

            <h3 className="empty-state-title">
              {expenses.length === 0 ? 'No expenses yet' : 'No expenses found'}
            </h3>
            <p className="empty-state-text">
              {expenses.length === 0
                ? 'Start tracking your spending by adding your first expense. It only takes a few seconds!'
                : 'Try adjusting your search or filters to find what you\'re looking for.'}
            </p>
            {expenses.length === 0 && (
              <button
                onClick={handleOpenAdd}
                className="btn btn-primary-orange btn-lg"
                id="add-first-expense"
              >
                <Plus className="w-5 h-5" />
                Add First Expense
              </button>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>© 2026 SpendSmart. Built with ❤️ for smarter spending.</p>
      </footer>

      {/* Expense Modal */}
      <ExpenseModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSaveExpense}
        initialData={editingExpense}
      />

      {/* Confirm Delete Dialog */}
      <ConfirmDialog
        isOpen={deleteTarget !== null}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
        title="Delete Expense"
        message={`Are you sure you want to delete "${deleteExpenseTitle}"? This action cannot be undone.`}
      />
    </div>
  );
}

export default App;
