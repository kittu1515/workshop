import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import { storage } from '../../utils/storage';
import { FaFile, FaDownload, FaVideo, FaLink } from 'react-icons/fa';
import './Resources.css';

const Resources = () => {
  const navigate = useNavigate();
  const [materials, setMaterials] = useState([]);

  useEffect(() => {
    const currentUser = storage.getCurrentUser();
    if (!currentUser || currentUser.role !== 'user') {
      navigate('/login');
      return;
    }
    loadMaterials();
  }, [navigate]);

  const loadMaterials = () => {
    const allMaterials = storage.getMaterials();
    setMaterials(allMaterials);
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'video':
        return <FaVideo />;
      case 'link':
        return <FaLink />;
      default:
        return <FaFile />;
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
    <div className="resources-page">
      <Navbar userRole="user" />
      <div className="page-content">
        <div className="page-header">
          <h1>Training Resources</h1>
          <p>Access post-training materials and resources</p>
        </div>

        <div className="materials-grid">
          {materials.length === 0 ? (
            <div className="empty-state">
              <FaFile />
              <p>No resources available at the moment.</p>
            </div>
          ) : (
            materials.map((material) => (
              <div key={material.id} className="material-card">
                <div className="material-icon">
                  {getTypeIcon(material.type)}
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
                      <span>Access Resource</span>
                    </a>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Resources;

