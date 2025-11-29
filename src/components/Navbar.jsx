import { useNavigate, useLocation } from 'react-router-dom';
import { FaCalendarAlt, FaComments, FaSignOutAlt, FaUser, FaBook } from 'react-icons/fa';
import { storage } from '../utils/storage';
import './Navbar.css';

const Navbar = ({ userRole }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentUser = storage.getCurrentUser();

  const handleLogout = () => {
    storage.setCurrentUser(null);
    navigate('/');
  };

  const navItems = userRole === 'admin' 
    ? [
        { path: '/admin/dashboard', icon: <FaCalendarAlt />, label: 'Dashboard' },
        { path: '/admin/workshops', icon: <FaCalendarAlt />, label: 'Workshops' },
        { path: '/admin/registrations', icon: <FaUser />, label: 'Registrations' },
        { path: '/admin/materials', icon: <FaBook />, label: 'Materials' },
        { path: '/admin/chat', icon: <FaComments />, label: 'Chat' }
      ]
    : [
        { path: '/user/dashboard', icon: <FaCalendarAlt />, label: 'Dashboard' },
        { path: '/user/workshops', icon: <FaCalendarAlt />, label: 'Workshops' },
        { path: '/user/resources', icon: <FaBook />, label: 'Resources' },
        { path: '/user/chat', icon: <FaComments />, label: 'Chat' }
      ];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <FaCalendarAlt />
          <span>WorkshopConnect</span>
        </div>
        
        <div className="navbar-links">
          {navItems.map((item) => (
            <button
              key={item.path}
              type="button"
              className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
              onClick={() => {
                navigate(item.path);
              }}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        <div className="navbar-user">
          <span className="user-name">{currentUser?.name || 'User'}</span>
          <button className="logout-btn" onClick={handleLogout}>
            <FaSignOutAlt />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

