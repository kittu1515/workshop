import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import { storage } from '../../utils/storage';
import { FaCalendarAlt, FaUser, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import './Workshops.css';

const Workshops = () => {
  const navigate = useNavigate();
  const [workshops, setWorkshops] = useState([]);
  const [registeredWorkshopIds, setRegisteredWorkshopIds] = useState([]);

  useEffect(() => {
    const currentUser = storage.getCurrentUser();
    if (!currentUser || currentUser.role !== 'user') {
      navigate('/login');
      return;
    }
    loadWorkshops();
    
    // Refresh workshops periodically to catch new ones
    const interval = setInterval(() => {
      loadWorkshops();
    }, 2000); // Check every 2 seconds
    
    return () => clearInterval(interval);
  }, [navigate]);

  const loadWorkshops = () => {
    const currentUser = storage.getCurrentUser();
    const allWorkshops = storage.getWorkshops();
    const registrations = storage.getRegistrations().filter(r => r.userEmail === currentUser.email);
    
    setRegisteredWorkshopIds(registrations.map(r => r.workshopId));
    setWorkshops(allWorkshops.sort((a, b) => new Date(a.date) - new Date(b.date)));
  };

  const handleRegister = (workshopId) => {
    const currentUser = storage.getCurrentUser();
    const workshop = workshops.find(w => w.id === workshopId);
    const registrations = storage.getRegistrations().filter(r => r.workshopId === workshopId);
    
    if (registrations.length >= workshop.maxParticipants) {
      alert('This workshop is full!');
      return;
    }

    const registration = {
      userEmail: currentUser.email,
      workshopId: workshopId,
      registeredAt: new Date().toISOString()
    };

    storage.saveRegistration(registration);
    loadWorkshops();
    alert('Successfully registered for the workshop!');
  };

  const handleUnregister = (workshopId) => {
    const currentUser = storage.getCurrentUser();
    if (window.confirm('Are you sure you want to unregister from this workshop?')) {
      storage.deleteRegistration(currentUser.email, workshopId);
      loadWorkshops();
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const isRegistered = (workshopId) => {
    return registeredWorkshopIds.includes(workshopId);
  };

  const isUpcoming = (dateString) => {
    return new Date(dateString) > new Date();
  };

  return (
    <div className="user-workshops-page">
      <Navbar userRole="user" />
      <div className="page-content">
        <div className="page-header">
          <h1>Available Workshops</h1>
          <p>Browse and register for workshops</p>
        </div>

        <div className="workshops-grid">
          {workshops.length === 0 ? (
            <div className="empty-state">
              <FaCalendarAlt />
              <p>No workshops available at the moment.</p>
            </div>
          ) : (
            workshops.map((workshop) => {
              const registered = isRegistered(workshop.id);
              const upcoming = isUpcoming(workshop.date);
              const registrations = storage.getRegistrations().filter(r => r.workshopId === workshop.id);
              const spotsLeft = workshop.maxParticipants - registrations.length;

              return (
                <div key={workshop.id} className="workshop-card">
                  <div className="workshop-header">
                    <h3>{workshop.title}</h3>
                    <span className={`status-badge ${workshop.status}`}>{workshop.status}</span>
                  </div>
                  <p className="workshop-description">{workshop.description}</p>
                  <div className="workshop-details">
                    <div className="detail-item">
                      <FaCalendarAlt />
                      <span>{formatDate(workshop.date)}</span>
                    </div>
                    <div className="detail-item">
                      <strong>Duration:</strong> {workshop.duration}
                    </div>
                    <div className="detail-item">
                      <FaUser />
                      <span>Instructor: {workshop.instructor}</span>
                    </div>
                    <div className="detail-item">
                      <strong>Spots Available:</strong> {spotsLeft} / {workshop.maxParticipants}
                    </div>
                  </div>
                  <div className="workshop-actions">
                    {registered ? (
                      <button className="registered-btn" disabled>
                        <FaCheckCircle />
                        <span>Registered</span>
                      </button>
                    ) : (
                      <button
                        className="register-btn"
                        onClick={() => handleRegister(workshop.id)}
                        disabled={!upcoming || spotsLeft === 0}
                      >
                        {spotsLeft === 0 ? (
                          <>
                            <FaTimesCircle />
                            <span>Full</span>
                          </>
                        ) : (
                          <>
                            <FaCheckCircle />
                            <span>Register</span>
                          </>
                        )}
                      </button>
                    )}
                    {registered && upcoming && (
                      <button
                        className="unregister-btn"
                        onClick={() => handleUnregister(workshop.id)}
                      >
                        <FaTimesCircle />
                        <span>Unregister</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default Workshops;

