import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SMSCampaignChart = ({ data = [], isLoading = false }) => {
  const [chartView, setChartView] = useState('effectiveness'); // effectiveness, delivery, engagement

  const chartViewOptions = [
    { value: 'effectiveness', label: 'Effectiveness', icon: 'Target' },
    { value: 'delivery', label: 'Delivery Status', icon: 'Send' },
    { value: 'engagement', label: 'Engagement', icon: 'MessageCircle' }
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
                {entry?.name?.includes('Rate') || entry?.name?.includes('%') ? 
                  `${entry?.value}%` : entry?.value?.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  const getChartData = () => {
    switch (chartView) {
      case 'effectiveness':
        return {
          dataKeys: ['sent', 'delivered', 'read', 'responded'],
          colors: ['var(--color-primary)', 'var(--color-success)', 'var(--color-accent)', 'var(--color-secondary)']
        };
      case 'delivery':
        return {
          dataKeys: ['delivered', 'failed', 'pending'],
          colors: ['var(--color-success)', 'var(--color-error)', 'var(--color-warning)']
        };
      case 'engagement':
        return {
          dataKeys: ['openRate', 'responseRate', 'actionRate'],
          colors: ['var(--color-primary)', 'var(--color-success)', 'var(--color-accent)']
        };
      default:
        return {
          dataKeys: ['sent', 'delivered'],
          colors: ['var(--color-primary)', 'var(--color-success)']
        };
    }
  };

  const { dataKeys, colors } = getChartData();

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
            <h3 className="font-heading font-semibold text-foreground">SMS Campaign Analytics</h3>
            <p className="text-sm text-muted-foreground">Campaign performance and delivery metrics</p>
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
        
        {/* View Toggle */}
        <div className="flex space-x-1 bg-muted rounded-lg p-1">
          {chartViewOptions?.map(option => (
            <button
              key={option?.value}
              onClick={() => setChartView(option?.value)}
              className={`
                flex items-center space-x-2 px-3 py-2 text-xs font-medium rounded-md transition-all duration-150
                ${chartView === option?.value
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
                }
              `}
            >
              <Icon name={option?.icon} size={14} />
              <span>{option?.label}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Chart Container */}
      <div className="flex-1 p-4">
        {data?.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <Icon name="BarChart3" size={48} className="mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground font-body">No campaign data available</p>
            </div>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="campaign" 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              
              {dataKeys?.map((key, index) => (
                <Bar
                  key={key}
                  dataKey={key}
                  fill={colors?.[index]}
                  radius={[2, 2, 0, 0]}
                  name={key?.charAt(0)?.toUpperCase() + key?.slice(1)?.replace(/([A-Z])/g, ' $1')}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
      {/* Summary Stats */}
      <div className="p-4 border-t border-border">
        <div className="grid grid-cols-4 gap-4 text-center">
          <div>
            <p className="text-lg font-heading font-bold text-primary">
              {data?.reduce((sum, campaign) => sum + (campaign?.sent || 0), 0)?.toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground">Total Sent</p>
          </div>
          <div>
            <p className="text-lg font-heading font-bold text-success">
              {data?.length > 0 ? 
                Math.round(data?.reduce((sum, campaign) => sum + (campaign?.deliveryRate || 0), 0) / data?.length) : 0}%
            </p>
            <p className="text-xs text-muted-foreground">Avg Delivery</p>
          </div>
          <div>
            <p className="text-lg font-heading font-bold text-accent">
              {data?.length > 0 ? 
                Math.round(data?.reduce((sum, campaign) => sum + (campaign?.responseRate || 0), 0) / data?.length) : 0}%
            </p>
            <p className="text-xs text-muted-foreground">Avg Response</p>
          </div>
          <div>
            <p className="text-lg font-heading font-bold text-secondary">
              {data?.length}
            </p>
            <p className="text-xs text-muted-foreground">Active Campaigns</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SMSCampaignChart;