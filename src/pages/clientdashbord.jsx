import { useState } from 'react';
import { useNavigate } from 'react-router';
import { 
  LayoutDashboard, 
  Calendar, 
  History, 
  Settings as SettingsIcon, 
  Plus,
  ArrowRight,
  ClipboardList,
  CheckCircle,
  Clock,
  XCircle
} from 'lucide-react';
import DashboardLayout from '../components/dashbordlayout';
import InterventionCard from '../components/InterventionCard';
import KpiCard from '../components/KpiCard';
import './ClientDashboard.css';

function ClientDashboard() {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);
  const [activeView, setActiveView] = useState('dashboard');

  const userInfo = {
    name: 'Mohamed Ben Ahmed',
    role: 'Client',
    initials: 'MA'
  };

  const menuItems = [
    {
      icon: <LayoutDashboard size={20} />,
      label: 'Tableau de bord',
      active: activeView === 'dashboard',
      onClick: () => setActiveView('dashboard')
    },
    {
      icon: <Calendar size={20} />,
      label: 'Réserver',
      active: activeView === 'booking',
      onClick: () => navigate('/booking')
    },
    {
      icon: <History size={20} />,
      label: 'Historique',
      active: activeView === 'history',
      onClick: () => setActiveView('history')
    },
    {
      icon: <SettingsIcon size={20} />,
      label: 'Paramètres',
      active: activeView === 'settings',
      onClick: () => setActiveView('settings')
    }
  ];

  const interventions = [
    {
      id: 'INT-2024-001',
      title: 'Installation ADSL',
      status: 'pending',
      date: '15 Avril 2026',
      time: '10:00 - 12:00',
      address: '25 Avenue Habib Bourguiba, Tunis',
      price: 120,
      technician: null
    },
    {
      id: 'INT-2024-002',
      title: 'Réparation Fibre Optique',
      status: 'in-progress',
      date: '12 Avril 2026',
      time: '14:00 - 16:00',
      address: '12 Rue de la Liberté, Sfax',
      price: 80,
      technician: 'Ahmed Trabelsi'
    },
    {
      id: 'INT-2024-003',
      title: 'Maintenance Routeur',
      status: 'completed',
      date: '8 Avril 2026',
      time: '09:00 - 11:00',
      address: '45 Boulevard du 7 Novembre, Sousse',
      price: 60,
      technician: 'Fatma Bouazizi'
    }
  ];

  return (
    <DashboardLayout
      title="Tableau de bord"
      menuItems={menuItems}
      userInfo={userInfo}
      darkMode={darkMode}
      setDarkMode={setDarkMode}
    >
      <div className="client-dashboard">
        <div className="dashboard-welcome">
          <div className="dashboard-welcome__content">
            <h2>Bienvenue, {userInfo.name} 👋</h2>
            <p>Gérez vos interventions techniques en toute simplicité</p>
          </div>
          <button 
            className="dashboard-welcome__button"
            onClick={() => navigate('/booking')}
          >
            <Plus size={20} />
            Nouvelle intervention
          </button>
        </div>

        <div className="stats-grid">
          <KpiCard
            icon={<ClipboardList size={24} />}
            value={interventions.length}
            label="Interventions actives"
            variant="primary"
          />
          <KpiCard
            icon={<Clock size={24} />}
            value={interventions.filter(i => i.status === 'pending').length}
            label="En attente"
            variant="warning"
          />
          <KpiCard
            icon={<CheckCircle size={24} />}
            value={interventions.filter(i => i.status === 'completed').length}
            label="Terminées"
            variant="success"
          />
          <KpiCard
            icon={<XCircle size={24} />}
            value={0}
            label="Annulées"
            variant="info"
          />
        </div>

        <div className="dashboard-section">
          <div className="dashboard-section__header">
            <h2 className="dashboard-section__title">Mes interventions</h2>
            <a href="#" className="dashboard-section__link">
              Voir tout
              <ArrowRight size={16} />
            </a>
          </div>

          {interventions.length > 0 ? (
            <div className="interventions-grid">
              {interventions.map(intervention => (
                <InterventionCard
                  key={intervention.id}
                  intervention={intervention}
                  buttonText="Voir détails"
                  onButtonClick={() => console.log('View details', intervention.id)}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-state__icon">
                <ClipboardList size={36} />
              </div>
              <h3 className="empty-state__title">Aucune intervention</h3>
              <p className="empty-state__description">
                Vous n'avez pas encore d'interventions. Réservez-en une dès maintenant !
              </p>
              <button 
                className="empty-state__button"
                onClick={() => navigate('/booking')}
              >
                <Plus size={20} />
                Réserver une intervention
              </button>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

export default ClientDashboard;