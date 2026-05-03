import './StatusBadge.css';

function StatusBadge({ status }) {
  const getStatusText = (status) => {
    switch (status) {
      case 'pending':
        return 'En attente';
      case 'in-progress':
        return 'En cours';
      case 'completed':
        return 'Terminé';
      case 'cancelled':
        return 'Annulé';
      default:
        return status;
    }
  };

  return (
    <span className={`status-badge status-badge--${status}`}>
      <span className="status-badge__dot"></span>
      {getStatusText(status)}
    </span>
  );
}

export default StatusBadge;
