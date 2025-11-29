import { useNavigate } from 'react-router-dom';
import { FaCalendarAlt, FaUsers, FaBook, FaComments, FaChartLine, FaCertificate } from 'react-icons/fa';
import './LandingPage.css';

const LandingPage = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <FaCalendarAlt />,
      title: 'Workshop Scheduling',
      description: 'Easily organize and manage workshop schedules with our intuitive calendar system.'
    },
    {
      icon: <FaUsers />,
      title: 'User Management',
      description: 'Manage registrations and track participant engagement seamlessly.'
    },
    {
      icon: <FaBook />,
      title: 'Training Materials',
      description: 'Upload and share training materials with all participants.'
    },
    {
      icon: <FaComments />,
      title: 'Live Chat',
      description: 'Communicate with participants in real-time during workshops.'
    },
    {
      icon: <FaChartLine />,
      title: 'Analytics',
      description: 'Track workshop performance and participant progress.'
    },
    {
      icon: <FaCertificate />,
      title: 'Certificates',
      description: 'Generate and distribute completion certificates automatically.'
    }
  ];

  return (
    <div className="landing-page">
      <nav className="landing-nav">
        <div className="nav-container">
          <div className="logo">
            <FaCalendarAlt />
            <span>WorkshopConnect</span>
          </div>
          <button className="login-btn" onClick={() => navigate('/login')}>
            Login
          </button>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <h1>Professional Workshop Management Platform</h1>
          <p className="hero-subtitle">
            Streamline your workshop organization, manage registrations, and engage with participants 
            all in one powerful platform.
          </p>
          <button className="cta-button" onClick={() => navigate('/login')}>
            Get Started
          </button>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2>Platform Features</h2>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2>Ready to Get Started?</h2>
          <p>Join thousands of organizations managing their workshops efficiently</p>
          <button className="cta-button" onClick={() => navigate('/login')}>
            Login Now
          </button>
        </div>
      </section>

      <footer className="landing-footer">
        <div className="container">
          <p>&copy; 2024 WorkshopConnect. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;

