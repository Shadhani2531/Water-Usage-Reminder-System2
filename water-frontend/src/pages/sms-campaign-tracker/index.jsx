import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import CampaignMetricsCard from './components/CampaignMetricsCard';
import CampaignChart from './components/CampaignChart';
import LiveMessageLog from './components/LiveMessageLog';
import CampaignFilters from './components/CampaignFilters';
import FarmerSMSTable from './components/FarmerSMSTable';
import CampaignEffectivenessAnalysis from './components/CampaignEffectivenessAnalysis';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const SMSCampaignTracker = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [filters, setFilters] = useState({});
  const [realTimeData, setRealTimeData] = useState({
    totalMessages: 8880,
    deliveryRate: 95.8,
    responseRate: 68.2,
    costPerDelivery: 0.15
  });

  useEffect(() => {
    const savedLanguage = localStorage.getItem('preferred-language');
    if (savedLanguage) {
      setCurrentLanguage(savedLanguage);
    }
  }, []);

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setRealTimeData(prev => ({
        ...prev,
        totalMessages: prev?.totalMessages + Math.floor(Math.random() * 5),
        deliveryRate: Math.min(100, prev?.deliveryRate + (Math.random() - 0.5) * 0.5),
        responseRate: Math.min(100, prev?.responseRate + (Math.random() - 0.5) * 0.3)
      }));
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    console.log('Filters updated:', newFilters);
  };

  const metricsData = [
    {
      title: 'Total Messages Sent',
      value: realTimeData?.totalMessages?.toLocaleString('en-IN'),
      subtitle: 'Last 7 days',
      icon: 'MessageSquare',
      trend: 'up',
      trendValue: '+12.5%',
      color: 'primary'
    },
    {
      title: 'Delivery Success Rate',
      value: `${realTimeData?.deliveryRate?.toFixed(1)}%`,
      subtitle: 'Network performance',
      icon: 'CheckCircle',
      trend: 'up',
      trendValue: '+2.3%',
      color: 'success'
    },
    {
      title: 'Farmer Response Rate',
      value: `${realTimeData?.responseRate?.toFixed(1)}%`,
      subtitle: 'Engagement metric',
      icon: 'Users',
      trend: 'up',
      trendValue: '+5.7%',
      color: 'warning'
    },
    {
      title: 'Cost per Delivery',
      value: `₹${realTimeData?.costPerDelivery?.toFixed(2)}`,
      subtitle: 'Average cost',
      icon: 'IndianRupee',
      trend: 'down',
      trendValue: '-8.2%',
      color: 'error'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        {/* Page Header */}
        <div className="bg-card border-b border-border">
          <div className="px-6 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-heading font-semibold text-foreground">
                  SMS Campaign Tracker
                </h1>
                <p className="text-sm font-body text-muted-foreground mt-1">
                  Monitor communication analytics and farmer engagement across multi-language advisory campaigns
                </p>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2 text-sm font-body text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                    <span>Live Updates</span>
                  </div>
                  <span className="text-border">|</span>
                  <span>Last sync: {new Date()?.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
                
                <Button
                  variant="default"
                  iconName="Plus"
                  iconPosition="left"
                >
                  New Campaign
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <CampaignFilters onFiltersChange={handleFiltersChange} />

        {/* Main Content */}
        <div className="px-6 py-6 space-y-6">
          {/* KPI Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {metricsData?.map((metric, index) => (
              <CampaignMetricsCard
                key={index}
                title={metric?.title}
                value={metric?.value}
                subtitle={metric?.subtitle}
                icon={metric?.icon}
                trend={metric?.trend}
                trendValue={metric?.trendValue}
                color={metric?.color}
              />
            ))}
          </div>

          {/* Main Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Campaign Performance Chart */}
            <div className="lg:col-span-9">
              <CampaignChart data={realTimeData} />
            </div>

            {/* Live Message Log */}
            <div className="lg:col-span-3">
              <LiveMessageLog />
            </div>
          </div>

          {/* Campaign Effectiveness Analysis */}
          <CampaignEffectivenessAnalysis />

          {/* Farmer SMS History Table */}
          <FarmerSMSTable />

          {/* Additional Insights */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Network Coverage */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-secondary/10 text-secondary rounded-lg">
                  <Icon name="Wifi" size={20} />
                </div>
                <div>
                  <h3 className="font-heading font-medium text-foreground">Network Coverage</h3>
                  <p className="text-sm font-body text-muted-foreground">SMS delivery optimization</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-body text-muted-foreground">Airtel</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                      <div className="w-[92%] h-full bg-success rounded-full"></div>
                    </div>
                    <span className="text-sm font-caption text-foreground">92%</span>
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm font-body text-muted-foreground">Jio</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                      <div className="w-[89%] h-full bg-success rounded-full"></div>
                    </div>
                    <span className="text-sm font-caption text-foreground">89%</span>
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm font-body text-muted-foreground">Vi</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                      <div className="w-[85%] h-full bg-warning rounded-full"></div>
                    </div>
                    <span className="text-sm font-caption text-foreground">85%</span>
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm font-body text-muted-foreground">BSNL</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                      <div className="w-[78%] h-full bg-error rounded-full"></div>
                    </div>
                    <span className="text-sm font-caption text-foreground">78%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Message Categories */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-accent/10 text-accent rounded-lg">
                  <Icon name="Tags" size={20} />
                </div>
                <div>
                  <h3 className="font-heading font-medium text-foreground">Message Categories</h3>
                  <p className="text-sm font-body text-muted-foreground">Campaign distribution</p>
                </div>
              </div>
              
              <div className="space-y-3">
                {[
                  { category: 'Weather Alerts', count: 2450, percentage: 28 },
                  { category: 'Irrigation Advisory', count: 1850, percentage: 21 },
                  { category: 'Crop Guidance', count: 1650, percentage: 19 },
                  { category: 'Pest Management', count: 1200, percentage: 14 },
                  { category: 'Market Prices', count: 980, percentage: 11 },
                  { category: 'Gov. Schemes', count: 750, percentage: 7 }
                ]?.map((item, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <div>
                      <span className="text-sm font-body text-foreground">{item?.category}</span>
                      <p className="text-xs font-caption text-muted-foreground">{item?.count?.toLocaleString('en-IN')} messages</p>
                    </div>
                    <span className="text-sm font-caption text-primary font-medium">{item?.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-primary/10 text-primary rounded-lg">
                  <Icon name="Activity" size={20} />
                </div>
                <div>
                  <h3 className="font-heading font-medium text-foreground">Recent Activity</h3>
                  <p className="text-sm font-body text-muted-foreground">Last 24 hours</p>
                </div>
              </div>
              
              <div className="space-y-3">
                {[
                  { time: '2 min ago', action: 'Weather alert sent to 450 farmers', icon: 'CloudRain', color: 'primary' },
                  { time: '15 min ago', action: 'Irrigation advisory delivered', icon: 'Droplets', color: 'success' },
                  { time: '1 hour ago', action: 'Campaign "Pest Control" completed', icon: 'Shield', color: 'warning' },
                  { time: '3 hours ago', action: 'Market price update sent', icon: 'TrendingUp', color: 'secondary' }
                ]?.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className={`
                      p-1.5 rounded-full mt-0.5
                      ${activity?.color === 'primary' ? 'bg-primary/10 text-primary' : ''}
                      ${activity?.color === 'success' ? 'bg-success/10 text-success' : ''}
                      ${activity?.color === 'warning' ? 'bg-warning/10 text-warning' : ''}
                      ${activity?.color === 'secondary' ? 'bg-secondary/10 text-secondary' : ''}
                    `}>
                      <Icon name={activity?.icon} size={12} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-body text-foreground">{activity?.action}</p>
                      <p className="text-xs font-caption text-muted-foreground">{activity?.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SMSCampaignTracker;