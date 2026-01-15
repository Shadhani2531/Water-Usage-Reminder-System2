import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const IoTSensorPlaceholder = () => {
  const [selectedSensor, setSelectedSensor] = useState('soil-moisture');

  const sensorTypes = [
    {
      id: 'soil-moisture',
      name: 'Soil Moisture',
      icon: 'Thermometer',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      unit: '%',
      description: 'Real-time soil moisture monitoring'
    },
    {
      id: 'weather-station',
      name: 'Weather Station',
      icon: 'CloudRain',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      unit: '°C',
      description: 'Temperature, humidity, rainfall data'
    },
    {
      id: 'flow-meter',
      name: 'Flow Meter',
      icon: 'Gauge',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      unit: 'L/min',
      description: 'Water flow rate monitoring'
    },
    {
      id: 'ph-sensor',
      name: 'pH Sensor',
      icon: 'Beaker',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      unit: 'pH',
      description: 'Soil pH level monitoring'
    }
  ];

  const mockSensorData = {
    'soil-moisture': [
      { location: 'Field A-1', value: 65, status: 'Optimal', lastUpdate: '2 min ago' },
      { location: 'Field A-2', value: 42, status: 'Low', lastUpdate: '3 min ago' },
      { location: 'Field B-1', value: 78, status: 'High', lastUpdate: '1 min ago' },
      { location: 'Field B-2', value: 58, status: 'Optimal', lastUpdate: '4 min ago' }
    ],
    'weather-station': [
      { location: 'Station 1', value: 28, status: 'Normal', lastUpdate: '5 min ago' },
      { location: 'Station 2', value: 32, status: 'High', lastUpdate: '2 min ago' },
      { location: 'Station 3', value: 25, status: 'Normal', lastUpdate: '3 min ago' },
      { location: 'Station 4', value: 30, status: 'Normal', lastUpdate: '1 min ago' }
    ],
    'flow-meter': [
      { location: 'Pump 1', value: 125, status: 'Active', lastUpdate: '1 min ago' },
      { location: 'Pump 2', value: 0, status: 'Inactive', lastUpdate: '15 min ago' },
      { location: 'Pump 3', value: 98, status: 'Active', lastUpdate: '2 min ago' },
      { location: 'Pump 4', value: 156, status: 'Active', lastUpdate: '1 min ago' }
    ],
    'ph-sensor': [
      { location: 'Zone A', value: 6.8, status: 'Optimal', lastUpdate: '10 min ago' },
      { location: 'Zone B', value: 7.2, status: 'Optimal', lastUpdate: '8 min ago' },
      { location: 'Zone C', value: 5.9, status: 'Acidic', lastUpdate: '12 min ago' },
      { location: 'Zone D', value: 7.5, status: 'Alkaline', lastUpdate: '6 min ago' }
    ]
  };

  const getStatusColor = (status) => {
    const colors = {
      'Optimal': 'text-green-600 bg-green-50 border-green-200',
      'Normal': 'text-blue-600 bg-blue-50 border-blue-200',
      'High': 'text-orange-600 bg-orange-50 border-orange-200',
      'Low': 'text-red-600 bg-red-50 border-red-200',
      'Active': 'text-green-600 bg-green-50 border-green-200',
      'Inactive': 'text-gray-600 bg-gray-50 border-gray-200',
      'Acidic': 'text-yellow-600 bg-yellow-50 border-yellow-200',
      'Alkaline': 'text-purple-600 bg-purple-50 border-purple-200'
    };
    return colors?.[status] || 'text-gray-600 bg-gray-50 border-gray-200';
  };

  const getCurrentSensor = () => {
    return sensorTypes?.find(sensor => sensor?.id === selectedSensor);
  };

  const getCurrentData = () => {
    return mockSensorData?.[selectedSensor] || [];
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">IoT Sensor Integration</h3>
          <p className="text-sm text-muted-foreground">Future-ready sensor data visualization</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1 text-xs text-muted-foreground">
            <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
            <span>Coming Soon</span>
          </div>
        </div>
      </div>
      {/* Sensor Type Selector */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {sensorTypes?.map((sensor) => (
          <button
            key={sensor?.id}
            onClick={() => setSelectedSensor(sensor?.id)}
            className={`
              p-4 rounded-lg border transition-all duration-200 hover:shadow-md
              ${selectedSensor === sensor?.id 
                ? 'border-primary bg-primary/5' :'border-border bg-card hover:bg-muted/50'}
            `}
          >
            <div className={`p-2 rounded-lg ${sensor?.bgColor} mb-2 w-fit`}>
              <Icon name={sensor?.icon} size={20} className={sensor?.color} />
            </div>
            <h4 className="font-medium text-foreground text-sm mb-1">{sensor?.name}</h4>
            <p className="text-xs text-muted-foreground">{sensor?.description}</p>
          </button>
        ))}
      </div>
      {/* Current Sensor Data */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-lg ${getCurrentSensor()?.bgColor}`}>
              <Icon name={getCurrentSensor()?.icon} size={20} className={getCurrentSensor()?.color} />
            </div>
            <div>
              <h4 className="font-semibold text-foreground">{getCurrentSensor()?.name} Readings</h4>
              <p className="text-sm text-muted-foreground">Live sensor data simulation</p>
            </div>
          </div>
          <Button variant="outline" size="sm" iconName="RefreshCw" iconPosition="left">
            Refresh
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {getCurrentData()?.map((reading, index) => (
            <div key={index} className="bg-muted/30 rounded-lg p-4 border border-border">
              <div className="flex items-center justify-between mb-3">
                <h5 className="font-medium text-foreground">{reading?.location}</h5>
                <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(reading?.status)}`}>
                  {reading?.status}
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {reading?.value}{getCurrentSensor()?.unit}
                  </p>
                  <p className="text-xs text-muted-foreground">Current reading</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">Last updated</p>
                  <p className="text-sm font-medium text-foreground">{reading?.lastUpdate}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Integration Status */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200">
          <div className="flex items-start space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Icon name="Zap" size={20} className="text-blue-600" />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-blue-900 mb-1">IoT Integration Ready</h4>
              <p className="text-sm text-blue-700 mb-3">
                The dashboard is prepared for seamless integration with IoT sensors for real-time monitoring of soil conditions, weather parameters, and irrigation systems.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                <div className="flex items-center space-x-1">
                  <Icon name="CheckCircle" size={12} className="text-green-600" />
                  <span className="text-blue-700">API Endpoints</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="CheckCircle" size={12} className="text-green-600" />
                  <span className="text-blue-700">Data Processing</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="CheckCircle" size={12} className="text-green-600" />
                  <span className="text-blue-700">Alert System</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="CheckCircle" size={12} className="text-green-600" />
                  <span className="text-blue-700">Data Storage</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IoTSensorPlaceholder;