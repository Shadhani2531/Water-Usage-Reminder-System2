import React, { useState } from 'react';
import { ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const WeatherTrendsChart = () => {
  const [selectedTimeRange, setSelectedTimeRange] = useState('7days');
  const [showRainfall, setShowRainfall] = useState(true);
  const [showTemperature, setShowTemperature] = useState(true);
  const [showHumidity, setShowHumidity] = useState(true);

  const weatherData = [
    {
      date: '2025-09-22',
      day: 'Mon',
      temperature: 26.5,
      humidity: 78,
      rainfall: 2.5,
      maxTemp: 32,
      minTemp: 22
    },
    {
      date: '2025-09-23',
      day: 'Tue',
      temperature: 28.2,
      humidity: 72,
      rainfall: 0,
      maxTemp: 34,
      minTemp: 24
    },
    {
      date: '2025-09-24',
      day: 'Wed',
      temperature: 29.8,
      humidity: 68,
      rainfall: 0,
      maxTemp: 35,
      minTemp: 25
    },
    {
      date: '2025-09-25',
      day: 'Thu',
      temperature: 27.5,
      humidity: 75,
      rainfall: 8.2,
      maxTemp: 31,
      minTemp: 23
    },
    {
      date: '2025-09-26',
      day: 'Fri',
      temperature: 25.8,
      humidity: 82,
      rainfall: 15.6,
      maxTemp: 29,
      minTemp: 21
    },
    {
      date: '2025-09-27',
      day: 'Sat',
      temperature: 27.2,
      humidity: 76,
      rainfall: 5.3,
      maxTemp: 32,
      minTemp: 23
    },
    {
      date: '2025-09-28',
      day: 'Today',
      temperature: 28.5,
      humidity: 72,
      rainfall: 0,
      maxTemp: 33,
      minTemp: 24
    }
  ];

  const timeRangeOptions = [
    { value: '3days', label: '3 Days' },
    { value: '7days', label: '7 Days' },
    { value: '14days', label: '14 Days' },
    { value: '30days', label: '30 Days' }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="font-heading font-medium text-foreground mb-2">{data?.day}</p>
          <div className="space-y-1 text-sm">
            {showTemperature && (
              <div className="flex items-center justify-between space-x-4">
                <span className="text-muted-foreground">Temperature:</span>
                <span className="font-medium text-orange-600">{data?.temperature}°C</span>
              </div>
            )}
            {showHumidity && (
              <div className="flex items-center justify-between space-x-4">
                <span className="text-muted-foreground">Humidity:</span>
                <span className="font-medium text-blue-600">{data?.humidity}%</span>
              </div>
            )}
            {showRainfall && (
              <div className="flex items-center justify-between space-x-4">
                <span className="text-muted-foreground">Rainfall:</span>
                <span className="font-medium text-indigo-600">{data?.rainfall}mm</span>
              </div>
            )}
            <div className="border-t border-border pt-1 mt-2">
              <div className="flex items-center justify-between space-x-4">
                <span className="text-muted-foreground">Range:</span>
                <span className="font-medium text-foreground">{data?.minTemp}°C - {data?.maxTemp}°C</span>
              </div>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
        <div>
          <h3 className="text-lg font-heading font-semibold text-foreground mb-1">
            Weather Trends Analysis
          </h3>
          <p className="text-sm text-muted-foreground">
            Temperature, humidity, and rainfall patterns over time
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 mt-4 lg:mt-0">
          <div className="flex items-center space-x-2">
            {timeRangeOptions?.map((option) => (
              <Button
                key={option?.value}
                variant={selectedTimeRange === option?.value ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedTimeRange(option?.value)}
              >
                {option?.label}
              </Button>
            ))}
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant={showTemperature ? "default" : "outline"}
              size="sm"
              onClick={() => setShowTemperature(!showTemperature)}
              iconName="Thermometer"
              iconPosition="left"
            >
              Temp
            </Button>
            <Button
              variant={showHumidity ? "default" : "outline"}
              size="sm"
              onClick={() => setShowHumidity(!showHumidity)}
              iconName="Droplets"
              iconPosition="left"
            >
              Humidity
            </Button>
            <Button
              variant={showRainfall ? "default" : "outline"}
              size="sm"
              onClick={() => setShowRainfall(!showRainfall)}
              iconName="CloudRain"
              iconPosition="left"
            >
              Rain
            </Button>
          </div>
        </div>
      </div>
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={weatherData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
            <XAxis 
              dataKey="day" 
              stroke="#757575"
              fontSize={12}
              tickLine={false}
            />
            <YAxis 
              yAxisId="temp"
              orientation="left"
              stroke="#757575"
              fontSize={12}
              tickLine={false}
              label={{ value: 'Temperature (°C)', angle: -90, position: 'insideLeft' }}
            />
            <YAxis 
              yAxisId="rain"
              orientation="right"
              stroke="#757575"
              fontSize={12}
              tickLine={false}
              label={{ value: 'Rainfall (mm)', angle: 90, position: 'insideRight' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            
            {showRainfall && (
              <Bar
                yAxisId="rain"
                dataKey="rainfall"
                fill="#4F46E5"
                name="Rainfall (mm)"
                opacity={0.7}
                radius={[2, 2, 0, 0]}
              />
            )}
            
            {showTemperature && (
              <Line
                yAxisId="temp"
                type="monotone"
                dataKey="temperature"
                stroke="#EA580C"
                strokeWidth={3}
                dot={{ fill: '#EA580C', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#EA580C', strokeWidth: 2 }}
                name="Temperature (°C)"
              />
            )}
            
            {showHumidity && (
              <Line
                yAxisId="temp"
                type="monotone"
                dataKey="humidity"
                stroke="#0284C7"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={{ fill: '#0284C7', strokeWidth: 2, r: 3 }}
                activeDot={{ r: 5, stroke: '#0284C7', strokeWidth: 2 }}
                name="Humidity (%)"
              />
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
        <div className="flex items-center space-x-4 text-xs text-muted-foreground">
          <div className="flex items-center space-x-1">
            <Icon name="Zap" size={12} />
            <span>Auto-refresh: 15min</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Database" size={12} />
            <span>Source: IMD Weather Station</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" iconName="ZoomIn" iconPosition="left">
            Zoom
          </Button>
          <Button variant="outline" size="sm" iconName="Download" iconPosition="left">
            Export Chart
          </Button>
        </div>
      </div>
    </div>
  );
};

export default WeatherTrendsChart;