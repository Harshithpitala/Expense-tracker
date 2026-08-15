import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Loading from '../components/Loading';

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        setLoading(true);
        const res = await api.get('/auth/me');
        if (res.data.success) {
          setProfile(res.data.data);
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch profile info.');
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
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
              <h2 className="page-title">User Profile</h2>
              <p className="page-subtitle">Manage your account information</p>
            </div>
          </div>

          <div className="profile-container">
            {error && <div className="alert alert-error">{error}</div>}

            {loading ? (
              <Loading message="Loading profile..." />
            ) : profile ? (
              <div className="profile-card">
                <div className="profile-avatar-large">
                  {profile.name ? profile.name.charAt(0).toUpperCase() : 'U'}
                </div>

                <div className="profile-details-grid">
                  <div className="profile-row">
                    <span className="profile-label">Full Name:</span>
                    <span className="profile-value">{profile.name}</span>
                  </div>

                  <div className="profile-row">
                    <span className="profile-label">Email Address:</span>
                    <span className="profile-value">{profile.email}</span>
                  </div>

                  <div className="profile-row">
                    <span className="profile-label">Account Created:</span>
                    <span className="profile-value">
                      {new Date(profile.createdAt).toLocaleDateString('en-IN', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </span>
                  </div>
                </div>

                <div className="profile-actions">
                  <button onClick={handleLogout} className="btn btn-danger">
                    Logout Account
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

export default Profile;