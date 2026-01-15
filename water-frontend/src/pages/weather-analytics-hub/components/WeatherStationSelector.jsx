import React, { useState } from 'react';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';


const WeatherStationSelector = ({ onStationChange, onForecastRangeChange, onComparisonModeChange }) => {
  const [selectedStation, setSelectedStation] = useState('pune-central');
  const [forecastRange, setForecastRange] = useState('7');
  const [comparisonMode, setComparisonMode] = useState('current');

  const weatherStations = [
    { value: 'pune-central', label: 'Pune Central Station' },
    { value: 'nashik-main', label: 'Nashik Main Station' },
    { value: 'aurangabad-east', label: 'Aurangabad East Station' },
    { value: 'nagpur-west', label: 'Nagpur West Station' },
    { value: 'kolhapur-south', label: 'Kolhapur South Station' },
    { value: 'solapur-north', label: 'Solapur North Station' },
    { value: 'ahmednagar-central', label: 'Ahmednagar Central Station' },
    { value: 'satara-main', label: 'Satara Main Station' }
  ];

  const forecastRangeOptions = [
    { value: '3', label: '3 Days' },
    { value: '7', label: '7 Days' },
    { value: '14', label: '14 Days' }
  ];

  const comparisonModeOptions = [
    { value: 'current', label: 'Current Data' },
    { value: 'historical', label: 'vs Historical' }
  ];

  const handleStationChange = (value) => {
    setSelectedStation(value);
    onStationChange?.(value);
  };

  const handleForecastRangeChange = (value) => {
    setForecastRange(value);
    onForecastRangeChange?.(value);
  };

  const handleComparisonModeChange = (value) => {
    setComparisonMode(value);
    onComparisonModeChange?.(value);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 items-end">
        <div className="lg:col-span-2">
          <Select
            label="Weather Station"
            options={weatherStations}
            value={selectedStation}
            onChange={handleStationChange}
            searchable
            className="w-full"
          />
        </div>
        
        <div>
          <Select
            label="Forecast Range"
            options={forecastRangeOptions}
            value={forecastRange}
            onChange={handleForecastRangeChange}
            className="w-full"
          />
        </div>
        
        <div>
          <Select
            label="Comparison Mode"
            options={comparisonModeOptions}
            value={comparisonMode}
            onChange={handleComparisonModeChange}
            className="w-full"
          />
        </div>
      </div>
      
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            <span>Live Data</span>
          </div>
          <span>•</span>
          <span>Last Updated: 10:07 AM</span>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" iconName="RefreshCw" iconPosition="left">
            Refresh
          </Button>
          <Button variant="outline" size="sm" iconName="Download" iconPosition="left">
            Export
          </Button>
        </div>
      </div>
    </div>
  );
};

export default WeatherStationSelector;