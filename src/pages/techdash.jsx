import { useState } from 'react';
import { useNavigate } from 'react-router';
import { 
  LayoutDashboard, 
  Clipboard, 
  MapPin, 
  Settings as SettingsIcon,
  Calendar as CalendarIcon,
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react';
import DashboardLayout from '../components/dashbordlayout';
import InterventionCard from '../components/InterventionCard';
import KpiCard from '../components/KpiCard';
import '../pages/ClientDashboard.css';

function TechnicianDashboard() {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);
  const [activeView, setActiveView] = useState('dashboard');

  const userInfo = {
    name: 'Ahmed Trabelsi',
    role: 'Technicien',
    initials: 'AT'
  };

  const menuItems = [
    {
      icon: <LayoutDashboard size={20} />,
      label: 'Tableau de bord',
      active: activeView === 'dashboard',
      onClick: () => setActiveView('dashboard')
    },
    {
      icon: <CalendarIcon size={20} />,
      label: 'Planning',
      active: activeView === 'planning',
      onClick: () => setActiveView('planning')
    },
    {
      icon: <Clipboard size={20} />,
      label: 'Interventions',
      active: activeView === 'interventions',
      onClick: () => setActiveView('interventions')
    },
    {
      icon: <MapPin size={20} />,
      label: 'Itinéraire',
      active: activeView === 'route',
      onClick: () => setActiveView('route')
    },
    {
      icon: <SettingsIcon size={20} />,
      label: 'Paramètres',
      active: activeView === 'settings',
      onClick: () => setActiveView('settings')
    }
  ];

  const todayInterventions = [
    {
      id: 'INT-2024-012',
      title: 'Installation ADSL',
      status: 'in-progress',
      date: 'Aujourd\'hui',
      time: '10:00 - 12:00',
      address: '25 Avenue Habib Bourguiba, Tunis',
      technician: 'Ahmed Trabelsi'
    },
    {
      id: 'INT-2024-013',
      title: 'Réparation Fibre Optique',
      status: 'pending',
      date: 'Aujourd\'hui',
      time: '14:00 - 16:00',
      address: '12 Rue de la Liberté, Sfax',
      technician: 'Ahmed Trabelsi'
    },
    {
      id: 'INT-2024-014',
      title: 'Maintenance Réseau',
      status: 'pending',
      date: 'Aujourd\'hui',
      time: '16:00 - 18:00',
      address: '45 Boulevard du 7 Novembre, Sousse',
      technician: 'Ahmed Trabelsi'
    }
  ];

  return (
    <DashboardLayout
      title="Tableau de bord Technicien"
      menuItems={menuItems}
      userInfo={userInfo}
      darkMode={darkMode}
      setDarkMode={setDarkMode}
    >
      <div className="client-dashboard">
        <div className="dashboard-welcome">
          <div className="dashboard-welcome__content">
            <h2>Planning du jour 📋</h2>
            <p>Vendredi 3 Avril 2026 - {todayInterventions.length} interventions programmées</p>
          </div>
        </div>

        <div className="stats-grid">
          <KpiCard
            icon={<Clock size={24} />}
            value={todayInterventions.filter(i => i.status === 'pending').length}
            label="À faire aujourd'hui"
            variant="warning"
          />
          <KpiCard
            icon={<AlertCircle size={24} />}
            value={todayInterventions.filter(i => i.status === 'in-progress').length}
            label="En cours"
            variant="info"
          />
          <KpiCard
            icon={<CheckCircle size={24} />}
            value={15}
            label="Terminées ce mois"
            variant="success"
          />
          <KpiCard
            icon={<CalendarIcon size={24} />}
            value={8}
            label="Interventions demain"
            variant="primary"
          />
        </div>

        <div className="dashboard-section">
          <div className="dashboard-section__header">
            <h2 className="dashboard-section__title">Interventions du jour</h2>
          </div>

          <div className="interventions-grid">
            {todayInterventions.map(intervention => (
              <InterventionCard
                key={intervention.id}
                intervention={intervention}
                showButton={true}
                buttonText={intervention.status === 'in-progress' ? 'Terminer' : 'Démarrer'}
                onButtonClick={() => console.log('Update status', intervention.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default TechnicianDashboard;