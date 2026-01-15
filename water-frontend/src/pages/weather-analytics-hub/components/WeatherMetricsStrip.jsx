import React from 'react';
import Icon from '../../../components/AppIcon';

const WeatherMetricsStrip = () => {
  const metrics = [
    {
      id: 'temperature',
      label: 'Current Temperature',
      value: '28.5°C',
      trend: '+2.1°C',
      trendDirection: 'up',
      icon: 'Thermometer',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200',
      sparklineData: [24, 25, 27, 28, 29, 28.5],
      threshold: { min: 20, max: 35, current: 28.5 }
    },
    {
      id: 'humidity',
      label: 'Humidity Level',
      value: '72%',
      trend: '-5%',
      trendDirection: 'down',
      icon: 'Droplets',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      sparklineData: [78, 76, 74, 73, 72, 72],
      threshold: { min: 40, max: 80, current: 72 }
    },
    {
      id: 'rainfall',
      label: 'Rainfall Prediction',
      value: '15mm',
      trend: '+8mm',
      trendDirection: 'up',
      icon: 'CloudRain',
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      borderColor: 'border-indigo-200',
      sparklineData: [2, 5, 8, 12, 15, 15],
      threshold: { min: 0, max: 50, current: 15 }
    },
    {
      id: 'irrigation',
      label: 'Irrigation Urgency',
      value: 'Moderate',
      trend: 'Stable',
      trendDirection: 'stable',
      icon: 'Sprout',
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
      borderColor: 'border-amber-200',
      sparklineData: [3, 4, 4, 3, 3, 3],
      threshold: { min: 1, max: 5, current: 3 }
    }
  ];

  const renderSparkline = (data, color) => {
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;
    
    const points = data?.map((value, index) => {
      const x = (index / (data?.length - 1)) * 60;
      const y = 20 - ((value - min) / range) * 15;
      return `${x},${y}`;
    })?.join(' ');

    return (
      <svg width="60" height="20" className="opacity-60">
        <polyline
          points={points}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className={color}
        />
      </svg>
    );
  };

  const renderThresholdIndicator = (threshold, color) => {
    const percentage = ((threshold?.current - threshold?.min) / (threshold?.max - threshold?.min)) * 100;
    
    return (
      <div className="w-full h-1 bg-gray-200 rounded-full mt-2">
        <div 
          className={`h-full rounded-full transition-all duration-300 ${color?.replace('text-', 'bg-')}`}
          style={{ width: `${Math.min(100, Math.max(0, percentage))}%` }}
        />
      </div>
    );
  };

  const getTrendIcon = (direction) => {
    switch (direction) {
      case 'up': return 'TrendingUp';
      case 'down': return 'TrendingDown';
      default: return 'Minus';
    }
  };

  const getTrendColor = (direction) => {
    switch (direction) {
      case 'up': return 'text-green-600';
      case 'down': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {metrics?.map((metric) => (
        <div
          key={metric?.id}
          className={`bg-card border ${metric?.borderColor} rounded-lg p-4 hover:shadow-md transition-all duration-200`}
        >
          <div className="flex items-start justify-between mb-3">
            <div className={`p-2 rounded-lg ${metric?.bgColor}`}>
              <Icon name={metric?.icon} size={20} className={metric?.color} />
            </div>
            <div className="text-right">
              {renderSparkline(metric?.sparklineData, metric?.color)}
            </div>
          </div>
          
          <div className="space-y-1">
            <p className="text-xs font-caption text-muted-foreground uppercase tracking-wide">
              {metric?.label}
            </p>
            <p className="text-2xl font-heading font-semibold text-foreground">
              {metric?.value}
            </p>
            <div className="flex items-center space-x-1">
              <Icon 
                name={getTrendIcon(metric?.trendDirection)} 
                size={14} 
                className={getTrendColor(metric?.trendDirection)}
              />
              <span className={`text-xs font-caption ${getTrendColor(metric?.trendDirection)}`}>
                {metric?.trend}
              </span>
              <span className="text-xs text-muted-foreground">vs yesterday</span>
            </div>
          </div>
          
          {renderThresholdIndicator(metric?.threshold, metric?.color)}
        </div>
      ))}
    </div>
  );
};

export default WeatherMetricsStrip;