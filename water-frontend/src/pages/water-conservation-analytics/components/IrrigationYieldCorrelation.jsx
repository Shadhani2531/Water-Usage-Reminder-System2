import React, { useState } from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const IrrigationYieldCorrelation = () => {
  const [selectedCrop, setSelectedCrop] = useState('all');

  const correlationData = [
    // Rice data
    { crop: 'Rice', waterUsage: 1200, yield: 4.2, method: 'Traditional', efficiency: 45, district: 'Pune' },
    { crop: 'Rice', waterUsage: 850, yield: 4.8, method: 'Drip', efficiency: 85, district: 'Nashik' },
    { crop: 'Rice', waterUsage: 950, yield: 4.5, method: 'Sprinkler', efficiency: 72, district: 'Kolhapur' },
    { crop: 'Rice', waterUsage: 1100, yield: 4.0, method: 'Traditional', efficiency: 45, district: 'Satara' },
    
    // Wheat data
    { crop: 'Wheat', waterUsage: 800, yield: 3.8, method: 'Traditional', efficiency: 45, district: 'Aurangabad' },
    { crop: 'Wheat', waterUsage: 550, yield: 4.2, method: 'Drip', efficiency: 85, district: 'Ahmednagar' },
    { crop: 'Wheat', waterUsage: 650, yield: 4.0, method: 'Sprinkler', efficiency: 72, district: 'Solapur' },
    { crop: 'Wheat', waterUsage: 750, yield: 3.6, method: 'Traditional', efficiency: 45, district: 'Nagpur' },
    
    // Sugarcane data
    { crop: 'Sugarcane', waterUsage: 2200, yield: 65, method: 'Traditional', efficiency: 45, district: 'Pune' },
    { crop: 'Sugarcane', waterUsage: 1500, yield: 72, method: 'Drip', efficiency: 85, district: 'Kolhapur' },
    { crop: 'Sugarcane', waterUsage: 1800, yield: 68, method: 'Sprinkler', efficiency: 72, district: 'Satara' },
    { crop: 'Sugarcane', waterUsage: 2000, yield: 62, method: 'Traditional', efficiency: 45, district: 'Nashik' },
    
    // Cotton data
    { crop: 'Cotton', waterUsage: 900, yield: 2.8, method: 'Traditional', efficiency: 45, district: 'Nagpur' },
    { crop: 'Cotton', waterUsage: 650, yield: 3.2, method: 'Drip', efficiency: 85, district: 'Aurangabad' },
    { crop: 'Cotton', waterUsage: 750, yield: 3.0, method: 'Sprinkler', efficiency: 72, district: 'Ahmednagar' },
    { crop: 'Cotton', waterUsage: 850, yield: 2.6, method: 'Traditional', efficiency: 45, district: 'Solapur' }
  ];

  const cropOptions = [
    { value: 'all', label: 'All Crops' },
    { value: 'Rice', label: 'Rice (धान)' },
    { value: 'Wheat', label: 'Wheat (गहूं)' },
    { value: 'Sugarcane', label: 'Sugarcane (गन्ना)' },
    { value: 'Cotton', label: 'Cotton (कपास)' }
  ];

  const methodColors = {
    'Traditional': '#ef4444',
    'Drip': '#22c55e',
    'Sprinkler': '#3b82f6'
  };

  const getFilteredData = () => {
    if (selectedCrop === 'all') return correlationData;
    return correlationData?.filter(item => item?.crop === selectedCrop);
  };

  const getYieldUnit = (crop) => {
    if (crop === 'Sugarcane') return 'tons/hectare';
    return 'tons/hectare';
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-card border border-border rounded-lg p-4 shadow-lg">
          <div className="space-y-2">
            <p className="font-medium text-foreground">{data?.crop} - {data?.district}</p>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <span className="text-muted-foreground">Method:</span>
                <span className="ml-1 font-medium text-foreground">{data?.method}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Efficiency:</span>
                <span className="ml-1 font-medium text-foreground">{data?.efficiency}%</span>
              </div>
              <div>
                <span className="text-muted-foreground">Water Usage:</span>
                <span className="ml-1 font-medium text-foreground">{data?.waterUsage}L</span>
              </div>
              <div>
                <span className="text-muted-foreground">Yield:</span>
                <span className="ml-1 font-medium text-foreground">{data?.yield} {getYieldUnit(data?.crop)}</span>
              </div>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  const calculateCorrelation = () => {
    const data = getFilteredData();
    const n = data?.length;
    const sumX = data?.reduce((sum, item) => sum + item?.waterUsage, 0);
    const sumY = data?.reduce((sum, item) => sum + item?.yield, 0);
    const sumXY = data?.reduce((sum, item) => sum + (item?.waterUsage * item?.yield), 0);
    const sumX2 = data?.reduce((sum, item) => sum + (item?.waterUsage * item?.waterUsage), 0);
    const sumY2 = data?.reduce((sum, item) => sum + (item?.yield * item?.yield), 0);
    
    const correlation = (n * sumXY - sumX * sumY) / 
      Math.sqrt((n * sumX2 - sumX * sumX) * (n * sumY2 - sumY * sumY));
    
    return correlation?.toFixed(3);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">Irrigation vs Yield Correlation</h3>
          <p className="text-sm text-muted-foreground">Water usage efficiency impact on crop productivity</p>
        </div>
        <div className="flex items-center space-x-2">
          {cropOptions?.map((option) => (
            <Button
              key={option?.value}
              variant={selectedCrop === option?.value ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCrop(option?.value)}
            >
              {option?.label}
            </Button>
          ))}
        </div>
      </div>
      <div className="h-80 w-full mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              type="number" 
              dataKey="waterUsage" 
              name="Water Usage"
              unit="L"
              stroke="#6b7280"
              fontSize={12}
            />
            <YAxis 
              type="number" 
              dataKey="yield" 
              name="Yield"
              unit="t/ha"
              stroke="#6b7280"
              fontSize={12}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            
            {Object.entries(methodColors)?.map(([method, color]) => (
              <Scatter
                key={method}
                name={method}
                data={getFilteredData()?.filter(item => item?.method === method)}
                fill={color}
              />
            ))}
          </ScatterChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-border">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <Icon name="TrendingUp" size={16} className="text-primary" />
            <span className="text-sm font-medium text-foreground">Correlation Coefficient</span>
          </div>
          <p className="text-2xl font-bold text-primary">{calculateCorrelation()}</p>
          <p className="text-xs text-muted-foreground">
            {Math.abs(parseFloat(calculateCorrelation())) > 0.7 ? 'Strong' : 
             Math.abs(parseFloat(calculateCorrelation())) > 0.3 ? 'Moderate' : 'Weak'} correlation
          </p>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <Icon name="Droplets" size={16} className="text-blue-600" />
            <span className="text-sm font-medium text-foreground">Optimal Method</span>
          </div>
          <p className="text-lg font-bold text-green-600">Drip Irrigation</p>
          <p className="text-xs text-muted-foreground">Highest yield per liter</p>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <Icon name="Target" size={16} className="text-amber-600" />
            <span className="text-sm font-medium text-foreground">Efficiency Gain</span>
          </div>
          <p className="text-lg font-bold text-amber-600">+23%</p>
          <p className="text-xs text-muted-foreground">Drip vs Traditional</p>
        </div>
      </div>
    </div>
  );
};

export default IrrigationYieldCorrelation;