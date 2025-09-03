import React, { useState } from 'react';
import { MapContainer, TileLayer } from 'react-leaflet';
import { EarthquakeFeature } from '../types/earthquake';
import { EarthquakeMarker } from './EarthquakeMarker';
import { EarthquakeInfo } from './EarthquakeInfo';
import 'leaflet/dist/leaflet.css';

interface MapProps {
  earthquakes: EarthquakeFeature[];
}

export const Map: React.FC<MapProps> = ({ earthquakes }) => {
  const [selectedEarthquake, setSelectedEarthquake] = useState<EarthquakeFeature | null>(null);

  const handleMarkerSelect = (earthquake: EarthquakeFeature) => {
    setSelectedEarthquake(earthquake);
  };

  const handleCloseInfo = () => {
    setSelectedEarthquake(null);
  };

  return (
    <div className="relative w-full h-full">
      <MapContainer
        center={[20, 0]}
        zoom={2}
        className="w-full h-full"
        style={{ background: '#e0f2fe' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {earthquakes.map((earthquake) => (
          <EarthquakeMarker
            key={earthquake.id}
            earthquake={earthquake}
            onSelect={handleMarkerSelect}
          />
        ))}
      </MapContainer>

      <EarthquakeInfo
        earthquake={selectedEarthquake}
        onClose={handleCloseInfo}
      />
    </div>
  );
};