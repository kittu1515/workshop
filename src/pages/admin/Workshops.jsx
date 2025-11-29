import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import { storage } from '../../utils/storage';
import { FaPlus, FaEdit, FaTrash, FaCalendarAlt } from 'react-icons/fa';
import './Workshops.css';

const Workshops = () => {
  const navigate = useNavigate();
  const [workshops, setWorkshops] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingWorkshop, setEditingWorkshop] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    duration: '',
    instructor: '',
    maxParticipants: '',
    status: 'upcoming'
  });

  useEffect(() => {
    const currentUser = storage.getCurrentUser();
    if (!currentUser || currentUser.role !== 'admin') {
      navigate('/login');
      return;
    }
    loadWorkshops();
  }, [navigate]);

  const loadWorkshops = () => {
    const allWorkshops = storage.getWorkshops();
    setWorkshops(allWorkshops.sort((a, b) => new Date(a.date) - new Date(b.date)));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingWorkshop) {
      const updated = { ...editingWorkshop, ...formData };
      storage.saveWorkshop(updated);
    } else {
      const newWorkshop = {
        id: Date.now().toString(),
        ...formData,
        date: new Date(formData.date).toISOString()
      };
      storage.saveWorkshop(newWorkshop);
    }
    
    loadWorkshops();
    setShowModal(false);
    resetForm();
  };

  const handleEdit = (workshop) => {
    setEditingWorkshop(workshop);
    setFormData({
      title: workshop.title,
      description: workshop.description,
      date: workshop.date.split('T')[0],
      duration: workshop.duration,
      instructor: workshop.instructor,
      maxParticipants: workshop.maxParticipants.toString(),
      status: workshop.status
    });
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this workshop?')) {
      storage.deleteWorkshop(id);
      loadWorkshops();
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      date: '',
      duration: '',
      instructor: '',
      maxParticipants: '',
      status: 'upcoming'
    });
    setEditingWorkshop(null);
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

  return (
    <div className="workshops-page">
      <Navbar userRole="admin" />
      <div className="page-content">
        <div className="page-header">
          <h1>Workshop Management</h1>
          <button className="add-btn" onClick={() => { resetForm(); setShowModal(true); }}>
            <FaPlus />
            <span>Add Workshop</span>
          </button>
        </div>

        <div className="workshops-grid">
          {workshops.length === 0 ? (
            <div className="empty-state">
              <FaCalendarAlt />
              <p>No workshops yet. Create your first workshop!</p>
            </div>
          ) : (
            workshops.map((workshop) => {
              const registrations = storage.getRegistrations().filter(r => r.workshopId === workshop.id);
              return (
                <div key={workshop.id} className="workshop-card">
                  <div className="workshop-header">
                    <h3>{workshop.title}</h3>
                    <span className={`status-badge ${workshop.status}`}>{workshop.status}</span>
                  </div>
                  <p className="workshop-description">{workshop.description}</p>
                  <div className="workshop-details">
                    <div className="detail-item">
                      <strong>Date:</strong> {formatDate(workshop.date)}
                    </div>
                    <div className="detail-item">
                      <strong>Duration:</strong> {workshop.duration}
                    </div>
                    <div className="detail-item">
                      <strong>Instructor:</strong> {workshop.instructor}
                    </div>
                    <div className="detail-item">
                      <strong>Participants:</strong> {registrations.length} / {workshop.maxParticipants}
                    </div>
                  </div>
                  <div className="workshop-actions">
                    <button className="edit-btn" onClick={() => handleEdit(workshop)}>
                      <FaEdit />
                      <span>Edit</span>
                    </button>
                    <button className="delete-btn" onClick={() => handleDelete(workshop.id)}>
                      <FaTrash />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {showModal && (
          <div className="modal-overlay" onClick={() => { setShowModal(false); resetForm(); }}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h2>{editingWorkshop ? 'Edit Workshop' : 'Create New Workshop'}</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Title</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows="4"
                    required
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Date & Time</label>
                    <input
                      type="datetime-local"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Duration</label>
                    <input
                      type="text"
                      value={formData.duration}
                      onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                      placeholder="e.g., 2 hours"
                      required
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Instructor</label>
                    <input
                      type="text"
                      value={formData.instructor}
                      onChange={(e) => setFormData({ ...formData, instructor: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Max Participants</label>
                    <input
                      type="number"
                      value={formData.maxParticipants}
                      onChange={(e) => setFormData({ ...formData, maxParticipants: e.target.value })}
                      required
                      min="1"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  >
                    <option value="upcoming">Upcoming</option>
                    <option value="ongoing">Ongoing</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
                <div className="modal-actions">
                  <button type="button" className="cancel-btn" onClick={() => { setShowModal(false); resetForm(); }}>
                    Cancel
                  </button>
                  <button type="submit" className="submit-btn">
                    {editingWorkshop ? 'Update' : 'Create'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Workshops;

