import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import ExpenseForm from '../components/ExpenseForm';

const AddExpense = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleAddExpense = async (formData) => {
    try {
      setLoading(true);
      setError('');
      const res = await api.post('/expenses', formData);

      if (res.data.success) {
        navigate('/expenses');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create expense entry.');
    } finally {
      setLoading(false);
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
            <div>
              <h2 className="page-title">Add New Expense</h2>
              <p className="page-subtitle">Log a new financial transaction</p>
            </div>
          </div>

          <div className="form-wrapper-card">
            {error && <div className="alert alert-error">{error}</div>}
            <ExpenseForm onSubmit={handleAddExpense} isLoading={loading} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default AddExpense;