import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CropDistributionChart = () => {
  const [data, setData] = useState([]);
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const COLORS = [
    'var(--color-primary)',
    'var(--color-secondary)', 
    'var(--color-accent)',
    'var(--color-success)',
    'var(--color-warning)',
    'var(--color-error)',
    '#8884d8',
    '#82ca9d'
  ];

  // Fetch and aggregate farmers by crop
  useEffect(() => {
    fetch("http://127.0.0.1:5000/farmers")
      .then((res) => res.json())
      .then((farmers) => {
        const cropCount = {};
        farmers.forEach((f) => {
          if (!cropCount[f.Crop]) {
            cropCount[f.Crop] = { farmers: 0, area: 0 };
          }
          cropCount[f.Crop].farmers += 1;
          cropCount[f.Crop].area += Math.floor(Math.random() * 5) + 1; // dummy area in hectares
        });

        const totalFarmers = farmers.length;
        const formatted = Object.entries(cropCount).map(([crop, stats]) => ({
          name: crop,
          farmers: stats.farmers,
          area: stats.area,
          percentage: ((stats.farmers / totalFarmers) * 100).toFixed(1)
        }));

        setData(formatted);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching crop data:", err);
        setIsLoading(false);
      });
  }, []);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      const d = payload[0].payload;
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="font-body font-medium text-foreground">{d?.name}</p>
          <p className="text-sm text-muted-foreground">
            Farmers: <span className="font-medium text-foreground">{d?.farmers?.toLocaleString()}</span>
          </p>
          <p className="text-sm text-muted-foreground">
            Area: <span className="font-medium text-foreground">{d?.area} hectares</span>
          </p>
          <p className="text-sm text-muted-foreground">
            Percentage: <span className="font-medium text-foreground">{d?.percentage}%</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const CustomLegend = ({ payload }) => {
    return (
      <div className="grid grid-cols-2 gap-2 mt-4">
        {payload?.map((entry, index) => (
          <div
            key={index}
            className={`flex items-center space-x-2 p-2 rounded-lg cursor-pointer transition-all duration-150
              ${selectedCrop === entry?.value ? 'bg-primary/10 border border-primary/20' : 'hover:bg-muted/50'}`}
            onClick={() => setSelectedCrop(selectedCrop === entry?.value ? null : entry?.value)}
          >
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: entry?.color }}
            />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-foreground truncate">{entry?.value}</p>
              <p className="text-xs text-muted-foreground">
                {data?.find(d => d?.name === entry?.value)?.farmers?.toLocaleString()} farmers
              </p>
            </div>
          </div>
        ))}
      </div>
    );
  };

  if (isLoading) {
    return (
      <div className="bg-card border border-border rounded-lg p-6 h-full">
        <div className="flex items-center justify-between mb-4">
          <div className="w-40 h-6 bg-muted rounded animate-pulse"></div>
          <div className="w-20 h-8 bg-muted rounded animate-pulse"></div>
        </div>
        <div className="w-full h-64 bg-muted rounded-lg animate-pulse"></div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-heading font-semibold text-foreground">Crop Distribution</h3>
            <p className="text-sm text-muted-foreground">Farmer registration by crop type</p>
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
      </div>

      {/* Chart Container */}
      <div className="flex-1 p-4">
        {data?.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <Icon name="PieChart" size={48} className="mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground font-body">No crop data available</p>
            </div>
          </div>
        ) : (
          <div className="h-full">
            <ResponsiveContainer width="100%" height="60%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percentage }) => `${percentage}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="farmers"
                  stroke="var(--color-border)"
                  strokeWidth={2}
                >
                  {data?.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={COLORS?.[index % COLORS?.length]}
                      fillOpacity={selectedCrop && selectedCrop !== entry?.name ? 0.3 : 1}
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            
            {/* Custom Legend */}
            <div className="h-40 overflow-y-auto">
              <CustomLegend payload={data?.map((item, index) => ({
                value: item?.name,
                color: COLORS?.[index % COLORS?.length]
              }))} />
            </div>
          </div>
        )}
      </div>

      {/* Summary Stats */}
      <div className="p-4 border-t border-border">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-lg font-heading font-bold text-foreground">
              {data?.reduce((sum, crop) => sum + crop?.farmers, 0)?.toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground">Total Farmers</p>
          </div>
          <div>
            <p className="text-lg font-heading font-bold text-foreground">
              {data?.reduce((sum, crop) => sum + crop?.area, 0)?.toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground">Total Area (ha)</p>
          </div>
          <div>
            <p className="text-lg font-heading font-bold text-foreground">
              {data?.length}
            </p>
            <p className="text-xs text-muted-foreground">Crop Types</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CropDistributionChart;
