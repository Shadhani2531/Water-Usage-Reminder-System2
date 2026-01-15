import React, { useState } from 'react';

import Button from '../../../components/ui/Button';

const RegionalPerformanceHeatmap = () => {
  const [selectedMetric, setSelectedMetric] = useState('conservation');
  const [hoveredDistrict, setHoveredDistrict] = useState(null);

  const districtData = [
    {
      name: 'Pune',
      conservation: 85,
      adoption: 72,
      savings: 65,
      farmers: 1247,
      waterSaved: 425000,
      position: { row: 2, col: 3 }
    },
    {
      name: 'Nashik',
      conservation: 78,
      adoption: 68,
      savings: 58,
      farmers: 987,
      waterSaved: 387000,
      position: { row: 1, col: 2 }
    },
    {
      name: 'Aurangabad',
      conservation: 72,
      adoption: 65,
      savings: 52,
      farmers: 856,
      waterSaved: 342000,
      position: { row: 2, col: 4 }
    },
    {
      name: 'Nagpur',
      conservation: 68,
      adoption: 58,
      savings: 48,
      farmers: 743,
      waterSaved: 298000,
      position: { row: 1, col: 5 }
    },
    {
      name: 'Kolhapur',
      conservation: 82,
      adoption: 75,
      savings: 62,
      farmers: 1089,
      waterSaved: 398000,
      position: { row: 4, col: 2 }
    },
    {
      name: 'Solapur',
      conservation: 65,
      adoption: 55,
      savings: 45,
      farmers: 634,
      waterSaved: 267000,
      position: { row: 3, col: 4 }
    },
    {
      name: 'Ahmednagar',
      conservation: 75,
      adoption: 62,
      savings: 55,
      farmers: 892,
      waterSaved: 356000,
      position: { row: 2, col: 2 }
    },
    {
      name: 'Satara',
      conservation: 79,
      adoption: 69,
      savings: 59,
      farmers: 945,
      waterSaved: 378000,
      position: { row: 3, col: 3 }
    }
  ];

  const metricOptions = [
    { value: 'conservation', label: 'Conservation Rate', unit: '%' },
    { value: 'adoption', label: 'Adoption Rate', unit: '%' },
    { value: 'savings', label: 'Water Savings', unit: '%' }
  ];

  const getColorIntensity = (value, metric) => {
    const maxValues = {
      conservation: 85,
      adoption: 75,
      savings: 65
    };
    
    const intensity = (value / maxValues?.[metric]) * 100;
    
    if (intensity >= 80) return 'bg-green-600 text-white';
    if (intensity >= 60) return 'bg-green-500 text-white';
    if (intensity >= 40) return 'bg-yellow-500 text-white';
    if (intensity >= 20) return 'bg-orange-500 text-white';
    return 'bg-red-500 text-white';
  };

  const getPerformanceLevel = (value, metric) => {
    const maxValues = {
      conservation: 85,
      adoption: 75,
      savings: 65
    };
    
    const percentage = (value / maxValues?.[metric]) * 100;
    
    if (percentage >= 80) return 'Excellent';
    if (percentage >= 60) return 'Good';
    if (percentage >= 40) return 'Average';
    return 'Needs Improvement';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">Regional Performance Heatmap</h3>
          <p className="text-sm text-muted-foreground">District-wise conservation metrics visualization</p>
        </div>
        <div className="flex items-center space-x-2">
          {metricOptions?.map((option) => (
            <Button
              key={option?.value}
              variant={selectedMetric === option?.value ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedMetric(option?.value)}
            >
              {option?.label}
            </Button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-6 gap-2 mb-6 h-64">
        {Array.from({ length: 24 }, (_, index) => {
          const row = Math.floor(index / 6) + 1;
          const col = (index % 6) + 1;
          const district = districtData?.find(d => d?.position?.row === row && d?.position?.col === col);
          
          if (district) {
            const value = district?.[selectedMetric];
            const colorClass = getColorIntensity(value, selectedMetric);
            
            return (
              <div
                key={index}
                className={`
                  relative rounded-lg p-3 cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-lg
                  ${colorClass}
                `}
                onMouseEnter={() => setHoveredDistrict(district)}
                onMouseLeave={() => setHoveredDistrict(null)}
              >
                <div className="text-center">
                  <p className="text-xs font-medium mb-1">{district?.name}</p>
                  <p className="text-lg font-bold">
                    {value}{metricOptions?.find(m => m?.value === selectedMetric)?.unit}
                  </p>
                </div>
              </div>
            );
          }
          
          return (
            <div
              key={index}
              className="bg-muted rounded-lg opacity-20"
            />
          );
        })}
      </div>
      {/* Legend */}
      <div className="flex items-center justify-center space-x-6 mb-6">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-red-500 rounded"></div>
          <span className="text-xs text-muted-foreground">Low</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-orange-500 rounded"></div>
          <span className="text-xs text-muted-foreground">Below Average</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-yellow-500 rounded"></div>
          <span className="text-xs text-muted-foreground">Average</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-green-500 rounded"></div>
          <span className="text-xs text-muted-foreground">Good</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-green-600 rounded"></div>
          <span className="text-xs text-muted-foreground">Excellent</span>
        </div>
      </div>
      {/* Hover Details */}
      {hoveredDistrict && (
        <div className="bg-muted rounded-lg p-4 border-l-4 border-primary">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold text-foreground">{hoveredDistrict?.name} District</h4>
            <span className={`
              px-2 py-1 rounded-full text-xs font-medium
              ${getPerformanceLevel(hoveredDistrict?.[selectedMetric], selectedMetric) === 'Excellent' ? 'bg-green-100 text-green-800' :
                getPerformanceLevel(hoveredDistrict?.[selectedMetric], selectedMetric) === 'Good' ? 'bg-blue-100 text-blue-800' :
                getPerformanceLevel(hoveredDistrict?.[selectedMetric], selectedMetric) === 'Average'? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}
            `}>
              {getPerformanceLevel(hoveredDistrict?.[selectedMetric], selectedMetric)}
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-xs text-muted-foreground">Conservation Rate</p>
              <p className="font-semibold text-foreground">{hoveredDistrict?.conservation}%</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Adoption Rate</p>
              <p className="font-semibold text-foreground">{hoveredDistrict?.adoption}%</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Water Saved</p>
              <p className="font-semibold text-foreground">{hoveredDistrict?.waterSaved?.toLocaleString()}L</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Active Farmers</p>
              <p className="font-semibold text-foreground">{hoveredDistrict?.farmers}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RegionalPerformanceHeatmap;