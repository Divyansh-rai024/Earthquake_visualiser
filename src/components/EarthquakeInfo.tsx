import React from 'react';
import { MapPin, Clock, Layers, ExternalLink, Zap } from 'lucide-react';
import { EarthquakeFeature } from '../types/earthquake';
import { formatTime, getMagnitudeLabel, calculateDepthCategory } from '../utils/earthquakeUtils';

interface EarthquakeInfoProps {
  earthquake: EarthquakeFeature | null;
  onClose: () => void;
}

export const EarthquakeInfo: React.FC<EarthquakeInfoProps> = ({ earthquake, onClose }) => {
  if (!earthquake) return null;

  const { properties, geometry } = earthquake;
  const [longitude, latitude, depth] = geometry.coordinates;

  return (
    <div className="absolute top-4 right-4 w-80 bg-white rounded-lg shadow-xl border border-gray-200 z-[1000] max-h-[calc(100vh-2rem)] overflow-y-auto">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-900 leading-tight">
            {properties.title}
          </h3>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors flex-shrink-0 ml-2"
          >
            <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 p-3 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <Zap className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-900">Magnitude</span>
              </div>
              <p className="text-2xl font-bold text-blue-700">
                {properties.mag?.toFixed(1) || 'N/A'}
              </p>
              <p className="text-sm text-blue-600">
                {getMagnitudeLabel(properties.mag || 0)}
              </p>
            </div>

            <div className="bg-orange-50 p-3 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <Layers className="w-4 h-4 text-orange-600" />
                <span className="text-sm font-medium text-orange-900">Depth</span>
              </div>
              <p className="text-2xl font-bold text-orange-700">
                {depth?.toFixed(1) || 'N/A'} km
              </p>
              <p className="text-sm text-orange-600">
                {calculateDepthCategory(depth || 0)}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-gray-900">Location</p>
                <p className="text-sm text-gray-600">{properties.place}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {latitude?.toFixed(3)}°, {longitude?.toFixed(3)}°
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-gray-900">Time</p>
                <p className="text-sm text-gray-600">
                  {formatTime(properties.time)}
                </p>
                <p className="text-xs text-gray-500">
                  Updated: {formatTime(properties.updated)}
                </p>
              </div>
            </div>
          </div>

          {properties.tsunami === 1 && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-sm font-medium text-red-800">
                ⚠️ Tsunami Warning Issued
              </p>
            </div>
          )}

          <div className="pt-2 border-t border-gray-200">
            <a
              href={properties.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              View Full USGS Report
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};