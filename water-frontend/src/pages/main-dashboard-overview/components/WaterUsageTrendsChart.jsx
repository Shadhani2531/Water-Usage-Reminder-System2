import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WaterUsageTrendsChart = ({ data = [], isLoading = false }) => {
  const [timeRange, setTimeRange] = useState('6months');
  const [selectedMetrics, setSelectedMetrics] = useState(['usage', 'savings']);

  const timeRangeOptions = [
    { value: '1month', label: '1M' },
    { value: '3months', label: '3M' },
    { value: '6months', label: '6M' },
    { value: '1year', label: '1Y' }
  ];

  const metricOptions = [
    { key: 'usage', label: 'Water Usage', color: 'var(--color-primary)' },
    { key: 'savings', label: 'Water Savings', color: 'var(--color-success)' },
    { key: 'rainfall', label: 'Rainfall', color: 'var(--color-secondary)' },
    { key: 'efficiency', label: 'Efficiency %', color: 'var(--color-accent)' }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="font-body font-medium text-foreground mb-2">{label}</p>
          {payload?.map((entry, index) => (
            <div key={index} className="flex items-center justify-between space-x-4">
              <div className="flex items-center space-x-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: entry?.color }}
                />
                <span className="text-sm text-muted-foreground">{entry?.name}:</span>
              </div>
              <span className="text-sm font-medium text-foreground">
                {entry?.name?.includes('%') ? `${entry?.value}%` : 
                 entry?.name?.includes('Rainfall') ? `${entry?.value}mm` :
                 `${entry?.value?.toLocaleString()}L`}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  const toggleMetric = (metricKey) => {
    setSelectedMetrics(prev => 
      prev?.includes(metricKey) 
        ? prev?.filter(m => m !== metricKey)
        : [...prev, metricKey]
    );
  };

  if (isLoading) {
    return (
      <div className="bg-card border border-border rounded-lg p-6 h-full">
        <div className="flex items-center justify-between mb-4">
          <div className="w-40 h-6 bg-muted rounded animate-pulse"></div>
          <div className="w-32 h-8 bg-muted rounded animate-pulse"></div>
        </div>
        <div className="w-full h-64 bg-muted rounded-lg animate-pulse"></div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-heading font-semibold text-foreground">Water Usage Trends</h3>
            <p className="text-sm text-muted-foreground">Monthly water consumption and savings</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" iconName="Download">
              Export
            </Button>
            <Button variant="ghost" size="sm" iconName="RefreshCw">
              Refresh
            </Button>
          </div>
        </div>
        
        {/* Controls */}
        <div className="flex items-center justify-between">
          {/* Time Range Selector */}
          <div className="flex space-x-1 bg-muted rounded-lg p-1">
            {timeRangeOptions?.map(option => (
              <button
                key={option?.value}
                onClick={() => setTimeRange(option?.value)}
                className={`
                  px-3 py-1 text-xs font-medium rounded-md transition-all duration-150
                  ${timeRange === option?.value
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                  }
                `}
              >
                {option?.label}
              </button>
            ))}
          </div>
          
          {/* Metric Toggles */}
          <div className="flex items-center space-x-2">
            {metricOptions?.map(metric => (
              <button
                key={metric?.key}
                onClick={() => toggleMetric(metric?.key)}
                className={`
                  flex items-center space-x-1 px-2 py-1 rounded-md text-xs font-medium transition-all duration-150
                  ${selectedMetrics?.includes(metric?.key)
                    ? 'bg-primary/10 text-primary border border-primary/20' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }
                `}
              >
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: metric?.color }}
                />
                <span>{metric?.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      {/* Chart Container */}
      <div className="flex-1 p-4">
        {data?.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <Icon name="TrendingUp" size={48} className="mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground font-body">No trend data available</p>
            </div>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="month" 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <YAxis 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <Tooltip content={<CustomTooltip />} />
              
              {selectedMetrics?.includes('usage') && (
                <Line
                  type="monotone"
                  dataKey="usage"
                  stroke="var(--color-primary)"
                  strokeWidth={2}
                  dot={{ fill: 'var(--color-primary)', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: 'var(--color-primary)', strokeWidth: 2 }}
                  name="Water Usage"
                />
              )}
              
              {selectedMetrics?.includes('savings') && (
                <Line
                  type="monotone"
                  dataKey="savings"
                  stroke="var(--color-success)"
                  strokeWidth={2}
                  dot={{ fill: 'var(--color-success)', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: 'var(--color-success)', strokeWidth: 2 }}
                  name="Water Savings"
                />
              )}
              
              {selectedMetrics?.includes('rainfall') && (
                <Line
                  type="monotone"
                  dataKey="rainfall"
                  stroke="var(--color-secondary)"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={{ fill: 'var(--color-secondary)', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: 'var(--color-secondary)', strokeWidth: 2 }}
                  name="Rainfall"
                />
              )}
              
              {selectedMetrics?.includes('efficiency') && (
                <Line
                  type="monotone"
                  dataKey="efficiency"
                  stroke="var(--color-accent)"
                  strokeWidth={2}
                  dot={{ fill: 'var(--color-accent)', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: 'var(--color-accent)', strokeWidth: 2 }}
                  name="Efficiency %"
                />
              )}
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
      {/* Summary Stats */}
      <div className="p-4 border-t border-border">
        <div className="grid grid-cols-4 gap-4 text-center">
          <div>
            <p className="text-lg font-heading font-bold text-primary">
              {data?.length > 0 ? data?.[data?.length - 1]?.usage?.toLocaleString() : '0'}L
            </p>
            <p className="text-xs text-muted-foreground">Current Usage</p>
          </div>
          <div>
            <p className="text-lg font-heading font-bold text-success">
              {data?.length > 0 ? data?.[data?.length - 1]?.savings?.toLocaleString() : '0'}L
            </p>
            <p className="text-xs text-muted-foreground">Total Savings</p>
          </div>
          <div>
            <p className="text-lg font-heading font-bold text-secondary">
              {data?.length > 0 ? data?.[data?.length - 1]?.rainfall || '0' : '0'}mm
            </p>
            <p className="text-xs text-muted-foreground">Recent Rainfall</p>
          </div>
          <div>
            <p className="text-lg font-heading font-bold text-accent">
              {data?.length > 0 ? data?.[data?.length - 1]?.efficiency || '0' : '0'}%
            </p>
            <p className="text-xs text-muted-foreground">Efficiency</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WaterUsageTrendsChart;