import { EarthquakeFeature } from '../types/earthquake';

export const getMagnitudeColor = (magnitude: number): string => {
  if (magnitude >= 7) return '#dc2626'; // Red - Major
  if (magnitude >= 6) return '#ea580c'; // Orange - Strong
  if (magnitude >= 5) return '#d97706'; // Amber - Moderate
  if (magnitude >= 4) return '#ca8a04'; // Yellow - Light
  if (magnitude >= 3) return '#65a30d'; // Green - Minor
  return '#16a34a'; // Green - Micro
};

export const getMagnitudeLabel = (magnitude: number): string => {
  if (magnitude >= 7) return 'Major';
  if (magnitude >= 6) return 'Strong';
  if (magnitude >= 5) return 'Moderate';
  if (magnitude >= 4) return 'Light';
  if (magnitude >= 3) return 'Minor';
  return 'Micro';
};

export const formatTime = (timestamp: number): string => {
  return new Date(timestamp).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZoneName: 'short'
  });
};

export const calculateDepthCategory = (depth: number): string => {
  if (depth <= 70) return 'Shallow';
  if (depth <= 300) return 'Intermediate';
  return 'Deep';
};

export const getMarkerSize = (magnitude: number): number => {
  const baseSize = 6;
  const scaleFactor = 4;
  return Math.max(baseSize, magnitude * scaleFactor);
};

export const filterEarthquakes = (
  earthquakes: EarthquakeFeature[],
  minMag: number,
  maxMag: number,
  timeRange: string
): EarthquakeFeature[] => {
  const now = Date.now();
  const timeLimit = timeRange === 'hour' ? 60 * 60 * 1000 : 
                   timeRange === 'day' ? 24 * 60 * 60 * 1000 : 
                   7 * 24 * 60 * 60 * 1000;

  return earthquakes.filter(earthquake => {
    const mag = earthquake.properties.mag || 0;
    const time = earthquake.properties.time;
    
    return mag >= minMag && 
           mag <= maxMag && 
           (now - time) <= timeLimit;
  });
};