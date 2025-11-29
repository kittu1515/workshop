import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import Workshops from './pages/admin/Workshops';
import Registrations from './pages/admin/Registrations';
import Materials from './pages/admin/Materials';
import AdminChat from './pages/admin/Chat';
import UserDashboard from './pages/user/UserDashboard';
import UserWorkshops from './pages/user/Workshops';
import Resources from './pages/user/Resources';
import UserChat from './pages/user/Chat';
import { storage } from './utils/storage';
import './App.css';

// Protected Route Component
const ProtectedRoute = ({ children, requiredRole }) => {
  const location = useLocation();
  const currentUser = storage.getCurrentUser();
  
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  
  if (requiredRole && currentUser.role !== requiredRole) {
    return <Navigate to={currentUser.role === 'admin' ? '/admin/dashboard' : '/user/dashboard'} replace />;
  }
  
  return <div key={location.pathname}>{children}</div>;
};

function AppRoutes() {
  const location = useLocation();
  
  return (
    <Routes location={location} key={location.pathname}>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      
      {/* Admin Routes */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/workshops"
        element={
          <ProtectedRoute requiredRole="admin">
            <Workshops />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/registrations"
        element={
          <ProtectedRoute requiredRole="admin">
            <Registrations />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/materials"
        element={
          <ProtectedRoute requiredRole="admin">
            <Materials />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/chat"
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminChat />
          </ProtectedRoute>
        }
      />
      
      {/* User Routes */}
      <Route
        path="/user/dashboard"
        element={
          <ProtectedRoute requiredRole="user">
            <UserDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/user/workshops"
        element={
          <ProtectedRoute requiredRole="user">
            <UserWorkshops />
          </ProtectedRoute>
        }
      />
      <Route
        path="/user/resources"
        element={
          <ProtectedRoute requiredRole="user">
            <Resources />
          </ProtectedRoute>
        }
      />
      <Route
        path="/user/chat"
        element={
          <ProtectedRoute requiredRole="user">
            <UserChat />
          </ProtectedRoute>
        }
      />
      
      {/* Catch all - redirect to home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  // Initialize demo data on app load
  storage.initializeDemoData();

  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

export default App;
