import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaLock, FaUserShield, FaEnvelope } from 'react-icons/fa';
import { storage } from '../utils/storage';
import './LoginPage.css';

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userType, setUserType] = useState('user'); // 'user' or 'admin'
  const [error, setError] = useState('');

  useEffect(() => {
    // Initialize demo data on first load
    storage.initializeDemoData();
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    const user = storage.getUserByEmail(email);
    
    if (!user) {
      setError('User not found. Please check your email.');
      return;
    }

    if (user.password !== password) {
      setError('Incorrect password.');
      return;
    }

    if (user.role !== userType) {
      setError(`This account is registered as ${user.role}, not ${userType}.`);
      return;
    }

    // Set current user and navigate
    storage.setCurrentUser(user);
    
    if (userType === 'admin') {
      navigate('/admin/dashboard');
    } else {
      navigate('/user/dashboard');
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <h1>Welcome Back</h1>
          <p>Sign in to your account</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <div className="user-type-selector">
            <button
              type="button"
              className={`type-btn ${userType === 'user' ? 'active' : ''}`}
              onClick={() => setUserType('user')}
            >
              <FaUser />
              <span>User</span>
            </button>
            <button
              type="button"
              className={`type-btn ${userType === 'admin' ? 'active' : ''}`}
              onClick={() => setUserType('admin')}
            >
              <FaUserShield />
              <span>Admin</span>
            </button>
          </div>

          {error && <div className="error-message">{error}</div>}

          <div className="form-group">
            <label>
              <FaEnvelope />
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label>
              <FaLock />
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="login-submit-btn">
            Login
          </button>

          <div className="demo-credentials">
            <p><strong>Demo Credentials:</strong></p>
            <p>Admin: admin@workshop.com / admin123</p>
            <p>User: user@workshop.com / user123</p>
          </div>
        </form>

        <button className="back-to-landing" onClick={() => navigate('/')}>
          ← Back to Home
        </button>
      </div>
    </div>
  );
};

export default LoginPage;

