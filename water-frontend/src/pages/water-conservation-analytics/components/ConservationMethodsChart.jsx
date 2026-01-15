import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ConservationMethodsChart = () => {
  const [selectedView, setSelectedView] = useState('effectiveness');

  const conservationData = [
    {
      method: 'Drip Irrigation',
      effectiveness: 85,
      adoption: 42,
      savings: 65,
      farmers: 523
    },
    {
      method: 'Sprinkler System',
      effectiveness: 72,
      adoption: 38,
      savings: 48,
      farmers: 467
    },
    {
      method: 'Mulching',
      effectiveness: 68,
      adoption: 65,
      savings: 35,
      farmers: 789
    },
    {
      method: 'Crop Rotation',
      effectiveness: 58,
      adoption: 78,
      savings: 28,
      farmers: 945
    },
    {
      method: 'Rainwater Harvesting',
      effectiveness: 75,
      adoption: 25,
      savings: 55,
      farmers: 312
    },
    {
      method: 'Soil Moisture Sensors',
      effectiveness: 82,
      adoption: 15,
      savings: 62,
      farmers: 187
    }
  ];

  const viewOptions = [
    { value: 'effectiveness', label: 'Effectiveness', color: '#22c55e' },
    { value: 'adoption', label: 'Adoption Rate', color: '#3b82f6' },
    { value: 'savings', label: 'Water Savings', color: '#f59e0b' }
  ];

  const getCurrentData = () => {
    return conservationData?.map(item => ({
      ...item,
      value: item?.[selectedView]
    }));
  };

  const getCurrentColor = () => {
    return viewOptions?.find(option => option?.value === selectedView)?.color || '#22c55e';
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-card border border-border rounded-lg p-4 shadow-lg">
          <p className="font-medium text-foreground mb-2">{label}</p>
          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Effectiveness:</span>
              <span className="text-sm font-medium text-foreground">{data?.effectiveness}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Adoption:</span>
              <span className="text-sm font-medium text-foreground">{data?.adoption}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Water Savings:</span>
              <span className="text-sm font-medium text-foreground">{data?.savings}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Farmers:</span>
              <span className="text-sm font-medium text-foreground">{data?.farmers}</span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">Conservation Methods Analysis</h3>
          <p className="text-sm text-muted-foreground">Effectiveness and adoption rates by method</p>
        </div>
        <div className="flex items-center space-x-2">
          {viewOptions?.map((option) => (
            <Button
              key={option?.value}
              variant={selectedView === option?.value ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedView(option?.value)}
            >
              {option?.label}
            </Button>
          ))}
        </div>
      </div>
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={getCurrentData()}
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="method" 
              stroke="#6b7280"
              fontSize={12}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis 
              stroke="#6b7280"
              fontSize={12}
              tickFormatter={(value) => `${value}%`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar 
              dataKey="value" 
              fill={getCurrentColor()}
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 pt-6 border-t border-border">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <Icon name="Target" size={16} className="text-green-600" />
            <span className="text-sm font-medium text-foreground">Most Effective</span>
          </div>
          <p className="text-lg font-bold text-green-600">Drip Irrigation</p>
          <p className="text-xs text-muted-foreground">85% water efficiency</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <Icon name="Users" size={16} className="text-blue-600" />
            <span className="text-sm font-medium text-foreground">Most Adopted</span>
          </div>
          <p className="text-lg font-bold text-blue-600">Crop Rotation</p>
          <p className="text-xs text-muted-foreground">78% farmer adoption</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <Icon name="Droplets" size={16} className="text-amber-600" />
            <span className="text-sm font-medium text-foreground">Best Savings</span>
          </div>
          <p className="text-lg font-bold text-amber-600">Drip Irrigation</p>
          <p className="text-xs text-muted-foreground">65% water saved</p>
        </div>
      </div>
    </div>
  );
};

export default ConservationMethodsChart;