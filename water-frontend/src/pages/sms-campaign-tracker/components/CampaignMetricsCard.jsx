import React from 'react';
import Icon from '../../../components/AppIcon';

const CampaignMetricsCard = ({ title, value, subtitle, icon, trend, trendValue, color = 'primary' }) => {
  const colorClasses = {
    primary: 'bg-primary/10 text-primary border-primary/20',
    success: 'bg-success/10 text-success border-success/20',
    warning: 'bg-warning/10 text-warning border-warning/20',
    error: 'bg-error/10 text-error border-error/20'
  };

  const iconBgClasses = {
    primary: 'bg-primary text-primary-foreground',
    success: 'bg-success text-success-foreground',
    warning: 'bg-warning text-warning-foreground',
    error: 'bg-error text-error-foreground'
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow duration-200">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-3">
            <div className={`p-2 rounded-lg ${iconBgClasses?.[color]}`}>
              <Icon name={icon} size={20} />
            </div>
            <h3 className="font-heading font-medium text-sm text-muted-foreground">{title}</h3>
          </div>
          
          <div className="space-y-1">
            <p className="text-2xl font-heading font-semibold text-foreground">{value}</p>
            {subtitle && (
              <p className="text-sm font-body text-muted-foreground">{subtitle}</p>
            )}
          </div>
        </div>

        {trend && (
          <div className={`flex items-center space-x-1 px-2 py-1 rounded-md text-xs font-caption ${colorClasses?.[color]}`}>
            <Icon 
              name={trend === 'up' ? 'TrendingUp' : trend === 'down' ? 'TrendingDown' : 'Minus'} 
              size={12} 
            />
            <span>{trendValue}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default CampaignMetricsCard;