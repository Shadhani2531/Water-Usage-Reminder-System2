import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import GlobalFilterBar from '../../components/ui/GlobalFilterBar';
import WeatherStationSelector from './components/WeatherStationSelector';
import WeatherMetricsStrip from './components/WeatherMetricsStrip';
import WeatherTrendsChart from './components/WeatherTrendsChart';
import WeatherAlertsPanel from './components/WeatherAlertsPanel';
import IrrigationRecommendationEngine from './components/IrrigationRecommendationEngine';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const WeatherAnalyticsHub = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [selectedStation, setSelectedStation] = useState('pune-central');
  const [forecastRange, setForecastRange] = useState('7');
  const [comparisonMode, setComparisonMode] = useState('current');
  const [filters, setFilters] = useState({});
  const [connectionStatus, setConnectionStatus] = useState('connected');
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Load language preference on component mount
  useEffect(() => {
    const savedLanguage = localStorage.getItem('preferred-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdated(new Date());
    }, 15 * 60 * 1000); // 15 minutes

    return () => clearInterval(interval);
  }, []);

  const handleStationChange = (station) => {
    setSelectedStation(station);
  };

  const handleForecastRangeChange = (range) => {
    setForecastRange(range);
  };

  const handleComparisonModeChange = (mode) => {
    setComparisonMode(mode);
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const getConnectionStatusColor = () => {
    switch (connectionStatus) {
      case 'connected': return 'text-green-600';
      case 'disconnected': return 'text-red-600';
      case 'reconnecting': return 'text-orange-600';
      default: return 'text-gray-600';
    }
  };

  const getConnectionStatusIcon = () => {
    switch (connectionStatus) {
      case 'connected': return 'Wifi';
      case 'disconnected': return 'WifiOff';
      case 'reconnecting': return 'RotateCw';
      default: return 'Wifi';
    }
  };

  const formatLastUpdated = (date) => {
    return date?.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        <GlobalFilterBar onFiltersChange={handleFiltersChange} />
        
        <div className="container mx-auto px-6 py-6">
          {/* Page Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
            <div>
              <h1 className="text-2xl lg:text-3xl font-heading font-bold text-foreground mb-2">
                Weather Analytics Hub
              </h1>
              <p className="text-muted-foreground">
                Comprehensive weather-driven irrigation insights and predictive modeling for optimal crop management
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 mt-4 lg:mt-0">
              {/* Connection Status */}
              <div className="flex items-center space-x-2 text-sm">
                <Icon 
                  name={getConnectionStatusIcon()} 
                  size={16} 
                  className={getConnectionStatusColor()}
                />
                <span className={getConnectionStatusColor()}>
                  {connectionStatus === 'connected' ? 'Live Data' : 
                   connectionStatus === 'reconnecting' ? 'Reconnecting...' : 'Offline'}
                </span>
                <span className="text-muted-foreground">•</span>
                <span className="text-muted-foreground">
                  Updated: {formatLastUpdated(lastUpdated)}
                </span>
              </div>
              
              {/* Quick Actions */}
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" iconName="Download" iconPosition="left">
                  Export Report
                </Button>
                <Button variant="default" size="sm" iconName="Settings" iconPosition="left">
                  Configure
                </Button>
              </div>
            </div>
          </div>

          {/* Weather Station Selector */}
          <WeatherStationSelector
            onStationChange={handleStationChange}
            onForecastRangeChange={handleForecastRangeChange}
            onComparisonModeChange={handleComparisonModeChange}
          />

          {/* Weather Metrics Strip */}
          <WeatherMetricsStrip />

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 mb-6">
            {/* Weather Trends Chart - Takes 3 columns on XL screens */}
            <div className="xl:col-span-3">
              <WeatherTrendsChart />
            </div>
            
            {/* Weather Alerts Panel - Takes 1 column on XL screens */}
            <div className="xl:col-span-1">
              <WeatherAlertsPanel />
            </div>
          </div>

          {/* Irrigation Recommendation Engine - Full Width */}
          <IrrigationRecommendationEngine />

          {/* Additional Insights Section */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Weather Pattern Analysis */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-blue-50 rounded-lg">
                  <Icon name="TrendingUp" size={20} className="text-blue-600" />
                </div>
                <div>
                  <h3 className="font-heading font-medium text-foreground">Pattern Analysis</h3>
                  <p className="text-sm text-muted-foreground">7-day weather trends</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Temperature Trend</span>
                  <div className="flex items-center space-x-1">
                    <Icon name="TrendingUp" size={14} className="text-green-600" />
                    <span className="text-sm font-medium text-green-600">+2.3°C</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Humidity Pattern</span>
                  <div className="flex items-center space-x-1">
                    <Icon name="TrendingDown" size={14} className="text-red-600" />
                    <span className="text-sm font-medium text-red-600">-8%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Rainfall Forecast</span>
                  <div className="flex items-center space-x-1">
                    <Icon name="TrendingUp" size={14} className="text-blue-600" />
                    <span className="text-sm font-medium text-blue-600">+12mm</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Irrigation Efficiency */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-green-50 rounded-lg">
                  <Icon name="Droplets" size={20} className="text-green-600" />
                </div>
                <div>
                  <h3 className="font-heading font-medium text-foreground">Irrigation Efficiency</h3>
                  <p className="text-sm text-muted-foreground">Water usage optimization</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Water Saved Today</span>
                  <span className="text-sm font-medium text-green-600">5,500L</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Efficiency Rate</span>
                  <span className="text-sm font-medium text-foreground">94%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Farms Optimized</span>
                  <span className="text-sm font-medium text-foreground">657</span>
                </div>
              </div>
            </div>

            {/* Crop Health Index */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Icon name="Sprout" size={20} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-heading font-medium text-foreground">Crop Health Index</h3>
                  <p className="text-sm text-muted-foreground">Weather impact assessment</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Overall Health</span>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm font-medium text-green-600">Excellent</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Risk Level</span>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <span className="text-sm font-medium text-orange-600">Low</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Yield Prediction</span>
                  <span className="text-sm font-medium text-green-600">+11%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default WeatherAnalyticsHub;