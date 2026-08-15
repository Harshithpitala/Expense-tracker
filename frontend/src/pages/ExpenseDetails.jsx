import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Loading from '../components/Loading';

const categoryBadgeClass = {
  Food: 'cat-food',
  Transport: 'cat-transport',
  Shopping: 'cat-shopping',
  Entertainment: 'cat-entertainment',
  Bills: 'cat-bills',
  Health: 'cat-health',
  Education: 'cat-education',
  Travel: 'cat-travel',
  Other: 'cat-other'
};

const ExpenseDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [expense, setExpense] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  useEffect(() => {
    const fetchExpense = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/expenses/${id}`);
        if (res.data.success) {
          setExpense(res.data.data);
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Could not fetch transaction details.');
      } finally {
        setLoading(false);
      }
    };

    fetchExpense();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this expense record?')) {
      return;
    }

    try {
      setDeleteLoading(true);
      const res = await api.delete(`/expenses/${id}`);
      if (res.data.success) {
        navigate('/expenses');
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete expense.');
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
          <div className="page-header">
            <button onClick={() => navigate(-1)} className="btn-back">
              &larr; Back
            </button>
            <div>
              <h2 className="page-title">Expense Details</h2>
              <p className="page-subtitle">Detailed transaction ledger entry</p>
            </div>
          </div>

          <div className="details-card-container">
            {error && <div className="alert alert-error">{error}</div>}

            {loading ? (
              <Loading message="Reading transaction records..." />
            ) : expense ? (
              <div className="details-card">
                <div className="details-header">
                  <div>
                    <span className={`category-tag ${categoryBadgeClass[expense.category] || 'cat-other'}`}>
                      {expense.category}
                    </span>
                    <h1 className="details-amount">₹{expense.amount.toLocaleString('en-IN')}</h1>
                  </div>
                </div>

                <div className="details-body">
                  <div className="detail-field">
                    <label>Description</label>
                    <p className="detail-value-strong">{expense.description}</p>
                  </div>

                  <div className="detail-grid">
                    <div className="detail-field">
                      <label>Expense Date</label>
                      <p>{new Date(expense.date).toLocaleDateString('en-IN', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}</p>
                    </div>

                    <div className="detail-field">
                      <label>Logged On</label>
                      <p>{new Date(expense.createdAt).toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                </div>

                <div className="details-footer">
                  <Link to={`/edit-expense/${expense._id}`} className="btn btn-primary">
                    Edit Expense
                  </Link>
                  <button
                    onClick={handleDelete}
                    className="btn btn-danger"
                    disabled={deleteLoading}
                  >
                    {deleteLoading ? 'Deleting...' : 'Delete Expense'}
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        </main>
      </div>
    </div>
  );
};

export default ExpenseDetails;