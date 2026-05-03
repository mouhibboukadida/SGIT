import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Settings, LogOut, Bell, Moon, Sun, Menu } from 'lucide-react';
import './Dashbord.css';

function DashboardLayout({ children, title, menuItems, userInfo, darkMode, setDarkMode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.setAttribute('data-theme', darkMode ? 'light' : 'dark');
  };

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <div className="dashboard">
      <div 
        className={`sidebar-overlay ${sidebarOpen ? 'active' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />
      
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar__header">
          <Link to="/" className="sidebar__logo">
            <div className="sidebar__logo-icon">
              <Settings size={24} />
            </div>
            <span>SGIT</span>
          </Link>
        </div>

        <nav className="sidebar__nav">
          <div className="sidebar__menu">
            {menuItems.map((item, index) => (
              <div
                key={index}
                className={`sidebar__menu-item ${item.active ? 'sidebar__menu-item--active' : ''}`}
                onClick={() => {
                  if (item.onClick) item.onClick();
                  setSidebarOpen(false);
                }}
              >
                <span className="sidebar__menu-icon">{item.icon}</span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </nav>

        <div className="sidebar__footer">
          <div className="sidebar__user">
            <div className="sidebar__user-avatar">
              {userInfo.initials}
            </div>
            <div className="sidebar__user-info">
              <div className="sidebar__user-name">{userInfo.name}</div>
              <div className="sidebar__user-role">{userInfo.role}</div>
            </div>
            <button className="sidebar__logout" onClick={handleLogout} aria-label="Déconnexion">
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <div className="topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button 
              className="mobile-menu-toggle"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle menu"
            >
              <Menu size={20} />
            </button>
            <h1 className="topbar__title">{title}</h1>
          </div>
          
          <div className="topbar__actions">
            <button 
              className="topbar__button topbar__button--notification"
              aria-label="Notifications"
            >
              <Bell size={20} />
            </button>
            <button 
              className="topbar__button topbar__button--theme"
              onClick={toggleDarkMode}
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>

        <div className="dashboard__content">
          {children}
        </div>
      </main>
    </div>
  );
}

export default DashboardLayout;