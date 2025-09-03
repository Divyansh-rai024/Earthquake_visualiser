import React, { useState, useMemo } from 'react';
import { Sliders } from 'lucide-react';
import { Header } from './components/Header';
import { Map } from './components/Map';
import { FilterPanel } from './components/FilterPanel';
import { Legend } from './components/Legend';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';
import { useEarthquakeData } from './hooks/useEarthquakeData';
import { filterEarthquakes } from './utils/earthquakeUtils';
import { FilterOptions } from './types/earthquake';

function App() {
  const { earthquakes, loading, error, lastUpdated, refetch } = useEarthquakeData();
  
  const [showLegend, setShowLegend] = useState(true);
  const [showFilters, setShowFilters] = useState(true);
  
  const [filters, setFilters] = useState<FilterOptions>({
    minMagnitude: 0,
    maxMagnitude: 9,
    timeRange: 'day'
  });

  const filteredEarthquakes = useMemo(() => {
    return filterEarthquakes(
      earthquakes,
      filters.minMagnitude,
      filters.maxMagnitude,
      filters.timeRange
    );
  }, [earthquakes, filters]);

  const handleFiltersChange = (newFilters: FilterOptions) => {
    setFilters(newFilters);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <Header />
      
      <main className="flex-1 relative">
        {loading ? (
          <div className="flex items-center justify-center h-full">
            <LoadingSpinner />
          </div>
        ) : error ? (
          <div className="flex items-center justify-center h-full p-4">
            <ErrorMessage message={error} onRetry={refetch} />
          </div>
        ) : (
          <>
            <Map earthquakes={filteredEarthquakes} />
            
            {showFilters && (
              <FilterPanel
                filters={filters}
                onFiltersChange={handleFiltersChange}
                onRefresh={refetch}
                earthquakeCount={filteredEarthquakes.length}
                isLoading={loading}
                lastUpdated={lastUpdated}
                onClose={() => setShowFilters(false)}
              />
            )}
            
            {showLegend && (
              <Legend onClose={() => setShowLegend(false)} />
            )}
            
            {/* Toggle Buttons */}
            <div className="absolute top-4 right-4 flex flex-col gap-2 z-[1000]">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="p-3 bg-white rounded-lg shadow-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                title={showFilters ? "Hide Filters" : "Show Filters"}
              >
                <Sliders className="w-5 h-5 text-gray-600" />
              </button>
              <button
                onClick={() => setShowLegend(!showLegend)}
                className="p-3 bg-white rounded-lg shadow-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                title={showLegend ? "Hide Legend" : "Show Legend"}
              >
                <div className="w-5 h-5 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500"></div>
                </div>
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default App;