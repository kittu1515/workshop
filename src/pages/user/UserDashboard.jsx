import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import { storage } from '../../utils/storage';
import { FaCalendarAlt, FaBook, FaCheckCircle } from 'react-icons/fa';
import './UserDashboard.css';

const UserDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    registeredWorkshops: 0,
    upcomingWorkshops: 0,
    availableMaterials: 0
  });

  useEffect(() => {
    const currentUser = storage.getCurrentUser();
    if (!currentUser || currentUser.role !== 'user') {
      navigate('/login');
      return;
    }
    loadStats();
  }, [navigate]);

  const loadStats = () => {
    const currentUser = storage.getCurrentUser();
    const registrations = storage.getRegistrations().filter(r => r.userEmail === currentUser.email);
    const workshops = storage.getWorkshops();
    const now = new Date();
    
    const registeredWorkshopIds = registrations.map(r => r.workshopId);
    const upcoming = workshops.filter(w => 
      registeredWorkshopIds.includes(w.id) && new Date(w.date) > now
    );

    setStats({
      registeredWorkshops: registrations.length,
      upcomingWorkshops: upcoming.length,
      availableMaterials: storage.getMaterials().length
    });
  };

  const statCards = [
    { icon: <FaCalendarAlt />, label: 'Registered Workshops', value: stats.registeredWorkshops, color: '#000000' },
    { icon: <FaCheckCircle />, label: 'Upcoming Workshops', value: stats.upcomingWorkshops, color: '#333333' },
    { icon: <FaBook />, label: 'Available Resources', value: stats.availableMaterials, color: '#666666' }
  ];

  return (
    <div className="user-dashboard">
      <Navbar userRole="user" />
      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1>Welcome Back!</h1>
          <p>Manage your workshop registrations and access resources</p>
        </div>

        <div className="stats-grid">
          {statCards.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-icon" style={{ color: stat.color }}>
                {stat.icon}
              </div>
              <div className="stat-info">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="quick-actions">
          <h2>Quick Actions</h2>
          <div className="actions-grid">
            <button className="action-btn" onClick={() => navigate('/user/workshops')}>
              <FaCalendarAlt />
              <span>Browse Workshops</span>
            </button>
            <button className="action-btn" onClick={() => navigate('/user/resources')}>
              <FaBook />
              <span>View Resources</span>
            </button>
            <button className="action-btn" onClick={() => navigate('/user/chat')}>
              <FaCheckCircle />
              <span>Chat with Admin</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;

