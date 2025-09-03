import React from 'react';
import { CircleMarker, Popup } from 'react-leaflet';
import { EarthquakeFeature } from '../types/earthquake';
import { getMagnitudeColor, getMarkerSize, formatTime, getMagnitudeLabel } from '../utils/earthquakeUtils';

interface EarthquakeMarkerProps {
  earthquake: EarthquakeFeature;
  onSelect: (earthquake: EarthquakeFeature) => void;
}

export const EarthquakeMarker: React.FC<EarthquakeMarkerProps> = ({ earthquake, onSelect }) => {
  const { properties, geometry } = earthquake;
  const [longitude, latitude, depth] = geometry.coordinates;
  const magnitude = properties.mag || 0;

  return (
    <CircleMarker
      center={[latitude, longitude]}
      radius={getMarkerSize(magnitude)}
      pathOptions={{
        color: '#ffffff',
        weight: 2,
        fillColor: getMagnitudeColor(magnitude),
        fillOpacity: 0.8,
      }}
      eventHandlers={{
        click: () => onSelect(earthquake),
      }}
    >
      <Popup>
        <div className="text-center min-w-[200px]">
          <h4 className="font-bold text-gray-900 mb-2">{properties.title}</h4>
          <div className="space-y-1 text-sm">
            <p><strong>Magnitude:</strong> {magnitude.toFixed(1)} ({getMagnitudeLabel(magnitude)})</p>
            <p><strong>Depth:</strong> {depth?.toFixed(1)} km</p>
            <p><strong>Time:</strong> {formatTime(properties.time)}</p>
            <button
              onClick={() => onSelect(earthquake)}
              className="mt-3 px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors"
            >
              View Details
            </button>
          </div>
        </div>
      </Popup>
    </CircleMarker>
  );
};