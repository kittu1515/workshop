import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import { storage } from '../../utils/storage';
import { FaCalendarAlt, FaUsers, FaBook, FaChartLine } from 'react-icons/fa';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalWorkshops: 0,
    totalRegistrations: 0,
    totalMaterials: 0,
    upcomingWorkshops: 0
  });

  useEffect(() => {
    const currentUser = storage.getCurrentUser();
    if (!currentUser || currentUser.role !== 'admin') {
      navigate('/login');
      return;
    }

    const workshops = storage.getWorkshops();
    const registrations = storage.getRegistrations();
    const materials = storage.getMaterials();
    const now = new Date();

    setStats({
      totalWorkshops: workshops.length,
      totalRegistrations: registrations.length,
      totalMaterials: materials.length,
      upcomingWorkshops: workshops.filter(w => new Date(w.date) > now).length
    });
  }, [navigate]);

  const statCards = [
    { icon: <FaCalendarAlt />, label: 'Total Workshops', value: stats.totalWorkshops, color: '#000000' },
    { icon: <FaUsers />, label: 'Total Registrations', value: stats.totalRegistrations, color: '#333333' },
    { icon: <FaBook />, label: 'Training Materials', value: stats.totalMaterials, color: '#666666' },
    { icon: <FaChartLine />, label: 'Upcoming Workshops', value: stats.upcomingWorkshops, color: '#000000' }
  ];

  return (
    <div className="admin-dashboard">
      <Navbar userRole="admin" />
      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1>Admin Dashboard</h1>
          <p>Manage your workshops and participants</p>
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
            <button className="action-btn" onClick={() => navigate('/admin/workshops')}>
              <FaCalendarAlt />
              <span>Manage Workshops</span>
            </button>
            <button className="action-btn" onClick={() => navigate('/admin/registrations')}>
              <FaUsers />
              <span>View Registrations</span>
            </button>
            <button className="action-btn" onClick={() => navigate('/admin/materials')}>
              <FaBook />
              <span>Upload Materials</span>
            </button>
            <button className="action-btn" onClick={() => navigate('/admin/chat')}>
              <FaUsers />
              <span>Chat with Users</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

