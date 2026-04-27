import { Navigate, NavLink, Route, Routes, useNavigate } from 'react-router-dom';
import { Activity, Apple, ClipboardList, LogOut, ShieldCheck, UserRound } from 'lucide-react';
import { useAuth } from './state/AuthContext.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Intake from './pages/Intake.jsx';
import Admin from './pages/Admin.jsx';

function Protected({ children, adminOnly = false }) {
  const { session, isAdmin } = useAuth();
  if (!session) return <Navigate to="/login" replace />;
  if (adminOnly && !isAdmin) return <Navigate to="/" replace />;
  return children;
}

function Shell({ children }) {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <Apple />
          <span>Diet Balance</span>
        </div>
        <nav>
          <NavLink to="/"><Activity /> Dashboard</NavLink>
          <NavLink to="/intake"><ClipboardList /> Intake</NavLink>
          {isAdmin && <NavLink to="/admin"><ShieldCheck /> Admin</NavLink>}
        </nav>
        <div className="profile">
          <UserRound />
          <div>
            <strong>{user?.name}</strong>
            <small>{user?.role}</small>
          </div>
          <button className="icon-button" onClick={handleLogout} title="Logout">
            <LogOut size={18} />
          </button>
        </div>
      </aside>
      <main className="content">{children}</main>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/" element={<Protected><Shell><Dashboard /></Shell></Protected>} />
      <Route path="/intake" element={<Protected><Shell><Intake /></Shell></Protected>} />
      <Route path="/admin" element={<Protected adminOnly><Shell><Admin /></Shell></Protected>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

