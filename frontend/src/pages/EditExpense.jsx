import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import ExpenseForm from '../components/ExpenseForm';
import Loading from '../components/Loading';

const EditExpense = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [expenseData, setExpenseData] = useState(null);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [error, setError] = useState('');
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const fetchExpenseDetails = async () => {
      try {
        setFetchLoading(true);
        const res = await api.get(`/expenses/${id}`);
        if (res.data.success) {
          setExpenseData(res.data.data);
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to retrieve expense details.');
      } finally {
        setFetchLoading(false);
      }
    };

    fetchExpenseDetails();
  }, [id]);

  const handleUpdateExpense = async (formData) => {
    try {
      setSubmitLoading(true);
      setError('');
      const res = await api.put(`/expenses/${id}`, formData);

      if (res.data.success) {
        navigate('/expenses');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update expense entry.');
    } finally {
      setSubmitLoading(false);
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
              <h2 className="page-title">Edit Expense</h2>
              <p className="page-subtitle">Modify transaction information</p>
            </div>
          </div>

          <div className="form-wrapper-card">
            {error && <div className="alert alert-error">{error}</div>}

            {fetchLoading ? (
              <Loading message="Loading expense for edit..." />
            ) : (
              <ExpenseForm
                initialData={expenseData}
                onSubmit={handleUpdateExpense}
                isEditing={true}
                isLoading={submitLoading}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default EditExpense;