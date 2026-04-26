import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, LayoutDashboard, PlusCircle, Info, Mail } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  
  const navItems = [
    { name: 'Home', path: '/', icon: <Home size={18} /> },
    { name: 'Projects', path: '/projects', icon: <LayoutDashboard size={18} /> },
    { name: 'Add', path: '/add', icon: <PlusCircle size={18} /> },
    { name: 'About', path: '/about', icon: <Info size={18} /> },
    { name: 'Contact', path: '/contact', icon: <Mail size={18} /> }
  ];

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        ProjectHub
      </Link>
      <div className="navbar-links">
        {navItems.map((item) => (
          <Link 
            key={item.name} 
            to={item.path}
            className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
            style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            {item.icon}
            {item.name}
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
