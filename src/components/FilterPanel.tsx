import React from 'react';
import { Sliders, RefreshCw, Filter } from 'lucide-react';
import { FilterOptions } from '../types/earthquake';

interface FilterPanelProps {
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
  onRefresh: () => void;
  earthquakeCount: number;
  isLoading: boolean;
  lastUpdated: Date | null;
  onClose: () => void;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({
  filters,
  onFiltersChange,
  onRefresh,
  earthquakeCount,
  isLoading,
  lastUpdated,
  onClose
}) => {
  return (
    <div className="absolute top-4 left-4 bg-white rounded-lg shadow-xl border border-gray-200 z-[1000] w-80">
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-600" />
            <h3 className="text-lg font-semibold text-gray-900">Earthquake Filters</h3>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={onRefresh}
              disabled={isLoading}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 text-gray-600 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Magnitude Range
            </label>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-gray-500">Minimum: {filters.minMagnitude}</label>
                <input
                  type="range"
                  min="0"
                  max="9"
                  step="0.1"
                  value={filters.minMagnitude}
                  onChange={(e) => onFiltersChange({
                    ...filters,
                    minMagnitude: parseFloat(e.target.value)
                  })}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500">Maximum: {filters.maxMagnitude}</label>
                <input
                  type="range"
                  min="0"
                  max="9"
                  step="0.1"
                  value={filters.maxMagnitude}
                  onChange={(e) => onFiltersChange({
                    ...filters,
                    maxMagnitude: parseFloat(e.target.value)
                  })}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Time Range
            </label>
            <select
              value={filters.timeRange}
              onChange={(e) => onFiltersChange({
                ...filters,
                timeRange: e.target.value as 'hour' | 'day' | 'week'
              })}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="hour">Past Hour</option>
              <option value="day">Past Day</option>
              <option value="week">Past Week</option>
            </select>
          </div>

          <div className="pt-4 border-t border-gray-200">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Earthquakes shown:</span>
              <span className="font-semibold text-gray-900">{earthquakeCount}</span>
            </div>
            {lastUpdated && (
              <p className="text-xs text-gray-500 mt-1">
                Last updated: {lastUpdated.toLocaleTimeString()}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};