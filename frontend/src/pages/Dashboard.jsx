import React, { useEffect, useState } from 'react';
import api from '../services/api';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import SummaryCard from '../components/SummaryCard';
import MonthlyOverview from '../components/MonthlyOverview';
import CategoryBreakdown from '../components/CategoryBreakdown';
import RecentExpenses from '../components/RecentExpenses';
import Loading from '../components/Loading';

const Dashboard = () => {
  const [summary, setSummary] = useState(null);
  const [monthlyData, setMonthlyData] = useState([]);
  const [categories, setCategories] = useState([]);
  const [recentExpenses, setRecentExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError('');

      const [sumRes, monthRes, catRes, recRes] = await Promise.all([
        api.get('/dashboard/summary'),
        api.get('/dashboard/monthly'),
        api.get('/dashboard/categories'),
        api.get('/dashboard/recent')
      ]);

      if (sumRes.data.success) setSummary(sumRes.data.data);
      if (monthRes.data.success) setMonthlyData(monthRes.data.data);
      if (catRes.data.success) setCategories(catRes.data.data);
      if (recRes.data.success) setRecentExpenses(recRes.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load dashboard statistics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return (
    <div className="app-layout">
      <Sidebar isMobileOpen={isMobileOpen} closeMobileMenu={() => setIsMobileOpen(false)} />
      
      <div className="main-viewport">
        <Navbar 
          toggleMobileMenu={() => setIsMobileOpen(!isMobileOpen)} 
          isMobileOpen={isMobileOpen} 
        />

        <main className="dashboard-content">
          {loading ? (
            <Loading message="Compiling your financial overview..." />
          ) : error ? (
            <div className="alert alert-error">{error}</div>
          ) : (
            <>
              {/* Top Summary Metrics */}
              <div className="summary-grid">
                <SummaryCard
                  title="Total Expenses"
                  amount={summary?.totalExpenses || 0}
                  subtitle="Lifetime accumulated"
                  icon="💰"
                  colorClass="card-primary"
                />
                <SummaryCard
                  title="This Month"
                  amount={summary?.thisMonthExpenses || 0}
                  subtitle="Current calendar month"
                  icon="📅"
                  colorClass="card-info"
                />
                <SummaryCard
                  title="Today's Spend"
                  amount={summary?.todayExpenses || 0}
                  subtitle="Recorded today"
                  icon="⚡"
                  colorClass="card-warning"
                />
                <SummaryCard
                  title="Transactions"
                  amount={summary?.transactionCount || 0}
                  subtitle={`Avg: ₹${summary?.averageExpense || 0} | Max: ₹${summary?.highestExpense || 0}`}
                  icon="🏷️"
                  colorClass="card-success"
                />
              </div>

              {/* Data Visualization Grid */}
              <div className="analytics-grid">
                <MonthlyOverview data={monthlyData} />
                <CategoryBreakdown 
                  categories={categories} 
                  totalExpenses={summary?.totalExpenses || 0} 
                />
              </div>

              {/* Recent Transactions */}
              <RecentExpenses expenses={recentExpenses} />
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;