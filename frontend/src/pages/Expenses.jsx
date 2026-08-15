import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import ExpenseTable from '../components/ExpenseTable';
import Loading from '../components/Loading';
import EmptyState from '../components/EmptyState';

const CATEGORIES = [
  'All',
  'Food',
  'Transport',
  'Shopping',
  'Entertainment',
  'Bills',
  'Health',
  'Education',
  'Travel',
  'Other'
];

const Expenses = () => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Filters and Sorting
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [sort, setSort] = useState('newest');

  // Delete Modal State
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedExpenseId, setSelectedExpenseId] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const fetchExpenses = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      const params = {};
      if (search.trim()) params.search = search.trim();
      if (category !== 'All') params.category = category;
      if (fromDate) params.fromDate = fromDate;
      if (toDate) params.toDate = toDate;
      if (sort) params.sort = sort;

      const res = await api.get('/expenses', { params });
      if (res.data.success) {
        setExpenses(res.data.data);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to retrieve expenses.');
    } finally {
      setLoading(false);
    }
  }, [search, category, fromDate, toDate, sort]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchExpenses();
    }, 300); // 300ms debounce for search input

    return () => clearTimeout(timer);
  }, [fetchExpenses]);

  const handleResetFilters = () => {
    setSearch('');
    setCategory('All');
    setFromDate('');
    setToDate('');
    setSort('newest');
  };

  const openDeleteModal = (id) => {
    setSelectedExpenseId(id);
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!selectedExpenseId) return;

    try {
      setDeleteLoading(true);
      const res = await api.delete(`/expenses/${selectedExpenseId}`);
      if (res.data.success) {
        setExpenses((prev) => prev.filter((exp) => exp._id !== selectedExpenseId));
        setDeleteModalOpen(false);
        setSelectedExpenseId(null);
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete the selected expense.');
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <div className="app-layout">
      <Sidebar isMobileOpen={isMobileOpen} closeMobileMenu={() => setIsMobileOpen(false)} />

      <div className="main-viewport">
        <Navbar 
          toggleMobileMenu={() => setIsMobileOpen(!isMobileOpen)} 
          isMobileOpen={isMobileOpen} 
        />

        <main className="dashboard-content">
          <div className="page-header space-between">
            <div>
              <h2 className="page-title">My Expenses</h2>
              <p className="page-subtitle">Track, filter, and organize all transactions</p>
            </div>
            <Link to="/add-expense" className="btn btn-primary">
              + Add Expense
            </Link>
          </div>

          {/* Filter Toolbar */}
          <div className="filter-card">
            <div className="filter-grid">
              <div className="filter-item search-box">
                <label htmlFor="search">Search</label>
                <input
                  type="text"
                  id="search"
                  placeholder="Search description..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="filter-item">
                <label htmlFor="categoryFilter">Category</label>
                <select
                  id="categoryFilter"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-item">
                <label htmlFor="fromDate">From</label>
                <input
                  type="date"
                  id="fromDate"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                />
              </div>

              <div className="filter-item">
                <label htmlFor="toDate">To</label>
                <input
                  type="date"
                  id="toDate"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                />
              </div>

              <div className="filter-item">
                <label htmlFor="sortFilter">Sort By</label>
                <select
                  id="sortFilter"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="highest">Highest Amount</option>
                  <option value="lowest">Lowest Amount</option>
                </select>
              </div>
            </div>

            <div className="filter-footer">
              <button onClick={handleResetFilters} className="btn-text-secondary">
                Reset Filters
              </button>
            </div>
          </div>

          {/* Content View */}
          <div className="content-panel">
            {error && <div className="alert alert-error">{error}</div>}

            {loading ? (
              <Loading message="Fetching expense records..." />
            ) : expenses.length === 0 ? (
              <EmptyState
                title="No matching transactions"
                message="No expenses matched your current search and filter criteria."
                showButton={search === '' && category === 'All'}
              />
            ) : (
              <ExpenseTable expenses={expenses} onDeleteClick={openDeleteModal} />
            )}
          </div>
        </main>
      </div>

      {/* Confirmation Modal */}
      {deleteModalOpen && (
        <div className="modal-backdrop">
          <div className="modal-box">
            <h3 className="modal-title">Delete Expense</h3>
            <p className="modal-message">
              Are you sure you want to delete this expense? This action cannot be undone.
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setDeleteModalOpen(false)}
                disabled={deleteLoading}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={confirmDelete}
                disabled={deleteLoading}
              >
                {deleteLoading ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Expenses;