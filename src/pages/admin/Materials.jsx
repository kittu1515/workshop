import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import { storage } from '../../utils/storage';
import { FaPlus, FaTrash, FaFile, FaDownload, FaUpload } from 'react-icons/fa';
import './Materials.css';

const Materials = () => {
  const navigate = useNavigate();
  const [materials, setMaterials] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [uploadType, setUploadType] = useState('file'); // 'file' or 'link'
  const [selectedFile, setSelectedFile] = useState(null);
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

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      // Auto-fill title if empty
      if (!formData.title) {
        setFormData({ ...formData, title: file.name });
      }
      // Auto-detect type based on file extension
      const extension = file.name.split('.').pop().toLowerCase();
      let fileType = 'document';
      if (['mp4', 'avi', 'mov', 'wmv'].includes(extension)) {
        fileType = 'video';
      } else if (['pdf', 'doc', 'docx', 'txt'].includes(extension)) {
        fileType = 'document';
      }
      setFormData({ ...formData, type: fileType });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    let fileData = null;
    let fileName = null;
    let fileMimeType = null;

    if (uploadType === 'file' && selectedFile) {
      // Convert file to base64
      fileData = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(selectedFile);
      });
      fileName = selectedFile.name;
      fileMimeType = selectedFile.type;
    }
    
    const newMaterial = {
      id: Date.now().toString(),
      ...formData,
      uploadType: uploadType,
      fileData: fileData,
      fileName: fileName,
      fileMimeType: fileMimeType,
      uploadedAt: new Date().toISOString()
    };
    
    // If it's a link upload, ensure link is provided
    if (uploadType === 'link' && !formData.link) {
      alert('Please provide a link');
      return;
    }
    
    storage.saveMaterial(newMaterial);
    loadMaterials();
    setShowModal(false);
    setFormData({ title: '', description: '', link: '', type: 'document' });
    setSelectedFile(null);
    setUploadType('file');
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
                    {material.fileName && <span className="material-filename">{material.fileName}</span>}
                    <span className="material-date">Uploaded: {formatDate(material.uploadedAt)}</span>
                  </div>
                  {(material.link || material.fileData) && (
                    <div className="material-actions">
                      {material.fileData ? (
                        <button
                          onClick={() => {
                            const link = document.createElement('a');
                            link.href = material.fileData;
                            link.download = material.fileName || 'download';
                            document.body.appendChild(link);
                            link.click();
                            document.body.removeChild(link);
                          }}
                          className="material-link"
                        >
                          <FaDownload />
                          <span>Download File</span>
                        </button>
                      ) : (
                        <a
                          href={material.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="material-link"
                        >
                          <FaDownload />
                          <span>Open Link</span>
                        </a>
                      )}
                    </div>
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
          <div className="modal-overlay" onClick={() => { setShowModal(false); setSelectedFile(null); setUploadType('file'); }}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h2>Upload Training Material</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Upload Type</label>
                  <div className="upload-type-selector">
                    <button
                      type="button"
                      className={`type-btn ${uploadType === 'file' ? 'active' : ''}`}
                      onClick={() => { setUploadType('file'); setFormData({ ...formData, link: '' }); }}
                    >
                      <FaUpload />
                      <span>Upload File</span>
                    </button>
                    <button
                      type="button"
                      className={`type-btn ${uploadType === 'link' ? 'active' : ''}`}
                      onClick={() => { setUploadType('link'); setSelectedFile(null); }}
                    >
                      <FaFile />
                      <span>Add Link</span>
                    </button>
                  </div>
                </div>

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

                {uploadType === 'file' ? (
                  <div className="form-group">
                    <label>Select File</label>
                    <div className="file-upload-area">
                      <input
                        type="file"
                        id="file-upload"
                        onChange={handleFileChange}
                        className="file-input"
                        required={uploadType === 'file'}
                      />
                      <label htmlFor="file-upload" className="file-upload-label">
                        <FaUpload />
                        <span>{selectedFile ? selectedFile.name : 'Choose file or drag here'}</span>
                      </label>
                    </div>
                    {selectedFile && (
                      <div className="file-info">
                        <span>File: {selectedFile.name}</span>
                        <span>Size: {(selectedFile.size / 1024 / 1024).toFixed(2)} MB</span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="form-group">
                    <label>Link/URL</label>
                    <input
                      type="url"
                      value={formData.link}
                      onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                      placeholder="https://..."
                      required={uploadType === 'link'}
                    />
                  </div>
                )}

                <div className="modal-actions">
                  <button type="button" className="cancel-btn" onClick={() => { setShowModal(false); setSelectedFile(null); setUploadType('file'); }}>
                    Cancel
                  </button>
                  <button type="submit" className="submit-btn">
                    {uploadType === 'file' ? 'Upload File' : 'Add Link'}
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

