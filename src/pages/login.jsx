import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Settings, LogIn, User, Wrench, Shield, UserCog, ArrowLeft } from 'lucide-react';
import './Auth.css';

function Login() {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState('client');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });

  const roles = [
    { id: 'client', label: 'Client', icon: <User size={22} /> },
    { id: 'technicien', label: 'Technicien', icon: <Wrench size={22} /> },
    { id: 'superviseur', label: 'Superviseur', icon: <UserCog size={22} /> },
    { id: 'admin', label: 'Admin', icon: <Shield size={22} /> }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock login - redirect based on role
    if (selectedRole === 'client') {
      navigate('/client');
    } else if (selectedRole === 'technicien') {
      navigate('/technicien');
    } else if (selectedRole === 'admin' || selectedRole === 'superviseur') {
      navigate('/admin');
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  return (
    <div className="auth-page">
      

      <div className="auth-container">
        <div className="auth-header">
          <div className="auth-logo">
            <div className="auth-logo-icon">
              <Settings size={28} />
            </div>
            <span className="auth-logo-text">SGIT</span>
          </div>
          <h1 className="auth-title">Connexion</h1>
          <p className="auth-subtitle">
            Bienvenue ! Connectez-vous pour accéder à votre espace
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Sélectionnez votre rôle</label>
            <div className="role-selector">
              {roles.map(role => (
                <div
                  key={role.id}
                  className={`role-option ${selectedRole === role.id ? 'active' : ''}`}
                  onClick={() => setSelectedRole(role.id)}
                >
                  <div className="role-option-icon">
                    {role.icon}
                  </div>
                  <div className="role-option-label">{role.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="email" className="form-label">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              className="form-input"
              placeholder="exemple@email.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">Mot de passe</label>
            <input
              type="password"
              id="password"
              name="password"
              className="form-input"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-checkbox-group">
            <input
              type="checkbox"
              id="rememberMe"
              name="rememberMe"
              className="form-checkbox"
              checked={formData.rememberMe}
              onChange={handleChange}
            />
            <label htmlFor="rememberMe" className="form-checkbox-label">
              Se souvenir de moi
            </label>
          </div>

          <button type="submit" className="form-button">
            <LogIn size={20} />
            Se connecter
          </button>
        </form>

        <div className="auth-footer">

        </div>
      </div>
    </div>
  );
}

export default Login;