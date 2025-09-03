import { useState, useEffect } from 'react';
import { EarthquakeData, EarthquakeFeature } from '../types/earthquake';

interface UseEarthquakeDataResult {
  earthquakes: EarthquakeFeature[];
  loading: boolean;
  error: string | null;
  lastUpdated: Date | null;
  refetch: () => void;
}

export const useEarthquakeData = (): UseEarthquakeDataResult => {
  const [earthquakes, setEarthquakes] = useState<EarthquakeFeature[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchEarthquakes = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(
        'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson'
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data: EarthquakeData = await response.json();
      
      // Filter out earthquakes without valid coordinates or magnitude
      const validEarthquakes = data.features.filter(earthquake => {
        const coords = earthquake.geometry?.coordinates;
        const mag = earthquake.properties?.mag;
        return coords && coords.length >= 2 && mag !== null && mag !== undefined;
      });
      
      setEarthquakes(validEarthquakes);
      setLastUpdated(new Date());
    } catch (err) {
      console.error('Failed to fetch earthquake data:', err);
      setError(
        err instanceof Error 
          ? err.message 
          : 'Failed to load earthquake data. Please check your internet connection.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEarthquakes();
    
    // Auto-refresh every 5 minutes
    const interval = setInterval(fetchEarthquakes, 5 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, []);

  return {
    earthquakes,
    loading,
    error,
    lastUpdated,
    refetch: fetchEarthquakes
  };
};