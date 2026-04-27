import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Flame, LayoutDashboard, MessageSquare, CheckSquare, ShieldCheck, Compass, Target, Zap, AlertTriangle } from 'lucide-react';
import './Layout.css';

const Layout: React.FC = () => {
  return (
    <div className="layout-container">
      <aside className="sidebar">
        <div>
          <div className="sidebar-logo">
            <Flame size={28} />
            <span>IROH</span>
          </div>
          <nav className="nav-links">
            <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <LayoutDashboard size={20} />
              <span>Dashboard</span>
            </NavLink>
            <NavLink to="/checkin" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <CheckSquare size={20} />
              <span>Daily Check-in</span>
            </NavLink>
            <NavLink to="/lifedirection" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <Compass size={20} />
              <span>Chakra Alignment</span>
            </NavLink>
            <NavLink to="/identity" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <Target size={20} />
              <span>Identity Forge</span>
            </NavLink>
            <NavLink to="/forge" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <Zap size={20} />
              <span>Discipline Forge</span>
            </NavLink>
            <NavLink to="/mentor" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <MessageSquare size={20} />
              <span>Mentor Mode</span>
            </NavLink>
            <NavLink to="/crisis" className={({ isActive }) => `nav-item crisis-nav-item ${isActive ? 'active' : ''}`}>
              <AlertTriangle size={20} />
              <span>Crisis Mode</span>
            </NavLink>
          </nav>
        </div>
        
        <div className="privacy-badge">
          <ShieldCheck size={16} />
          <span>All your data stays on this device.</span>
        </div>
      </aside>
      
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
