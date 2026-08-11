'use client';

import { useState } from 'react';
import { MapPin, Loader2 } from 'lucide-react';

export default function GeolocationButton({ onLocationFetched }) {
  const [loading, setLoading] = useState(false);
  const [locationText, setLocationText] = useState('');

  const getLocation = () => {
    setLoading(true);
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const coordsStr = `Lat: ${latitude.toFixed(4)}, Long: ${longitude.toFixed(4)}`;
        setLocationText(coordsStr);
        if (onLocationFetched) onLocationFetched({ latitude, longitude });
        setLoading(false);
      },
      (error) => {
        console.error(error);
        alert('Unable to retrieve location.');
        setLoading(false);
      }
    );
  };

  return (
    <div className="flex items-center gap-3 my-2">
      <button
        onClick={getLocation}
        disabled={loading}
        className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition font-medium text-sm disabled:opacity-50"
      >
        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <MapPin className="w-4 h-4" />}
        {loading ? 'Detecting Location...' : 'Auto-Detect Farm Location'}
      </button>
      {locationText && <span className="text-xs text-gray-600 font-mono">{locationText}</span>}
    </div>
  );
}