import React, { useState, useEffect } from 'react';
import { DashboardIcon, BookOpenIcon, CalendarIcon, SparklesIcon, SunIcon, MoonIcon } from '../utils/icons';

const Sidebar = ({ currentTab, setTab, isOpen, toggleSidebar }) => {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: <DashboardIcon size={20} /> },
    { id: 'wizard', name: 'AI Planner', icon: <SparklesIcon size={20} /> },
    { id: 'calendar', name: 'Lesson Schedule', icon: <CalendarIcon size={20} /> },
  ];

  return (
    <>
      {/* Mobile Sidebar Overlay */}
      {isOpen && (
        <div 
          className="sidebar-overlay" 
          onClick={toggleSidebar}
        />
      )}

      <aside className={`sidebar-container workbench-panel ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="logo-icon">
            <BookOpenIcon size={24} className="logo-svg" />
          </div>
          <div>
            <h2 className="logo-title">Curriculum</h2>
            <span className="logo-subtitle">Craft AI</span>
          </div>
        </div>

        <nav className="sidebar-menu">
          {menuItems.map((item) => (
            <button
              key={item.id}
              className={`sidebar-link ${currentTab === item.id || (item.id === 'wizard' && currentTab === 'details') ? 'active' : ''}`}
              onClick={() => {
                setTab(item.id);
                if (isOpen) toggleSidebar();
              }}
            >
              <span className="sidebar-link-icon">{item.icon}</span>
              <span className="sidebar-link-text">{item.name}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-profile">
            <div className="user-avatar">T</div>
            <div className="user-info">
              <h4 className="user-name">Ms. Thompson</h4>
              <span className="user-role">English Teacher</span>
            </div>
            <button
              className="theme-toggle"
              onClick={() => setDarkMode(!darkMode)}
              title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {darkMode ? <SunIcon size={16} /> : <MoonIcon size={16} />}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
