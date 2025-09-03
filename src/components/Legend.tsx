import React from 'react';
import { X } from 'lucide-react';
import { getMagnitudeColor, getMagnitudeLabel } from '../utils/earthquakeUtils';

interface LegendProps {
  onClose: () => void;
}

export const Legend: React.FC<LegendProps> = ({ onClose }) => {
  const magnitudeRanges = [
    { min: 0, max: 3, mag: 2 },
    { min: 3, max: 4, mag: 3.5 },
    { min: 4, max: 5, mag: 4.5 },
    { min: 5, max: 6, mag: 5.5 },
    { min: 6, max: 7, mag: 6.5 },
    { min: 7, max: 10, mag: 7.5 },
  ];

  return (
    <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-xl border border-gray-200 z-[1000] p-4">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-sm font-semibold text-gray-900">Magnitude Scale</h4>
        <button
          onClick={onClose}
          className="p-1 hover:bg-gray-100 rounded-full transition-colors"
        >
          <X className="w-4 h-4 text-gray-400" />
        </button>
      </div>
      <div className="space-y-2">
        {magnitudeRanges.map((range) => (
          <div key={range.mag} className="flex items-center gap-3">
            <div
              className="w-4 h-4 rounded-full border-2 border-white"
              style={{ backgroundColor: getMagnitudeColor(range.mag) }}
            />
            <span className="text-sm text-gray-700">
              {range.min}+ - {getMagnitudeLabel(range.mag)}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-3 pt-3 border-t border-gray-200">
        <p className="text-xs text-gray-500">
          Data source: USGS Earthquake Hazards Program
        </p>
      </div>
    </div>
  );
};