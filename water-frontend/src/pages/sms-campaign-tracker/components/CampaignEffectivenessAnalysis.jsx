import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CampaignEffectivenessAnalysis = () => {
  const [selectedView, setSelectedView] = useState('response-rate');

  const responseRateData = [
    { name: 'Responded', value: 68, color: 'var(--color-success)' },
    { name: 'No Response', value: 32, color: 'var(--color-muted)' }
  ];

  const campaignPerformanceData = [
    { campaign: 'Weather Alerts', sent: 2450, delivered: 2380, responded: 1890, effectiveness: 77.1 },
    { campaign: 'Irrigation Advisory', sent: 1850, delivered: 1798, responded: 1345, effectiveness: 74.8 },
    { campaign: 'Crop Guidance', sent: 1650, delivered: 1612, responded: 1128, effectiveness: 70.0 },
    { campaign: 'Pest Management', sent: 1200, delivered: 1176, responded: 756, effectiveness: 64.3 },
    { campaign: 'Market Prices', sent: 980, delivered: 961, responded: 673, effectiveness: 70.0 },
    { campaign: 'Gov. Schemes', sent: 750, delivered: 735, responded: 441, effectiveness: 60.0 }
  ];

  const weatherCorrelationData = [
    { condition: 'Heavy Rain Alert', messages: 850, actions: 680, correlation: 80.0 },
    { condition: 'Drought Warning', messages: 650, actions: 520, correlation: 80.0 },
    { condition: 'Temperature Alert', messages: 450, actions: 315, correlation: 70.0 },
    { condition: 'Humidity Advisory', messages: 380, actions: 228, correlation: 60.0 },
    { condition: 'Wind Speed Alert', messages: 280, actions: 140, correlation: 50.0 }
  ];

  const languageEngagementData = [
    { language: 'Hindi', messages: 4200, responses: 3024, rate: 72.0 },
    { language: 'Marathi', messages: 2800, responses: 1960, rate: 70.0 },
    { language: 'English', messages: 1880, responses: 1316, rate: 70.0 }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-lg">
          <p className="font-heading font-medium text-sm text-popover-foreground mb-2">{label}</p>
          {payload?.map((entry, index) => (
            <div key={index} className="flex items-center space-x-2 text-xs font-body">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: entry?.color }}
              />
              <span className="text-muted-foreground">{entry?.name}:</span>
              <span className="font-medium text-popover-foreground">
                {typeof entry?.value === 'number' ? entry?.value?.toLocaleString('en-IN') : entry?.value}
                {entry?.name?.includes('Rate') || entry?.name?.includes('Effectiveness') ? '%' : ''}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  const viewOptions = [
    { key: 'response-rate', label: 'Response Rate', icon: 'MessageCircle' },
    { key: 'campaign-performance', label: 'Campaign Performance', icon: 'BarChart3' },
    { key: 'weather-correlation', label: 'Weather Correlation', icon: 'CloudRain' },
    { key: 'language-engagement', label: 'Language Engagement', icon: 'Globe' }
  ];

  const renderChart = () => {
    switch (selectedView) {
      case 'response-rate':
        return (
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={responseRateData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {responseRateData?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry?.color} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value) => [`${value}%`, 'Percentage']}
                  contentStyle={{
                    backgroundColor: 'var(--color-popover)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        );

      case 'campaign-performance':
        return (
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={campaignPerformanceData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis 
                  dataKey="campaign" 
                  stroke="var(--color-muted-foreground)"
                  fontSize={12}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Bar dataKey="sent" fill="var(--color-muted)" name="Messages Sent" />
                <Bar dataKey="delivered" fill="var(--color-primary)" name="Delivered" />
                <Bar dataKey="responded" fill="var(--color-success)" name="Responded" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        );

      case 'weather-correlation':
        return (
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weatherCorrelationData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis 
                  dataKey="condition" 
                  stroke="var(--color-muted-foreground)"
                  fontSize={12}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Bar dataKey="messages" fill="var(--color-secondary)" name="Messages Sent" />
                <Bar dataKey="actions" fill="var(--color-accent)" name="Actions Taken" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        );

      case 'language-engagement':
        return (
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={languageEngagementData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis 
                  dataKey="language" 
                  stroke="var(--color-muted-foreground)"
                  fontSize={12}
                />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Bar dataKey="messages" fill="var(--color-primary)" name="Messages Sent" />
                <Bar dataKey="responses" fill="var(--color-success)" name="Responses" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        );

      default:
        return null;
    }
  };

  const getInsights = () => {
    switch (selectedView) {
      case 'response-rate':
        return [
          { icon: 'TrendingUp', text: '68% overall response rate across all campaigns', color: 'success' },
          { icon: 'Users', text: '32% farmers yet to respond to recent messages', color: 'warning' },
          { icon: 'Target', text: 'Weather alerts show highest engagement rates', color: 'primary' }
        ];

      case 'campaign-performance':
        return [
          { icon: 'Award', text: 'Weather Alerts lead with 77.1% effectiveness', color: 'success' },
          { icon: 'TrendingDown', text: 'Government Schemes need improvement (60%)', color: 'warning' },
          { icon: 'MessageSquare', text: 'Average delivery rate: 97.8% across campaigns', color: 'primary' }
        ];

      case 'weather-correlation':
        return [
          { icon: 'CloudRain', text: 'Rain alerts drive 80% irrigation action rate', color: 'success' },
          { icon: 'Thermometer', text: 'Temperature alerts show 70% correlation', color: 'primary' },
          { icon: 'Wind', text: 'Wind alerts need better targeting (50%)', color: 'warning' }
        ];

      case 'language-engagement':
        return [
          { icon: 'Globe', text: 'Hindi messages show highest engagement (72%)', color: 'success' },
          { icon: 'Users', text: 'Consistent 70% response across all languages', color: 'primary' },
          { icon: 'MessageCircle', text: 'Language preference impacts response timing', color: 'warning' }
        ];

      default:
        return [];
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-heading font-semibold text-lg text-foreground">Campaign Effectiveness Analysis</h3>
          <p className="text-sm font-body text-muted-foreground">
            Correlation between weather alerts and farmer irrigation actions
          </p>
        </div>
        
        <Button
          variant="outline"
          size="sm"
          iconName="Download"
          iconPosition="left"
        >
          Export Report
        </Button>
      </div>
      {/* View Selector */}
      <div className="flex flex-wrap gap-2 mb-6">
        {viewOptions?.map((option) => (
          <Button
            key={option?.key}
            variant={selectedView === option?.key ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedView(option?.key)}
            iconName={option?.icon}
            iconPosition="left"
          >
            {option?.label}
          </Button>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <div className="lg:col-span-2">
          {renderChart()}
        </div>

        {/* Insights */}
        <div className="space-y-4">
          <h4 className="font-heading font-medium text-foreground">Key Insights</h4>
          
          {getInsights()?.map((insight, index) => {
            const colorClasses = {
              success: 'text-success bg-success/10',
              warning: 'text-warning bg-warning/10',
              primary: 'text-primary bg-primary/10',
              error: 'text-error bg-error/10'
            };

            return (
              <div key={index} className="flex items-start space-x-3 p-3 bg-muted/50 rounded-lg">
                <div className={`p-2 rounded-lg ${colorClasses?.[insight?.color]}`}>
                  <Icon name={insight?.icon} size={16} />
                </div>
                <p className="text-sm font-body text-foreground flex-1">{insight?.text}</p>
              </div>
            );
          })}

          {/* Quick Stats */}
          <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-lg">
            <h5 className="font-heading font-medium text-sm text-foreground mb-3">Quick Stats</h5>
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-body">
                <span className="text-muted-foreground">Total Messages:</span>
                <span className="font-medium text-foreground">8,880</span>
              </div>
              <div className="flex justify-between text-xs font-body">
                <span className="text-muted-foreground">Avg. Response Time:</span>
                <span className="font-medium text-foreground">2.3 hours</span>
              </div>
              <div className="flex justify-between text-xs font-body">
                <span className="text-muted-foreground">Cost Efficiency:</span>
                <span className="font-medium text-foreground">₹0.15/msg</span>
              </div>
              <div className="flex justify-between text-xs font-body">
                <span className="text-muted-foreground">Network Coverage:</span>
                <span className="font-medium text-foreground">98.2%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignEffectivenessAnalysis;