import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import { storage } from '../../utils/storage';
import { FaPlus, FaTrash, FaFile, FaDownload } from 'react-icons/fa';
import './Materials.css';

const Materials = () => {
  const navigate = useNavigate();
  const [materials, setMaterials] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    link: '',
    type: 'document'
  });

  useEffect(() => {
    const currentUser = storage.getCurrentUser();
    if (!currentUser || currentUser.role !== 'admin') {
      navigate('/login');
      return;
    }
    loadMaterials();
  }, [navigate]);

  const loadMaterials = () => {
    const allMaterials = storage.getMaterials();
    setMaterials(allMaterials);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newMaterial = {
      id: Date.now().toString(),
      ...formData,
      uploadedAt: new Date().toISOString()
    };
    
    storage.saveMaterial(newMaterial);
    loadMaterials();
    setShowModal(false);
    setFormData({ title: '', description: '', link: '', type: 'document' });
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this material?')) {
      storage.deleteMaterial(id);
      loadMaterials();
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="materials-page">
      <Navbar userRole="admin" />
      <div className="page-content">
        <div className="page-header">
          <h1>Training Materials</h1>
          <button className="add-btn" onClick={() => setShowModal(true)}>
            <FaPlus />
            <span>Upload Material</span>
          </button>
        </div>

        <div className="materials-grid">
          {materials.length === 0 ? (
            <div className="empty-state">
              <FaFile />
              <p>No materials uploaded yet. Add your first training material!</p>
            </div>
          ) : (
            materials.map((material) => (
              <div key={material.id} className="material-card">
                <div className="material-icon">
                  <FaFile />
                </div>
                <div className="material-content">
                  <h3>{material.title}</h3>
                  <p className="material-description">{material.description}</p>
                  <div className="material-meta">
                    <span className="material-type">{material.type}</span>
                    <span className="material-date">Uploaded: {formatDate(material.uploadedAt)}</span>
                  </div>
                  {material.link && (
                    <a
                      href={material.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="material-link"
                    >
                      <FaDownload />
                      <span>Access Material</span>
                    </a>
                  )}
                </div>
                <button className="delete-btn" onClick={() => handleDelete(material.id)}>
                  <FaTrash />
                </button>
              </div>
            ))
          )}
        </div>

        {showModal && (
          <div className="modal-overlay" onClick={() => setShowModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h2>Upload Training Material</h2>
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
                <div className="form-group">
                  <label>Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  >
                    <option value="document">Document</option>
                    <option value="video">Video</option>
                    <option value="link">Link</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Link/URL</label>
                  <input
                    type="url"
                    value={formData.link}
                    onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                    placeholder="https://..."
                    required
                  />
                </div>
                <div className="modal-actions">
                  <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="submit-btn">
                    Upload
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

export default Materials;

