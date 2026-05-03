import { TrendingUp, TrendingDown } from 'lucide-react';
import './KpiCard.css';

function KpiCard({ icon, value, label, trend, trendValue, description, variant = 'primary' }) {
  return (
    <div className={`kpi-card kpi-card--${variant}`}>
      <div className="kpi-card__header">
        <div className="kpi-card__icon">
          {icon}
        </div>
        {trend && (
          <div className={`kpi-card__trend kpi-card__trend--${trend}`}>
            {trend === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            {trendValue}
          </div>
        )}
      </div>
      
      <div className="kpi-card__body">
        <div className="kpi-card__value">{value}</div>
        <div className="kpi-card__label">{label}</div>
      </div>
      
      {description && (
        <div className="kpi-card__footer">
          {description}
        </div>
      )}
    </div>
  );
}

export default KpiCard;