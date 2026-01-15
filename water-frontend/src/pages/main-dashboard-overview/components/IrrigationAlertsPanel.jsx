import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const IrrigationAlertsPanel = () => {
  const [alerts, setAlerts] = useState([]);
  const [filter, setFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/alerts")
      .then((res) => res.json())
      .then((data) => {
        // Map backend alerts into UI-friendly format
        const enriched = data.map((a, i) => {
          // Priority rules
          let priority = 'low';
          if (a.Message?.toLowerCase().includes('urgent')) priority = 'urgent';
          else if (a.Message?.toLowerCase().includes('moderate')) priority = 'moderate';

          // Weather stub (later link with /weather if needed)
          const weathers = ['sunny', 'cloudy', 'rainy', 'stormy'];
          const weather = weathers[i % weathers.length];

          // Fake farmers affected & SMS status
          const farmersAffected = Math.floor(Math.random() * 200) + 20;
          const smsStatus = ['sent', 'pending', 'failed'][i % 3];

          return {
            id: a.AlertID || i,
            location: a.District,
            message: a.Message,
            date: a.Date,
            priority,
            weather,
            temperature: Math.floor(Math.random() * 10) + 25, // 25–35 °C
            farmersAffected,
            smsStatus,
            timeAgo: '2h ago'
          };
        });

        setAlerts(enriched);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching alerts:", err);
        setIsLoading(false);
      });
  }, []);

  const getAlertIcon = (priority) => {
    switch (priority) {
      case 'urgent': return 'AlertTriangle';
      case 'moderate': return 'Info';
      case 'low': return 'CheckCircle';
      default: return 'Bell';
    }
  };

  const getAlertColor = (priority) => {
    switch (priority) {
      case 'urgent': return 'text-error bg-error/10 border-error/20';
      case 'moderate': return 'text-warning bg-warning/10 border-warning/20';
      case 'low': return 'text-success bg-success/10 border-success/20';
      default: return 'text-muted-foreground bg-muted/10 border-border';
    }
  };

  const getWeatherIcon = (condition) => {
    switch (condition) {
      case 'sunny': return 'Sun';
      case 'cloudy': return 'Cloud';
      case 'rainy': return 'CloudRain';
      case 'stormy': return 'CloudLightning';
      default: return 'CloudSun';
    }
  };

  const filteredAlerts = alerts?.filter(alert =>
    filter === 'all' || alert?.priority === filter
  );

  const filterOptions = [
    { value: 'all', label: 'All Alerts', count: alerts?.length },
    { value: 'urgent', label: 'Urgent', count: alerts?.filter(a => a?.priority === 'urgent')?.length },
    { value: 'moderate', label: 'Moderate', count: alerts?.filter(a => a?.priority === 'moderate')?.length },
    { value: 'low', label: 'Low', count: alerts?.filter(a => a?.priority === 'low')?.length }
  ];

  if (isLoading) {
    return (
      <div className="bg-card border border-border rounded-lg h-full">
        <div className="p-4 border-b border-border">
          <div className="w-32 h-6 bg-muted rounded animate-pulse"></div>
        </div>
        <div className="p-4 space-y-4">
          {[1, 2, 3, 4]?.map(i => (
            <div key={i} className="animate-pulse">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-muted rounded-lg"></div>
                <div className="flex-1 space-y-2">
                  <div className="w-full h-4 bg-muted rounded"></div>
                  <div className="w-3/4 h-3 bg-muted rounded"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-heading font-semibold text-foreground">Irrigation Alerts</h3>
          <Button variant="ghost" size="sm" iconName="RefreshCw" onClick={() => window.location.reload()}>
            Refresh
          </Button>
        </div>
        
        {/* Filter Tabs */}
        <div className="flex space-x-1 bg-muted rounded-lg p-1">
          {filterOptions?.map(option => (
            <button
              key={option?.value}
              onClick={() => setFilter(option?.value)}
              className={`
                flex-1 px-3 py-2 text-xs font-medium rounded-md transition-all duration-150
                ${filter === option?.value
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
                }
              `}
            >
              {option?.label}
              {option?.count > 0 && (
                <span className="ml-1 px-1.5 py-0.5 bg-primary/20 text-primary rounded-full text-xs">
                  {option?.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Alerts List */}
      <div className="flex-1 overflow-y-auto p-4">
        {filteredAlerts?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="CheckCircle" size={48} className="mx-auto text-success mb-4" />
            <p className="text-muted-foreground font-body">No alerts for selected filter</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredAlerts?.map(alert => (
              <div
                key={alert?.id}
                className={`border rounded-lg p-4 transition-all duration-200 hover:shadow-md ${getAlertColor(alert?.priority)}`}
              >
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    <Icon name={getAlertIcon(alert?.priority)} size={20} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-body font-medium text-foreground truncate">
                        {alert?.location}
                      </h4>
                      <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                        <Icon name={getWeatherIcon(alert?.weather)} size={14} />
                        <span>{alert?.temperature}°C</span>
                      </div>
                    </div>
                    
                    <p className="text-sm text-foreground mb-3 line-clamp-2">
                      {alert?.message}
                    </p>
                    
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center space-x-2">
                        <Icon name="Users" size={12} />
                        <span>{alert?.farmersAffected} farmers</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Icon name="Clock" size={12} />
                        <span>{alert?.timeAgo}</span>
                      </div>
                    </div>
                    
                    {alert?.smsStatus && (
                      <div className="mt-2 pt-2 border-t border-border/50">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">SMS Alert:</span>
                          <div className={`
                            flex items-center space-x-1
                            ${alert?.smsStatus === 'sent' ? 'text-success' : 
                              alert?.smsStatus === 'pending' ? 'text-warning' : 'text-error'}
                          `}>
                            <Icon 
                              name={alert?.smsStatus === 'sent' ? 'CheckCircle' : 
                                    alert?.smsStatus === 'pending' ? 'Clock' : 'XCircle'} 
                              size={12} 
                            />
                            <span className="capitalize">{alert?.smsStatus}</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default IrrigationAlertsPanel;
