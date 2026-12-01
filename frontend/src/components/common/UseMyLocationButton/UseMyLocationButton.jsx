import React, { useState } from 'react';
import { detectCurrentLocation } from '../../../utils/geolocation';

/**
 * "Use my current location" button.
 * Calls onDetected({ country, state, district, city, localArea, latitude, longitude, accuracy, approximate })
 * once the browser location has been found and matched to our state/district names.
 */
const UseMyLocationButton = ({ onDetected, className = '', label = 'Use my current location' }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [note, setNote] = useState('');

  const handleClick = async () => {
    setLoading(true);
    setError('');
    setNote('');
    try {
      const loc = await detectCurrentLocation();
      onDetected?.(loc);
      if (loc.approximate) {
        const km = Math.max(1, Math.round((loc.accuracy || 0) / 1000));
        setNote(`Your device gave only an approximate position (about ${km} km). Please check the fields below and correct them if needed. A phone with GPS is more accurate.`);
      } else {
        setNote('Location detected. Please check the fields below.');
      }
    } catch (e) {
      setError(e?.message || 'Could not detect your location.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={className}>
      <button
        type="button"
        onClick={handleClick}
        disabled={loading}
        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[var(--border-primary)] bg-[var(--bg-surface)] text-xs sm:text-sm font-bold text-[var(--text-primary)] hover:border-[var(--button-primary)] transition-colors disabled:opacity-60 cursor-pointer"
      >
        <span aria-hidden="true">{loading ? '⏳' : '📍'}</span>
        {loading ? 'Detecting your location…' : label}
      </button>
      {note && !error && <p className="text-[11px] text-[var(--text-secondary)] mt-1">{note}</p>}
      {error && <p role="alert" className="text-[11px] text-[var(--error)] mt-1">{error}</p>}
    </div>
  );
};

export default UseMyLocationButton;
