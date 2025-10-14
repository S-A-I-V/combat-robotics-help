import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import HomeIcon from '@mui/icons-material/Home';
import DashboardIcon from '@mui/icons-material/Dashboard';
import SettingsIcon from '@mui/icons-material/Settings';
import '../../styles/header.css';

function Header() {
  const location = useLocation();

  const getLinkClass = (path) => {
    return location.pathname === path
      ? 'bg-white bg-opacity-30'
      : 'bg-white bg-opacity-20 hover:bg-opacity-30';
  };

  return (
    <header className="bg-gradient-to-r from-blue-600 to-purple-700 text-white p-4 shadow-lg flex items-center justify-between rounded-b-lg header-fiery-bg">
      <Link to="/" className="flex items-center space-x-3">
        <HomeIcon sx={{ fontSize: 32 }} />
        <h1 className="text-3xl font-bold tracking-wide">Bot Help</h1>
      </Link>
      <nav className="flex items-center space-x-4">
        <Link 
          to="/dashboard" 
          className={`flex items-center space-x-2 py-2 px-4 rounded-full transition duration-300 ${getLinkClass('/dashboard')}`}
        >
          <DashboardIcon />
          <span>Dashboard</span>
        </Link>
        {/* Assuming you will create a /settings route later */}
        <Link 
          to="/settings" 
          className={`flex items-center space-x-2 py-2 px-4 rounded-full transition duration-300 ${getLinkClass('/settings')}`}
        >
          <SettingsIcon />
          <span>Settings</span>
        </Link>
      </nav>
    </header>
  );
}

export default Header;

