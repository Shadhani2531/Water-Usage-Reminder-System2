import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

import Button from '../../../components/ui/Button';

const WaterUsageTrendsChart = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('6months');

  const waterUsageData = [
    {
      month: 'Apr 2024',
      traditional: 45000,
      drip: 28000,
      sprinkler: 35000,
      saved: 12000
    },
    {
      month: 'May 2024',
      traditional: 52000,
      drip: 31000,
      sprinkler: 38000,
      saved: 15000
    },
    {
      month: 'Jun 2024',
      traditional: 48000,
      drip: 29000,
      sprinkler: 36000,
      saved: 14000
    },
    {
      month: 'Jul 2024',
      traditional: 41000,
      drip: 25000,
      sprinkler: 32000,
      saved: 18000
    },
    {
      month: 'Aug 2024',
      traditional: 38000,
      drip: 23000,
      sprinkler: 29000,
      saved: 21000
    },
    {
      month: 'Sep 2024',
      traditional: 35000,
      drip: 21000,
      sprinkler: 27000,
      saved: 24000
    }
  ];

  const periodOptions = [
    { value: '3months', label: '3M' },
    { value: '6months', label: '6M' },
    { value: '1year', label: '1Y' },
    { value: '2years', label: '2Y' }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-4 shadow-lg">
          <p className="font-medium text-foreground mb-2">{label}</p>
          {payload?.map((entry, index) => (
            <div key={index} className="flex items-center space-x-2 text-sm">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: entry?.color }}
              />
              <span className="text-muted-foreground">{entry?.name}:</span>
              <span className="font-medium text-foreground">
                {entry?.value?.toLocaleString()} L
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
          <h3 className="text-lg font-semibold text-foreground mb-1">Water Usage Trends</h3>
          <p className="text-sm text-muted-foreground">Monthly water consumption by irrigation method</p>
        </div>
        <div className="flex items-center space-x-2">
          {periodOptions?.map((option) => (
            <Button
              key={option?.value}
              variant={selectedPeriod === option?.value ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedPeriod(option?.value)}
            >
              {option?.label}
            </Button>
          ))}
        </div>
      </div>
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={waterUsageData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="traditional" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="drip" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="sprinkler" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="saved" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="month" 
              stroke="#6b7280"
              fontSize={12}
            />
            <YAxis 
              stroke="#6b7280"
              fontSize={12}
              tickFormatter={(value) => `${(value / 1000)?.toFixed(0)}K`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Area
              type="monotone"
              dataKey="traditional"
              stackId="1"
              stroke="#ef4444"
              fillOpacity={1}
              fill="url(#traditional)"
              name="Traditional"
            />
            <Area
              type="monotone"
              dataKey="drip"
              stackId="1"
              stroke="#22c55e"
              fillOpacity={1}
              fill="url(#drip)"
              name="Drip Irrigation"
            />
            <Area
              type="monotone"
              dataKey="sprinkler"
              stackId="1"
              stroke="#3b82f6"
              fillOpacity={1}
              fill="url(#sprinkler)"
              name="Sprinkler"
            />
            <Area
              type="monotone"
              dataKey="saved"
              stackId="1"
              stroke="#f59e0b"
              fillOpacity={1}
              fill="url(#saved)"
              name="Water Saved"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-border">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 mb-1">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span className="text-sm font-medium text-foreground">Traditional</span>
          </div>
          <p className="text-xs text-muted-foreground">High consumption</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 mb-1">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-sm font-medium text-foreground">Drip</span>
          </div>
          <p className="text-xs text-muted-foreground">Most efficient</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 mb-1">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <span className="text-sm font-medium text-foreground">Sprinkler</span>
          </div>
          <p className="text-xs text-muted-foreground">Moderate usage</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 mb-1">
            <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
            <span className="text-sm font-medium text-foreground">Saved</span>
          </div>
          <p className="text-xs text-muted-foreground">Conservation goal</p>
        </div>
      </div>
    </div>
  );
};

export default WaterUsageTrendsChart;