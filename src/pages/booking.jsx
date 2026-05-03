import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  Wifi, 
  Wrench, 
  Shield, 
  Search,
  CheckCircle
} from 'lucide-react';
import './Booking.css';

function Booking() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    service: null,
    date: '',
    time: '',
    address: '',
    city: '',
    postalCode: '',
    phone: '',
    notes: '',
    paymentMethod: 'card'
  });

  const services = [
    {
      id: 'installation-adsl',
      name: 'Installation ADSL',
      icon: <Wifi size={28} />,
      price: 120
    },
    {
      id: 'reparation-fibre',
      name: 'Réparation Fibre',
      icon: <Wrench size={28} />,
      price: 80
    },
    {
      id: 'maintenance',
      name: 'Maintenance',
      icon: <Shield size={28} />,
      price: 60
    },
    {
      id: 'diagnostic',
      name: 'Diagnostic',
      icon: <Search size={28} />,
      price: 40
    }
  ];

  const timeSlots = [
    '08:00 - 10:00',
    '10:00 - 12:00',
    '12:00 - 14:00',
    '14:00 - 16:00',
    '16:00 - 18:00'
  ];

  const steps = [
    { number: 1, label: 'Service' },
    { number: 2, label: 'Date & Heure' },
    { number: 3, label: 'Adresse' },
    { number: 4, label: 'Confirmation' }
  ];

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      setCurrentStep(5); // Success
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.service !== null;
      case 2:
        return formData.date && formData.time;
      case 3:
        return formData.address && formData.city && formData.postalCode && formData.phone;
      case 4:
        return true;
      default:
        return false;
    }
  };

  const getProgressWidth = () => {
    return `${((currentStep - 1) / (steps.length - 1)) * 100}%`;
  };

  const getServicePrice = () => {
    const service = services.find(s => s.id === formData.service);
    return service ? service.price : 0;
  };

  if (currentStep === 5) {
    return (
      <div className="booking-page">
        <div className="booking-container">
          <div className="booking-card">
            <div className="success-message">
              <div className="success-message__icon">
                <CheckCircle size={48} />
              </div>
              <h1 className="success-message__title">
                Réservation confirmée !
              </h1>
              <p className="success-message__description">
                Votre intervention a été programmée avec succès. Vous recevrez 
                un email de confirmation avec tous les détails.<br />
                Un technicien vous contactera 24h avant l'intervention.
              </p>
              <div className="booking-actions" style={{ justifyContent: 'center' }}>
                <button 
                  className="booking-button booking-button--primary"
                  onClick={() => navigate('/client')}
                >
                  Retour au tableau de bord
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-page">
      <div className="booking-container">
        <div className="booking-header">
          <Link to="/client" className="booking-back">
            <ArrowLeft size={18} />
            Retour au tableau de bord
          </Link>
          <h1 className="booking-title">Réserver une intervention</h1>
          <p className="booking-subtitle">
            Complétez les étapes suivantes pour planifier votre intervention
          </p>
        </div>

        <div className="booking-progress">
          <div className="booking-progress__line" style={{ width: getProgressWidth() }} />
          {steps.map(step => (
            <div
              key={step.number}
              className={`booking-step ${
                step.number === currentStep ? 'active' : ''
              } ${step.number < currentStep ? 'completed' : ''}`}
            >
              <div className="booking-step__circle">
                {step.number < currentStep ? <Check size={20} /> : step.number}
              </div>
              <div className="booking-step__label">{step.label}</div>
            </div>
          ))}
        </div>

        <div className="booking-card">
          {/* Step 1: Service Selection */}
          {currentStep === 1 && (
            <>
              <h2 className="booking-card__title">Sélectionnez votre service</h2>
              <p className="booking-card__subtitle">
                Choisissez le type d'intervention dont vous avez besoin
              </p>
              <div className="service-grid">
                {services.map(service => (
                  <div
                    key={service.id}
                    className={`service-option ${
                      formData.service === service.id ? 'selected' : ''
                    }`}
                    onClick={() => setFormData({ ...formData, service: service.id })}
                  >
                    <div className="service-option__icon">{service.icon}</div>
                    <div className="service-option__name">{service.name}</div>
                    <div className="service-option__price">{service.price} TND</div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Step 2: Date & Time */}
          {currentStep === 2 && (
            <>
              <h2 className="booking-card__title">Choisissez la date et l'heure</h2>
              <p className="booking-card__subtitle">
                Sélectionnez un créneau disponible pour votre intervention
              </p>
              <div className="form-group">
                <label className="form-label">Date</label>
                <input
                  type="date"
                  className="form-input"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Créneau horaire</label>
                <div className="time-slots">
                  {timeSlots.map(slot => (
                    <div
                      key={slot}
                      className={`time-slot ${
                        formData.time === slot ? 'selected' : ''
                      }`}
                      onClick={() => setFormData({ ...formData, time: slot })}
                    >
                      {slot}
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Step 3: Address */}
          {currentStep === 3 && (
            <>
              <h2 className="booking-card__title">Adresse de l'intervention</h2>
              <p className="booking-card__subtitle">
                Indiquez l'adresse exacte où le technicien doit intervenir
              </p>
              <div className="form-group">
                <label className="form-label">Adresse complète</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="25 Avenue Habib Bourguiba"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Ville</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Tunis"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Code postal</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="1000"
                    value={formData.postalCode}
                    onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Téléphone</label>
                <input
                  type="tel"
                  className="form-input"
                  placeholder="+216 XX XXX XXX"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Instructions particulières (optionnel)</label>
                <textarea
                  className="form-input"
                  rows="3"
                  placeholder="Ajoutez des détails pour aider le technicien..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                />
              </div>
            </>
          )}

          {/* Step 4: Confirmation */}
          {currentStep === 4 && (
            <>
              <h2 className="booking-card__title">Confirmation et paiement</h2>
              <p className="booking-card__subtitle">
                Vérifiez les détails de votre réservation
              </p>
              <div className="booking-summary">
                <h3 className="booking-summary__title">Récapitulatif</h3>
                <div className="booking-summary__item">
                  <span className="booking-summary__label">Service</span>
                  <span className="booking-summary__value">
                    {services.find(s => s.id === formData.service)?.name}
                  </span>
                </div>
                <div className="booking-summary__item">
                  <span className="booking-summary__label">Date</span>
                  <span className="booking-summary__value">{formData.date}</span>
                </div>
                <div className="booking-summary__item">
                  <span className="booking-summary__label">Heure</span>
                  <span className="booking-summary__value">{formData.time}</span>
                </div>
                <div className="booking-summary__item">
                  <span className="booking-summary__label">Adresse</span>
                  <span className="booking-summary__value">
                    {formData.address}, {formData.city}
                  </span>
                </div>
                <div className="booking-summary__item">
                  <span className="booking-summary__label">Total</span>
                  <span className="booking-summary__value">{getServicePrice()} TND</span>
                </div>
              </div>
              <div className="form-group" style={{ marginTop: '1.5rem' }}>
                <label className="form-label">Mode de paiement</label>
                <select
                  className="form-select"
                  value={formData.paymentMethod}
                  onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                >
                  <option value="card">Carte bancaire</option>
                  <option value="cash">Espèces</option>
                  <option value="check">Chèque</option>
                </select>
              </div>
            </>
          )}

          <div className="booking-actions">
            {currentStep > 1 && (
              <button 
                className="booking-button booking-button--secondary"
                onClick={handleBack}
              >
                <ArrowLeft size={18} />
                Précédent
              </button>
            )}
            <button 
              className="booking-button booking-button--primary"
              onClick={handleNext}
              disabled={!canProceed()}
            >
              {currentStep === 4 ? 'Confirmer et payer' : 'Suivant'}
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Booking;