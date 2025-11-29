import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import { storage } from '../../utils/storage';
import { FaSearch, FaTrash } from 'react-icons/fa';
import './Registrations.css';

const Registrations = () => {
  const navigate = useNavigate();
  const [registrations, setRegistrations] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const currentUser = storage.getCurrentUser();
    if (!currentUser || currentUser.role !== 'admin') {
      navigate('/login');
      return;
    }
    loadRegistrations();
  }, [navigate]);

  const loadRegistrations = () => {
    const allRegistrations = storage.getRegistrations();
    const workshops = storage.getWorkshops();
    const users = storage.getUsers();

    const enriched = allRegistrations.map(reg => {
      const workshop = workshops.find(w => w.id === reg.workshopId);
      const user = users.find(u => u.email === reg.userEmail);
      return {
        ...reg,
        workshopTitle: workshop?.title || 'Unknown Workshop',
        userName: user?.name || reg.userEmail,
        workshopDate: workshop?.date
      };
    });

    setRegistrations(enriched.sort((a, b) => new Date(b.registeredAt || 0) - new Date(a.registeredAt || 0)));
  };

  const handleDelete = (userEmail, workshopId) => {
    if (window.confirm('Are you sure you want to remove this registration?')) {
      storage.deleteRegistration(userEmail, workshopId);
      loadRegistrations();
    }
  };

  const filteredRegistrations = registrations.filter(reg =>
    reg.workshopTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
    reg.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    reg.userEmail.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="registrations-page">
      <Navbar userRole="admin" />
      <div className="page-content">
        <div className="page-header">
          <h1>Workshop Registrations</h1>
          <div className="search-box">
            <FaSearch />
            <input
              type="text"
              placeholder="Search by workshop, user name, or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="registrations-table-container">
          {filteredRegistrations.length === 0 ? (
            <div className="empty-state">
              <p>No registrations found.</p>
            </div>
          ) : (
            <table className="registrations-table">
              <thead>
                <tr>
                  <th>User Name</th>
                  <th>Email</th>
                  <th>Workshop</th>
                  <th>Workshop Date</th>
                  <th>Registered At</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredRegistrations.map((reg, index) => (
                  <tr key={index}>
                    <td>{reg.userName}</td>
                    <td>{reg.userEmail}</td>
                    <td>{reg.workshopTitle}</td>
                    <td>{formatDate(reg.workshopDate)}</td>
                    <td>{formatDate(reg.registeredAt)}</td>
                    <td>
                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(reg.userEmail, reg.workshopId)}
                      >
                        <FaTrash />
                        <span>Remove</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default Registrations;

