import { Calendar, MapPin, User } from 'lucide-react';
import StatusBadge from './statutbadge.jsx';
import './InterventionCard.css';

function InterventionCard({ intervention, showButton = true, buttonText = 'Voir détails', onButtonClick }) {
  return (
    <div className="intervention-card">
      <div className="intervention-card__header">
        <div>
          <h3 className="intervention-card__title">{intervention.title}</h3>
          <p className="intervention-card__id">#{intervention.id}</p>
        </div>
        <StatusBadge status={intervention.status} />
      </div>

      <div className="intervention-card__body">
        <div className="intervention-card__info">
          <Calendar size={18} className="intervention-card__info-icon" />
          <span>{intervention.date} à {intervention.time}</span>
        </div>
        <div className="intervention-card__info">
          <MapPin size={18} className="intervention-card__info-icon" />
          <span>{intervention.address}</span>
        </div>
        {intervention.technician && (
          <div className="intervention-card__info">
            <User size={18} className="intervention-card__info-icon" />
            <span>{intervention.technician}</span>
          </div>
        )}
      </div>

      {showButton && (
        <div className="intervention-card__footer">
          {intervention.price && (
            <span className="intervention-card__price">{intervention.price} TND</span>
          )}
          <button 
            className="intervention-card__button"
            onClick={onButtonClick}
          >
            {buttonText}
          </button>
        </div>
      )}
    </div>
  );
}

export default InterventionCard;