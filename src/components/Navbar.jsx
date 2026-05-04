// =============================================
// Navbar.jsx — Navigation Bar Component
// =============================================
// Yeh component top pe ek navigation bar dikhata hai.
// Har page pe yeh visible rehta hai (App.jsx mein Routes ke bahar hai).
// Active link ko highlight karta hai using useLocation hook.

import React from 'react';

// Link     → <a> tag ki tarah kaam karta hai lekin page reload nahi hoti
// useLocation → current URL path batata hai (kaun sa page open hai)
import { Link, useLocation } from 'react-router-dom';

// Lucide-React se icons import kar rahe hain (SVG icons)
import { Home, LayoutDashboard, PlusCircle, Info, Mail } from 'lucide-react';

const Navbar = () => {
  // useLocation() current page ka path deta hai, jaise "/", "/todo", "/quiz" etc.
  const location = useLocation();
  
  // navItems: Navbar ke saare links ek array mein store hain
  // Isse loop lagake automatically saare links render ho jaate hain
  const navItems = [
    { name: 'Home',     path: '/',        icon: <Home size={18} /> },
    { name: 'Projects', path: '/projects', icon: <LayoutDashboard size={18} /> },
    { name: 'Add',      path: '/add',      icon: <PlusCircle size={18} /> },
    { name: 'About',    path: '/about',    icon: <Info size={18} /> },
    { name: 'Contact',  path: '/contact',  icon: <Mail size={18} /> },
  ];

  return (
    <nav className="navbar">
      {/* Brand logo/name — click karne pe Home page pe jaata hai */}
      <Link to="/" className="navbar-brand">
        ProjectHub
      </Link>

      {/* Saare nav links — navItems array se map karke generate ho rahe hain */}
      <div className="navbar-links">
        {navItems.map((item) => (
          <Link
            key={item.name}           // React ke liye unique key — re-render optimize karta hai
            to={item.path}            // Is link ka URL
            className={`nav-link ${
              // Agar current page ka path is link ke path se match kare → "active" class lagao
              location.pathname === item.path ? 'active' : ''
            }`}
            style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            {item.icon}   {/* Icon (Lucide React) */}
            {item.name}   {/* Link label text */}
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
