import React from 'react';
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const CampaignChart = ({ data, selectedMetric = 'all' }) => {
  const chartData = [
    { date: '2025-09-21', messages: 1250, deliveryRate: 94.2, responses: 156 },
    { date: '2025-09-22', messages: 980, deliveryRate: 96.1, responses: 142 },
    { date: '2025-09-23', messages: 1420, deliveryRate: 92.8, responses: 189 },
    { date: '2025-09-24', messages: 1680, deliveryRate: 95.5, responses: 234 },
    { date: '2025-09-25', messages: 2100, deliveryRate: 93.7, responses: 287 },
    { date: '2025-09-26', messages: 1850, deliveryRate: 97.2, responses: 298 },
    { date: '2025-09-27', messages: 1950, deliveryRate: 95.8, responses: 312 }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-lg">
          <p className="font-heading font-medium text-sm text-popover-foreground mb-2">
            {new Date(label)?.toLocaleDateString('en-IN', { 
              day: 'numeric', 
              month: 'short', 
              year: 'numeric' 
            })}
          </p>
          {payload?.map((entry, index) => (
            <div key={index} className="flex items-center space-x-2 text-xs font-body">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: entry?.color }}
              />
              <span className="text-muted-foreground">{entry?.name}:</span>
              <span className="font-medium text-popover-foreground">
                {entry?.name === 'Delivery Rate' ? `${entry?.value}%` : entry?.value?.toLocaleString('en-IN')}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-heading font-semibold text-lg text-foreground">Campaign Performance</h3>
          <p className="text-sm font-body text-muted-foreground">Message volume and delivery analytics</p>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1 text-xs font-caption text-muted-foreground">
            <div className="w-3 h-3 bg-primary rounded-full"></div>
            <span>Messages Sent</span>
          </div>
          <div className="flex items-center space-x-1 text-xs font-caption text-muted-foreground">
            <div className="w-3 h-3 bg-success rounded-full"></div>
            <span>Delivery Rate</span>
          </div>
        </div>
      </div>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              dataKey="date" 
              stroke="var(--color-muted-foreground)"
              fontSize={12}
              tickFormatter={(value) => new Date(value)?.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
            />
            <YAxis 
              yAxisId="left"
              stroke="var(--color-muted-foreground)"
              fontSize={12}
              tickFormatter={(value) => value?.toLocaleString('en-IN')}
            />
            <YAxis 
              yAxisId="right" 
              orientation="right"
              stroke="var(--color-muted-foreground)"
              fontSize={12}
              tickFormatter={(value) => `${value}%`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar 
              yAxisId="left"
              dataKey="messages" 
              fill="var(--color-primary)" 
              name="Messages Sent"
              radius={[2, 2, 0, 0]}
            />
            <Line 
              yAxisId="right"
              type="monotone" 
              dataKey="deliveryRate" 
              stroke="var(--color-success)" 
              strokeWidth={3}
              name="Delivery Rate"
              dot={{ fill: 'var(--color-success)', strokeWidth: 2, r: 4 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default CampaignChart;