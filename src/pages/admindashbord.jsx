import { useState } from 'react';
import DashboardLayout from '../components/dashbordlayout';
import KpiCard from '../components/KpiCard';
import StatusBadge from '../components/statutBadge';

import {
  LayoutDashboard,
  Briefcase,
  Users,
  DollarSign,
  Settings,
  Eye,
  Edit,
  Trash2,
  TrendingUp,
  Calendar
} from 'lucide-react';

import './AdminDashboard.css';
import '../pages/ClientDashboard.css';

function AdminDashboard() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeView, setActiveView] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');

  const userInfo = {
    name: 'Administrateur',
    role: 'Admin',
    initials: 'AD'
  };

  const menuItems = [
    {
      icon: <LayoutDashboard size={20} />,
      label: 'Tableau de bord',
      active: activeView === 'dashboard',
      onClick: () => setActiveView('dashboard')
    },
    {
      icon: <Briefcase size={20} />,
      label: 'Interventions',
      active: activeView === 'interventions',
      onClick: () => setActiveView('interventions')
    },
    {
      icon: <Users size={20} />,
      label: 'Utilisateurs',
      active: activeView === 'users',
      onClick: () => setActiveView('users')
    },
    {
      icon: <DollarSign size={20} />,
      label: 'Paiements',
      active: activeView === 'payments',
      onClick: () => setActiveView('payments')
    },
    {
      icon: <Settings size={20} />,
      label: 'Paramètres',
      active: activeView === 'settings',
      onClick: () => setActiveView('settings')
    }
  ];

  const recentInterventions = [
    {
      id: 'INT-2024-045',
      client: 'Mohamed Ben Ahmed',
      service: 'Installation ADSL',
      date: '03/04/2026',
      status: 'in-progress',
      technician: 'Ahmed Trabelsi',
      price: '120 TND'
    }
  ];

  const filteredInterventions = recentInterventions.filter(i =>
    i.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
    i.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <DashboardLayout
      title="Tableau de bord Admin"
      menuItems={menuItems}
      userInfo={userInfo}
      darkMode={darkMode}
      setDarkMode={setDarkMode}
    >
      <div className="admin-dashboard">

        {/* KPIs */}
        <div className="stats-grid">
          <KpiCard icon={<TrendingUp size={24} />} value="15,420" label="Total interventions" />
          <KpiCard icon={<Users size={24} />} value="8,350" label="Clients actifs" />
          <KpiCard icon={<Calendar size={24} />} value="250" label="Techniciens" />
          <KpiCard icon={<DollarSign size={24} />} value="1.2M TND" label="Revenus" />
        </div>

        {/* Table */}
        <div className="data-table">
          <div className="data-table__header">
            <h3>Interventions récentes</h3>
            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Rechercher..."
            />
          </div>

          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Client</th>
                <th>Service</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredInterventions.map(i => (
                <tr key={i.id}>
                  <td>{i.id}</td>
                  <td>{i.client}</td>
                  <td>{i.service}</td>
                  <td><StatusBadge status={i.status} /></td>
                  <td className="flex gap-2">
                    <button><Eye size={16} /></button>
                    <button><Edit size={16} /></button>
                    <button><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </div>
    </DashboardLayout>
  );
}

export default AdminDashboard;