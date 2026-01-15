import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WeatherAlertsPanel = () => {
  const [selectedAlert, setSelectedAlert] = useState(null);

  const weatherAlerts = [
    {
      id: 'alert-001',
      type: 'severe',
      title: 'Heavy Rainfall Warning',
      description: 'Expected rainfall of 50-75mm in next 24 hours. Immediate irrigation suspension recommended.',
      severity: 'high',
      icon: 'CloudRain',
      timestamp: '2025-09-28 09:30 AM',
      affectedDistricts: ['Pune', 'Nashik', 'Aurangabad'],
      smsStatus: {
        sent: 1247,
        delivered: 1198,
        failed: 49,
        pending: 0
      },
      actions: ['Suspend Irrigation', 'Send SMS Alert', 'Update Schedule'],
      color: 'red'
    },
    {
      id: 'alert-002',
      type: 'moderate',
      title: 'High Temperature Alert',
      description: 'Temperature expected to reach 38°C. Increase irrigation frequency for sensitive crops.',
      severity: 'medium',
      icon: 'Thermometer',
      timestamp: '2025-09-28 08:15 AM',
      affectedDistricts: ['Solapur', 'Kolhapur'],
      smsStatus: {
        sent: 892,
        delivered: 876,
        failed: 16,
        pending: 0
      },
      actions: ['Increase Irrigation', 'Send Advisory', 'Monitor Crops'],
      color: 'orange'
    },
    {
      id: 'alert-003',
      type: 'advisory',
      title: 'Optimal Irrigation Window',
      description: 'Weather conditions favorable for irrigation. Humidity at 65%, no rainfall expected.',
      severity: 'low',
      icon: 'Sun',
      timestamp: '2025-09-28 07:00 AM',
      affectedDistricts: ['Satara', 'Ahmednagar'],
      smsStatus: {
        sent: 634,
        delivered: 628,
        failed: 6,
        pending: 0
      },
      actions: ['Schedule Irrigation', 'Send Reminder', 'Update Farmers'],
      color: 'green'
    },
    {
      id: 'alert-004',
      type: 'wind',
      title: 'Strong Wind Advisory',
      description: 'Wind speeds of 25-30 km/h expected. Avoid sprinkler irrigation during peak hours.',
      severity: 'medium',
      icon: 'Wind',
      timestamp: '2025-09-28 06:45 AM',
      affectedDistricts: ['Nagpur'],
      smsStatus: {
        sent: 456,
        delivered: 445,
        failed: 11,
        pending: 0
      },
      actions: ['Adjust Irrigation Method', 'Send Warning', 'Monitor Wind'],
      color: 'blue'
    }
  ];

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'border-red-200 bg-red-50';
      case 'medium': return 'border-orange-200 bg-orange-50';
      case 'low': return 'border-green-200 bg-green-50';
      default: return 'border-gray-200 bg-gray-50';
    }
  };

  const getSeverityTextColor = (severity) => {
    switch (severity) {
      case 'high': return 'text-red-700';
      case 'medium': return 'text-orange-700';
      case 'low': return 'text-green-700';
      default: return 'text-gray-700';
    }
  };

  const getSeverityBadgeColor = (severity) => {
    switch (severity) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-orange-100 text-orange-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getIconColor = (color) => {
    switch (color) {
      case 'red': return 'text-red-600';
      case 'orange': return 'text-orange-600';
      case 'green': return 'text-green-600';
      case 'blue': return 'text-blue-600';
      default: return 'text-gray-600';
    }
  };

  const calculateDeliveryRate = (smsStatus) => {
    const total = smsStatus?.sent;
    const delivered = smsStatus?.delivered;
    return total > 0 ? Math.round((delivered / total) * 100) : 0;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-heading font-semibold text-foreground mb-1">
            Weather Alerts
          </h3>
          <p className="text-sm text-muted-foreground">
            Real-time weather warnings and SMS distribution status
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" iconName="Bell" iconPosition="left">
            Settings
          </Button>
          <Button variant="outline" size="sm" iconName="RefreshCw" iconPosition="left">
            Refresh
          </Button>
        </div>
      </div>
      <div className="space-y-4">
        {weatherAlerts?.map((alert) => (
          <div
            key={alert?.id}
            className={`border rounded-lg p-4 cursor-pointer transition-all duration-200 hover:shadow-md ${getSeverityColor(alert?.severity)} ${selectedAlert === alert?.id ? 'ring-2 ring-primary' : ''}`}
            onClick={() => setSelectedAlert(selectedAlert === alert?.id ? null : alert?.id)}
          >
            <div className="flex items-start space-x-3">
              <div className={`p-2 rounded-lg bg-white border ${getSeverityColor(alert?.severity)}`}>
                <Icon name={alert?.icon} size={20} className={getIconColor(alert?.color)} />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <h4 className={`font-heading font-medium ${getSeverityTextColor(alert?.severity)}`}>
                    {alert?.title}
                  </h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-caption ${getSeverityBadgeColor(alert?.severity)}`}>
                    {alert?.severity?.toUpperCase()}
                  </span>
                </div>
                
                <p className="text-sm text-muted-foreground mb-3">
                  {alert?.description}
                </p>
                
                <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Icon name="Clock" size={12} />
                    <span>{alert?.timestamp}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="MapPin" size={12} />
                    <span>{alert?.affectedDistricts?.join(', ')}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="MessageSquare" size={12} />
                    <span>{calculateDeliveryRate(alert?.smsStatus)}% delivered</span>
                  </div>
                </div>
              </div>
              
              <Icon 
                name={selectedAlert === alert?.id ? "ChevronUp" : "ChevronDown"} 
                size={16} 
                className="text-muted-foreground mt-1"
              />
            </div>

            {selectedAlert === alert?.id && (
              <div className="mt-4 pt-4 border-t border-border space-y-4">
                {/* SMS Distribution Status */}
                <div>
                  <h5 className="font-heading font-medium text-foreground mb-2">SMS Distribution Status</h5>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                    <div className="text-center">
                      <div className="text-lg font-heading font-semibold text-foreground">
                        {alert?.smsStatus?.sent}
                      </div>
                      <div className="text-xs text-muted-foreground">Sent</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-heading font-semibold text-green-600">
                        {alert?.smsStatus?.delivered}
                      </div>
                      <div className="text-xs text-muted-foreground">Delivered</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-heading font-semibold text-red-600">
                        {alert?.smsStatus?.failed}
                      </div>
                      <div className="text-xs text-muted-foreground">Failed</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-heading font-semibold text-orange-600">
                        {alert?.smsStatus?.pending}
                      </div>
                      <div className="text-xs text-muted-foreground">Pending</div>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div>
                  <h5 className="font-heading font-medium text-foreground mb-2">Quick Actions</h5>
                  <div className="flex flex-wrap gap-2">
                    {alert?.actions?.map((action, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        className="text-xs"
                      >
                        {action}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Affected Districts Detail */}
                <div>
                  <h5 className="font-heading font-medium text-foreground mb-2">Affected Districts</h5>
                  <div className="flex flex-wrap gap-2">
                    {alert?.affectedDistricts?.map((district, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-muted text-muted-foreground rounded-md text-xs font-caption"
                      >
                        {district}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span>Real-time monitoring</span>
            </div>
            <span>•</span>
            <span>Next update in 12 minutes</span>
          </div>
          <Button variant="ghost" size="sm" iconName="ExternalLink" iconPosition="right">
            View All Alerts
          </Button>
        </div>
      </div>
    </div>
  );
};

export default WeatherAlertsPanel;