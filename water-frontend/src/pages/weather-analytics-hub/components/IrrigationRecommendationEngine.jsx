import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const IrrigationRecommendationEngine = () => {
  const [selectedCrop, setSelectedCrop] = useState('rice');
  const [selectedDistrict, setSelectedDistrict] = useState('pune');
  const [selectedWaterSource, setSelectedWaterSource] = useState('');

  const cropOptions = [
    { value: 'rice', label: 'Rice (धान)' },
    { value: 'wheat', label: 'Wheat (गहूं)' },
    { value: 'sugarcane', label: 'Sugarcane (गन्ना)' },
    { value: 'cotton', label: 'Cotton (कपास)' },
    { value: 'soybean', label: 'Soybean (सोयाबीन)' },
    { value: 'maize', label: 'Maize (मक्का)' }
  ];

  const districtOptions = [
    { value: 'pune', label: 'Pune' },
    { value: 'nashik', label: 'Nashik' },
    { value: 'aurangabad', label: 'Aurangabad' },
    { value: 'nagpur', label: 'Nagpur' },
    { value: 'kolhapur', label: 'Kolhapur' },
    { value: 'solapur', label: 'Solapur' }
  ];

  const waterSourceOptions = [
    { value: '', label: 'All Water Sources' },
    { value: 'well', label: 'Well/Borewell' },
    { value: 'canal', label: 'Canal' },
    { value: 'drip', label: 'Drip Irrigation' },
    { value: 'sprinkler', label: 'Sprinkler' },
    { value: 'rainfed', label: 'Rainfed' }
  ];

  const irrigationRecommendations = [
    {
      id: 'rec-001',
      cropType: 'rice',
      growthStage: 'Flowering',
      currentSoilMoisture: 75,
      optimalMoisture: 80,
      weatherFactor: 'Low rainfall expected',
      recommendation: 'Increase irrigation by 20%',
      urgency: 'high',
      waterRequirement: '45mm',
      scheduledTime: '6:00 AM - 8:00 AM',
      estimatedDuration: '2.5 hours',
      affectedFarms: 234,
      potentialYieldImpact: '+12%',
      waterSavings: '0L',
      icon: 'Droplets',
      color: 'red'
    },
    {
      id: 'rec-002',
      cropType: 'wheat',
      growthStage: 'Grain Filling',
      currentSoilMoisture: 65,
      optimalMoisture: 70,
      weatherFactor: 'Moderate humidity',
      recommendation: 'Maintain current schedule',
      urgency: 'medium',
      waterRequirement: '30mm',
      scheduledTime: '5:30 AM - 7:00 AM',
      estimatedDuration: '1.5 hours',
      affectedFarms: 156,
      potentialYieldImpact: '+8%',
      waterSavings: '1,200L',
      icon: 'Wheat',
      color: 'orange'
    },
    {
      id: 'rec-003',
      cropType: 'sugarcane',
      growthStage: 'Maturity',
      currentSoilMoisture: 85,
      optimalMoisture: 75,
      weatherFactor: 'Heavy rainfall predicted',
      recommendation: 'Skip next 2 irrigation cycles',
      urgency: 'low',
      waterRequirement: '0mm',
      scheduledTime: 'Suspended',
      estimatedDuration: '0 hours',
      affectedFarms: 89,
      potentialYieldImpact: '0%',
      waterSavings: '3,500L',
      icon: 'PauseCircle',
      color: 'green'
    },
    {
      id: 'rec-004',
      cropType: 'cotton',
      growthStage: 'Boll Development',
      currentSoilMoisture: 55,
      optimalMoisture: 65,
      weatherFactor: 'High temperature',
      recommendation: 'Early morning irrigation',
      urgency: 'medium',
      waterRequirement: '35mm',
      scheduledTime: '4:30 AM - 6:30 AM',
      estimatedDuration: '2 hours',
      affectedFarms: 178,
      potentialYieldImpact: '+15%',
      waterSavings: '800L',
      icon: 'Sun',
      color: 'blue'
    }
  ];

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'high': return 'border-red-200 bg-red-50';
      case 'medium': return 'border-orange-200 bg-orange-50';
      case 'low': return 'border-green-200 bg-green-50';
      default: return 'border-gray-200 bg-gray-50';
    }
  };

  const getUrgencyBadgeColor = (urgency) => {
    switch (urgency) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-orange-100 text-orange-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getIconColor = (color) => {
    switch (color) {
      case 'red': return 'text-red-600';
      case 'orange': return 'text-orange-600';
      case 'green': return 'text-green-600';
      case 'blue': return 'text-blue-600';
      default: return 'text-gray-600';
    }
  };

  const getMoistureBarColor = (current, optimal) => {
    const percentage = (current / optimal) * 100;
    if (percentage < 70) return 'bg-red-500';
    if (percentage < 90) return 'bg-orange-500';
    return 'bg-green-500';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
        <div>
          <h3 className="text-lg font-heading font-semibold text-foreground mb-1">
            Irrigation Recommendation Engine
          </h3>
          <p className="text-sm text-muted-foreground">
            AI-powered irrigation schedules based on weather patterns and crop requirements
          </p>
        </div>
        
        <div className="flex items-center space-x-2 mt-4 lg:mt-0">
          <Button variant="outline" size="sm" iconName="Brain" iconPosition="left">
            AI Insights
          </Button>
          <Button variant="outline" size="sm" iconName="Calendar" iconPosition="left">
            Schedule
          </Button>
          <Button variant="default" size="sm" iconName="Send" iconPosition="left">
            Send Alerts
          </Button>
        </div>
      </div>
      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 p-4 bg-muted rounded-lg">
        <Select
          label="Crop Type"
          options={cropOptions}
          value={selectedCrop}
          onChange={setSelectedCrop}
          searchable
        />
        <Select
          label="District"
          options={districtOptions}
          value={selectedDistrict}
          onChange={setSelectedDistrict}
          searchable
        />
        <Select
          label="Water Source"
          options={waterSourceOptions}
          value={selectedWaterSource}
          onChange={setSelectedWaterSource}
        />
      </div>
      {/* Recommendations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {irrigationRecommendations?.map((rec) => (
          <div
            key={rec?.id}
            className={`border rounded-lg p-5 transition-all duration-200 hover:shadow-md ${getUrgencyColor(rec?.urgency)}`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg bg-white border ${getUrgencyColor(rec?.urgency)}`}>
                  <Icon name={rec?.icon} size={20} className={getIconColor(rec?.color)} />
                </div>
                <div>
                  <h4 className="font-heading font-medium text-foreground">
                    {cropOptions?.find(c => c?.value === rec?.cropType)?.label}
                  </h4>
                  <p className="text-sm text-muted-foreground">{rec?.growthStage} Stage</p>
                </div>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-caption ${getUrgencyBadgeColor(rec?.urgency)}`}>
                {rec?.urgency?.toUpperCase()}
              </span>
            </div>

            {/* Soil Moisture Indicator */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-caption text-muted-foreground">Soil Moisture</span>
                <span className="text-sm font-medium text-foreground">
                  {rec?.currentSoilMoisture}% / {rec?.optimalMoisture}%
                </span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full">
                <div 
                  className={`h-full rounded-full transition-all duration-300 ${getMoistureBarColor(rec?.currentSoilMoisture, rec?.optimalMoisture)}`}
                  style={{ width: `${(rec?.currentSoilMoisture / rec?.optimalMoisture) * 100}%` }}
                />
              </div>
            </div>

            {/* Recommendation */}
            <div className="mb-4 p-3 bg-white rounded-lg border">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="Lightbulb" size={16} className="text-primary" />
                <span className="font-heading font-medium text-foreground">Recommendation</span>
              </div>
              <p className="text-sm text-muted-foreground mb-2">{rec?.recommendation}</p>
              <p className="text-xs text-muted-foreground">
                <strong>Weather Factor:</strong> {rec?.weatherFactor}
              </p>
            </div>

            {/* Schedule Details */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <div className="flex items-center space-x-1 mb-1">
                  <Icon name="Clock" size={14} className="text-muted-foreground" />
                  <span className="text-xs font-caption text-muted-foreground">Schedule</span>
                </div>
                <p className="text-sm font-medium text-foreground">{rec?.scheduledTime}</p>
                <p className="text-xs text-muted-foreground">{rec?.estimatedDuration}</p>
              </div>
              <div>
                <div className="flex items-center space-x-1 mb-1">
                  <Icon name="Droplets" size={14} className="text-muted-foreground" />
                  <span className="text-xs font-caption text-muted-foreground">Water Req.</span>
                </div>
                <p className="text-sm font-medium text-foreground">{rec?.waterRequirement}</p>
                <p className="text-xs text-green-600">Savings: {rec?.waterSavings}</p>
              </div>
            </div>

            {/* Impact Metrics */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border">
              <div className="text-center">
                <div className="text-lg font-heading font-semibold text-foreground">
                  {rec?.affectedFarms}
                </div>
                <div className="text-xs text-muted-foreground">Farms</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-heading font-semibold text-green-600">
                  {rec?.potentialYieldImpact}
                </div>
                <div className="text-xs text-muted-foreground">Yield Impact</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-heading font-semibold text-blue-600">
                  {rec?.waterSavings}
                </div>
                <div className="text-xs text-muted-foreground">Water Saved</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-2 mt-4">
              <Button variant="default" size="sm" className="flex-1">
                Apply Schedule
              </Button>
              <Button variant="outline" size="sm" iconName="MessageSquare">
                SMS
              </Button>
              <Button variant="outline" size="sm" iconName="MoreHorizontal">
                More
              </Button>
            </div>
          </div>
        ))}
      </div>
      {/* Summary Footer */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-2xl font-heading font-semibold text-foreground">657</div>
            <div className="text-sm text-muted-foreground">Total Farms</div>
          </div>
          <div>
            <div className="text-2xl font-heading font-semibold text-blue-600">5,500L</div>
            <div className="text-sm text-muted-foreground">Water Savings Today</div>
          </div>
          <div>
            <div className="text-2xl font-heading font-semibold text-green-600">+11%</div>
            <div className="text-sm text-muted-foreground">Avg. Yield Improvement</div>
          </div>
          <div>
            <div className="text-2xl font-heading font-semibold text-primary">94%</div>
            <div className="text-sm text-muted-foreground">Recommendation Accuracy</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IrrigationRecommendationEngine;