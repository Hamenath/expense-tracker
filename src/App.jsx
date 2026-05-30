import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Trash2, 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Search, 
  Sparkles, 
  RefreshCw,
  PlusCircle,
  FolderMinus,
  Calendar,
  Tag
} from 'lucide-react';

const CATEGORIES = {
  income: ['Salary', 'Freelance', 'Investment', 'Gift', 'Other Income'],
  expense: ['Food & Dining', 'Rent/Utilities', 'Transportation', 'Entertainment', 'Shopping', 'Healthcare', 'Travel', 'Other Expense']
};

const SAMPLE_TRANSACTIONS = [
  { id: '1', description: 'Tech Salary', amount: 4800, type: 'income', category: 'Salary', date: '2026-05-28' },
  { id: '2', description: 'Office Space Rent', amount: 1200, type: 'expense', category: 'Rent/Utilities', date: '2026-05-29' },
  { id: '3', description: 'Freelance Design', amount: 850, type: 'income', category: 'Freelance', date: '2026-05-30' },
  { id: '4', description: 'Organic Groceries', amount: 124.5, type: 'expense', category: 'Food & Dining', date: '2026-05-30' }
];

function App() {
  // Load initial data
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('expense_tracker_transactions');
    return saved ? JSON.parse(saved) : SAMPLE_TRANSACTIONS;
  });

  // Form State
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense'); // 'income' or 'expense'
  const [category, setCategory] = useState(CATEGORIES.expense[0]);
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);

  // Filters State
  const [filterType, setFilterType] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Auto-category selection when switching type
  useEffect(() => {
    setCategory(CATEGORIES[type][0]);
  }, [type]);

  // Save to local storage
  useEffect(() => {
    localStorage.setItem('expense_tracker_transactions', JSON.stringify(transactions));
  }, [transactions]);

  // Calculate Statistics
  const incomeTotal = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const expenseTotal = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalBalance = incomeTotal - expenseTotal;

  // Handlers
  const handleAddTransaction = (e) => {
    e.preventDefault();
    if (!description.trim() || !amount || Number(amount) <= 0) return;

    const newTransaction = {
      id: Date.now().toString(),
      description: description.trim(),
      amount: parseFloat(amount),
      type,
      category,
      date: date || new Date().toISOString().split('T')[0]
    };

    setTransactions([newTransaction, ...transactions]);
    
    // Reset form fields but preserve date & type for easier input flow
    setDescription('');
    setAmount('');
  };

  const handleDeleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const handleLoadSamples = () => {
    setTransactions(SAMPLE_TRANSACTIONS);
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all transactions?')) {
      setTransactions([]);
    }
  };

  // Filtered transactions list
  const filteredTransactions = transactions.filter(t => {
    const matchesType = filterType === 'all' || t.type === filterType;
    const matchesCategory = filterCategory === 'all' || t.category === filterCategory;
    const matchesSearch = t.description.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          t.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesCategory && matchesSearch;
  });

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '4rem' }}>
      {/* Header */}
      <header style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '2.5rem',
        borderBottom: '1px solid var(--border-color)',
        paddingBottom: '1.5rem'
      }}>
        <div>
          <h1 style={{ 
            fontSize: '2.25rem', 
            fontWeight: '700', 
            letterSpacing: '-0.05em',
            margin: '0 0 0.25rem 0'
          }}>
            FLUX
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Minimalist dark wealth & tracking desk.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button 
            className="btn-outline" 
            onClick={handleLoadSamples}
            title="Load Mock Data"
            style={{ padding: '0.6rem 1rem', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
          >
            <Sparkles size={14} />
            Demo Data
          </button>
          <button 
            className="btn-outline" 
            onClick={handleClearAll}
            style={{ 
              padding: '0.6rem 1rem', 
              fontSize: '0.85rem', 
              borderColor: 'rgba(239, 68, 68, 0.2)',
              color: 'var(--danger-red)'
            }}
          >
            Clear All
          </button>
        </div>
      </header>

      {/* Grid Dashboard */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '2rem' 
      }}>
        
        {/* Left Column: Form & Key Stats */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Net Balance Card */}
          <div className="glass-panel" style={{ 
            position: 'relative', 
            overflow: 'hidden',
            background: 'linear-gradient(135deg, #121214 0%, #09090b 100%)',
            borderLeft: '4px solid var(--accent-green)'
          }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Current Net Assets
            </p>
            <h2 style={{ 
              fontSize: '3rem', 
              fontWeight: '700', 
              margin: '0.5rem 0 1rem 0',
              letterSpacing: '-0.03em',
              color: totalBalance >= 0 ? 'var(--text-primary)' : 'var(--danger-red)'
            }}>
              ${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </h2>

            {/* Income & Expense Row */}
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: '1fr 1fr', 
              gap: '1rem',
              borderTop: '1px solid var(--border-color)',
              paddingTop: '1rem'
            }}>
              <div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <TrendingUp size={12} className="glow-text-green" /> Income
                </p>
                <p style={{ fontSize: '1.2rem', fontWeight: '600', color: 'var(--accent-green)', marginTop: '0.25rem' }}>
                  +${incomeTotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>
              <div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <TrendingDown size={12} style={{ color: 'var(--danger-red)' }} /> Expenses
                </p>
                <p style={{ fontSize: '1.2rem', fontWeight: '600', color: 'var(--danger-red)', marginTop: '0.25rem' }}>
                  -${expenseTotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>
            </div>
          </div>

          {/* Form Card */}
          <div className="glass-panel">
            <h3 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <PlusCircle size={18} className="glow-text-green" /> Add Transaction
            </h3>
            
            <form onSubmit={handleAddTransaction} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {/* Type Switcher */}
              <div style={{ 
                display: 'flex', 
                background: '#18181b', 
                padding: '0.25rem', 
                borderRadius: '8px',
                border: '1px solid var(--border-color)' 
              }}>
                <button
                  type="button"
                  onClick={() => setType('expense')}
                  style={{
                    flex: 1,
                    padding: '0.6rem',
                    borderRadius: '6px',
                    fontWeight: '600',
                    fontSize: '0.85rem',
                    background: type === 'expense' ? 'var(--danger-red)' : 'transparent',
                    color: type === 'expense' ? '#ffffff' : 'var(--text-secondary)'
                  }}
                >
                  Expense
                </button>
                <button
                  type="button"
                  onClick={() => setType('income')}
                  style={{
                    flex: 1,
                    padding: '0.6rem',
                    borderRadius: '6px',
                    fontWeight: '600',
                    fontSize: '0.85rem',
                    background: type === 'income' ? 'var(--accent-green)' : 'transparent',
                    color: type === 'income' ? '#000000' : 'var(--text-secondary)'
                  }}
                >
                  Income
                </button>
              </div>

              {/* Description Input */}
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem' }}>Description</label>
                <input 
                  type="text" 
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="e.g. Stripe payout, grocery shopping"
                  required
                />
              </div>

              {/* Amount & Date Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem' }}>Amount ($)</label>
                  <input 
                    type="number" 
                    step="0.01"
                    min="0.01"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    required
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem' }}>Date</label>
                  <input 
                    type="date" 
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Category Select */}
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem' }}>Category</label>
                <select 
                  value={category} 
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {CATEGORIES[type].map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Submit Button */}
              <button type="submit" className="btn-primary" style={{ marginTop: '0.5rem', width: '100%' }}>
                <Plus size={16} /> Add {type === 'income' ? 'Income' : 'Expense'}
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Transaction History & Filters */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Header & Filter Board */}
          <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FolderMinus size={18} className="glow-text-green" /> History
              </h3>
              <span style={{ 
                fontSize: '0.8rem', 
                background: '#18181b', 
                padding: '0.2rem 0.6rem', 
                borderRadius: '20px', 
                border: '1px solid var(--border-color)',
                color: 'var(--text-secondary)'
              }}>
                {filteredTransactions.length} items
              </span>
            </div>

            {/* Search Input */}
            <div style={{ position: 'relative' }}>
              <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#71717a' }} />
              <input 
                type="text" 
                placeholder="Search descriptions, categories..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ paddingLeft: '2.5rem' }}
              />
            </div>

            {/* Advanced Filters */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <div>
                <select 
                  value={filterType} 
                  onChange={(e) => setFilterType(e.target.value)}
                  style={{ padding: '0.5rem 0.75rem', fontSize: '0.85rem' }}
                >
                  <option value="all">All Types</option>
                  <option value="income">Incomes Only</option>
                  <option value="expense">Expenses Only</option>
                </select>
              </div>
              <div>
                <select 
                  value={filterCategory} 
                  onChange={(e) => setFilterCategory(e.target.value)}
                  style={{ padding: '0.5rem 0.75rem', fontSize: '0.85rem' }}
                >
                  <option value="all">All Categories</option>
                  {[...CATEGORIES.income, ...CATEGORIES.expense].map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Transactions List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '480px', overflowY: 'auto', paddingRight: '0.25rem' }}>
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map(t => (
                <div 
                  key={t.id} 
                  className={`transaction-item ${t.type}`}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    <p style={{ fontWeight: '500', fontSize: '0.95rem' }}>{t.description}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <span style={{ 
                        fontSize: '0.75rem', 
                        color: 'var(--text-secondary)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.25rem'
                      }}>
                        <Tag size={10} /> {t.category}
                      </span>
                      <span style={{ 
                        fontSize: '0.75rem', 
                        color: 'var(--text-secondary)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.25rem'
                      }}>
                        <Calendar size={10} /> {t.date}
                      </span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ 
                      fontWeight: '600', 
                      fontSize: '1.05rem',
                      color: t.type === 'income' ? 'var(--accent-green)' : 'var(--danger-red)'
                    }}>
                      {t.type === 'income' ? '+' : '-'}${Number(t.amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                    <button 
                      onClick={() => handleDeleteTransaction(t.id)}
                      style={{ 
                        background: 'transparent', 
                        color: '#71717a', 
                        padding: '0.25rem',
                        borderRadius: '4px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.color = 'var(--danger-red)'}
                      onMouseLeave={(e) => e.currentTarget.style.color = '#71717a'}
                      title="Delete Transaction"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="glass-panel" style={{ 
                textAlign: 'center', 
                padding: '3rem 1.5rem',
                color: 'var(--text-secondary)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <RefreshCw size={24} style={{ animation: 'spin 4s linear infinite', color: '#27272a' }} />
                <p style={{ fontWeight: '500', fontSize: '0.95rem' }}>No records found</p>
                <p style={{ fontSize: '0.8rem' }}>Try refining filters or add a new transaction.</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;
