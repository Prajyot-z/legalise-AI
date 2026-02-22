import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiHome, FiUpload, FiClock, FiShield } from 'react-icons/fi';

function Navigation() {
  const location = useLocation();

  const navItems = [
    { path: '/', icon: <FiHome />, label: 'Dashboard' },
    { path: '/upload', icon: <FiUpload />, label: 'Upload Document' },
    { path: '/history', icon: <FiClock />, label: 'History' }
  ];

  return (
    <nav className="navigation">
      <div className="nav-header">
        <FiShield className="logo" />
        <h2>LegalGuard AI</h2>
      </div>
      
      <ul className="nav-links">
        {navItems.map(item => (
          <li key={item.path}>
            <Link 
              to={item.path} 
              className={location.pathname === item.path ? 'active' : ''}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navigation;