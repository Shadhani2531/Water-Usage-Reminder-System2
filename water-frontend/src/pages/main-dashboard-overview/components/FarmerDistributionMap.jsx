import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FarmerDistributionMap = ({ selectedDistrict, onDistrictSelect }) => {
  const [mapData, setMapData] = useState([]);
  const [mapView, setMapView] = useState('farmers'); // farmers, weather, irrigation
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Fetch farmers, weather, and water usage in parallel
    Promise.all([
      fetch("http://127.0.0.1:5000/farmers").then((res) => res.json()),
      fetch("http://127.0.0.1:5000/weather").then((res) => res.json()),
      fetch("http://127.0.0.1:5000/water_usage").then((res) => res.json())
    ])
      .then(([farmers, weather, waterUsage]) => {
        // Group farmers by District
        const districtMap = {};
        farmers.forEach((f) => {
          if (!districtMap[f.District]) {
            districtMap[f.District] = {
              id: f.District,
              name: f.District,
              farmerCount: 0,
              weather: "sunny",          // placeholder before merging
              irrigationStatus: "moderate" // placeholder before merging
            };
          }
          districtMap[f.District].farmerCount += 1;
        });

        // Merge weather info
        weather.forEach((w) => {
          if (districtMap[w.District]) {
            let weatherType = "sunny";
            if (w.Rainfall_mm > 20) weatherType = "rainy";
            else if (w.Humidity > 75) weatherType = "cloudy";
            else if (w.Temperature > 35) weatherType = "stormy";
            districtMap[w.District].weather = weatherType;
          }
        });

        // Merge irrigation info
        waterUsage.forEach((u) => {
          if (districtMap[u.District]) {
            let irrigationStatus = "moderate";
            if (u.WaterUsed_Liters < 1000) irrigationStatus = "critical";
            else if (u.WaterUsed_Liters > 3000) irrigationStatus = "good";
            else irrigationStatus = "moderate";
            districtMap[u.District].irrigationStatus = irrigationStatus;
          }
        });

        setMapData(Object.values(districtMap));
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
        setIsLoading(false);
      });
  }, []);

  const getWeatherOverlay = (weather) => {
    switch (weather) {
      case 'sunny': return 'text-warning';
      case 'cloudy': return 'text-muted-foreground';
      case 'rainy': return 'text-primary';
      case 'stormy': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getWeatherIcon = (weather) => {
    switch (weather) {
      case 'sunny': return 'Sun';
      case 'cloudy': return 'Cloud';
      case 'rainy': return 'CloudRain';
      case 'stormy': return 'CloudLightning';
      default: return 'CloudSun';
    }
  };

  const viewOptions = [
    { value: 'farmers', label: 'Farmer Distribution', icon: 'Users' },
    { value: 'weather', label: 'Weather Overlay', icon: 'CloudSun' },
    { value: 'irrigation', label: 'Irrigation Status', icon: 'Droplets' }
  ];

  if (isLoading) {
    return (
      <div className="bg-card border border-border rounded-lg p-6 h-full">
        <div className="flex items-center justify-between mb-4">
          <div className="w-48 h-6 bg-muted rounded animate-pulse"></div>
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
          <h3 className="font-heading font-semibold text-foreground">
            Maharashtra District Overview
          </h3>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" iconName="Download">
              Export
            </Button>
            <Button variant="ghost" size="sm" iconName="Maximize2">
              Fullscreen
            </Button>
          </div>
        </div>
        
        {/* View Toggle */}
        <div className="flex space-x-1 bg-muted rounded-lg p-1">
          {viewOptions?.map(option => (
            <button
              key={option?.value}
              onClick={() => setMapView(option?.value)}
              className={`
                flex items-center space-x-2 px-3 py-2 text-xs font-medium rounded-md transition-all duration-150
                ${mapView === option?.value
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

      {/* Map Container */}
      <div className="flex-1 p-4">
        <div className="relative w-full h-full bg-muted/20 rounded-lg overflow-hidden">
          {/* Google Maps Iframe */}
          <iframe
            width="100%"
            height="100%"
            loading="lazy"
            title="Maharashtra Districts"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=19.7515,75.7139&z=7&output=embed"
            className="rounded-lg"
          />
          
          {/* Interactive Overlay */}
          <div className="absolute inset-0 pointer-events-none">
            {mapData?.map((district, index) => (
              <div
                key={district?.id}
                className={`
                  absolute transform -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer
                  transition-all duration-200 hover:scale-110
                `}
                style={{
                  left: `${20 + (index % 4) * 20}%`,
                  top: `${20 + Math.floor(index / 4) * 25}%`
                }}
                onClick={() => onDistrictSelect(district)}
              >
                <div className={`
                  relative p-2 bg-card border-2 rounded-lg shadow-lg
                  ${selectedDistrict?.id === district?.id ? 'border-primary' : 'border-border'}
                `}>
                  {mapView === 'weather' && (
                    <Icon 
                      name={getWeatherIcon(district?.weather)} 
                      size={20} 
                      className={getWeatherOverlay(district?.weather)}
                    />
                  )}
                  {mapView === 'farmers' && (
                    <div className="flex items-center space-x-1">
                      <Icon name="Users" size={16} className="text-primary" />
                      <span className="text-xs font-medium">{district?.farmerCount}</span>
                    </div>
                  )}
                  {mapView === 'irrigation' && (
                    <Icon 
                      name="Droplets" 
                      size={20} 
                      className={district?.irrigationStatus === 'good' ? 'text-success' : 
                                district?.irrigationStatus === 'moderate' ? 'text-warning' : 'text-error'}
                    />
                  )}
                  
                  {/* District Name */}
                  <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                    <span className="text-xs font-caption text-foreground bg-card px-2 py-1 rounded border">
                      {district?.name}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FarmerDistributionMap;
