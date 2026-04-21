import React, { useContext, useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';
import { Activity, Moon, Sun, Settings, LayoutDashboard, Menu, User, Database, ShieldAlert } from 'lucide-react';

export default function Navbar() {
  const { isDark, toggleTheme } = useContext(ThemeContext);
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="navbar-container" style={{ padding: '15px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 50, marginBottom: '10px', backgroundColor: 'var(--card-bg)', borderBottom: 'var(--border-style)', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
      
      <div className="retro-heading" style={{ fontSize: '1.4rem', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-main)', fontWeight: 'bold' }}>
        <Activity size={24} color="var(--primary)" /> 
        CardioGuard
      </div>
      
      <div className="nav-controls" style={{ display: 'flex', gap: '15px', alignItems: 'center', flexWrap: 'nowrap' }}>
        
        <Link to="/" className={`btn nav-btn btn-primary ${location.pathname === '/' ? 'active' : ''}`}>
          <Settings size={18} /> <span className="hide-on-mobile" style={{ marginLeft: '4px' }}>Simulation</span>
        </Link>
        
        <Link to="/dashboard" className={`btn nav-btn btn-primary ${location.pathname === '/dashboard' ? 'active' : ''}`}>
          <LayoutDashboard size={18} /> <span className="hide-on-mobile" style={{ marginLeft: '4px' }}>Dashboard</span>
        </Link>
        
        {/* Desktop Theme Button */}
        <button onClick={toggleTheme} className="btn nav-btn desktop-only" style={{ padding: '10px' }}>
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <div className="dropdown-container" ref={dropdownRef}>
          <button className={`btn nav-btn ${menuOpen ? 'active' : ''}`} onClick={() => setMenuOpen(!menuOpen)} style={{ padding: '10px' }}>
            <Menu size={18} />
          </button>
          
          <div className={`dropdown-menu ${menuOpen ? 'open' : ''}`}>
            {/* Mobile Theme Button inside Dropdown */}
            <div className="dropdown-item mobile-only" onClick={toggleTheme}>
              {isDark ? <Sun size={16} /> : <Moon size={16} />} Toggle Light/Dark
            </div>
            <div className="mobile-only" style={{ margin: '8px 0', height: '1px', width: '100%', background: 'var(--border-color)' }}/>
            
            <div className="dropdown-item"><User size={16} /> User Profiles</div>
            <div className="dropdown-item"><Database size={16} /> Export Data Logs</div>
            <div style={{ margin: '8px 0', height: '1px', width: '100%', background: 'var(--border-color)' }}/>
            <div className="dropdown-item" style={{ color: 'var(--danger)' }}><ShieldAlert size={16} /> Hospital Integration</div>
          </div>
        </div>

      </div>
    </nav>
  );
}