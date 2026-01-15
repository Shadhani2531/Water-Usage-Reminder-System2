import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import GlobalFilterBar from '../../components/ui/GlobalFilterBar';
import KPICard from './components/KPICard';
import IrrigationAlertsPanel from './components/IrrigationAlertsPanel';
import FarmerDistributionMap from './components/FarmerDistributionMap';
import CropDistributionChart from './components/CropDistributionChart';
import WaterUsageTrendsChart from './components/WaterUsageTrendsChart';
import SMSCampaignChart from './components/SMSCampaignChart';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const MainDashboardOverview = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const [filters, setFilters] = useState({});
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Mock data
  const kpiData = [
    {
      title: "Total Registered Farmers",
      value: "12,847",
      subtitle: "Across 8 districts",
      icon: "Users",
      trend: "up",
      trendValue: "+5.2%",
      color: "primary"
    },
    {
      title: "Active SMS Campaigns",
      value: "23",
      subtitle: "This month",
      icon: "MessageSquare",
      trend: "up",
      trendValue: "+12%",
      color: "secondary"
    },
    {
      title: "Water Savings Achieved",
      value: "2.4M L",
      subtitle: "Last 30 days",
      icon: "Droplets",
      trend: "up",
      trendValue: "+8.7%",
      color: "success"
    },
    {
      title: "Urgent Irrigation Alerts",
      value: "7",
      subtitle: "Requires immediate attention",
      icon: "AlertTriangle",
      trend: "down",
      trendValue: "-3",
      color: "warning"
    }
  ];

  const irrigationAlerts = [
    {
      id: 1,
      location: "Pune District - Baramati",
      message: "High temperature (38°C) and low soil moisture detected. Immediate irrigation recommended for sugarcane crops.",
      priority: "urgent",
      weather: "sunny",
      temperature: 38,
      farmersAffected: 245,
      timeAgo: "15 mins ago",
      smsStatus: "sent"
    },
    {
      id: 2,
      location: "Nashik District - Yeola",
      message: "Moderate irrigation needed for onion crops. Weather forecast shows no rain for next 5 days.",
      priority: "moderate",
      weather: "cloudy",
      temperature: 32,
      farmersAffected: 156,
      timeAgo: "1 hour ago",
      smsStatus: "pending"
    },
    {
      id: 3,
      location: "Aurangabad District - Paithan",
      message: "Good soil moisture levels maintained. Continue current irrigation schedule for cotton crops.",
      priority: "low",
      weather: "cloudy",
      temperature: 29,
      farmersAffected: 89,
      timeAgo: "2 hours ago",
      smsStatus: "sent"
    },
    {
      id: 4,
      location: "Kolhapur District - Ichalkaranji",
      message: "Recent rainfall has improved soil moisture. Reduce irrigation frequency for rice crops.",
      priority: "low",
      weather: "rainy",
      temperature: 26,
      farmersAffected: 312,
      timeAgo: "3 hours ago",
      smsStatus: "sent"
    },
    {
      id: 5,
      location: "Solapur District - Pandharpur",
      message: "Critical water shortage detected. Emergency irrigation required for wheat crops.",
      priority: "urgent",
      weather: "sunny",
      temperature: 40,
      farmersAffected: 178,
      timeAgo: "4 hours ago",
      smsStatus: "failed"
    }
  ];

  const mapData = [
    {
      id: 1,
      name: "Pune",
      farmerCount: 2847,
      weather: "sunny",
      irrigationStatus: "moderate",
      coordinates: { lat: 18.5204, lng: 73.8567 }
    },
    {
      id: 2,
      name: "Nashik",
      farmerCount: 1923,
      weather: "cloudy",
      irrigationStatus: "good",
      coordinates: { lat: 19.9975, lng: 73.7898 }
    },
    {
      id: 3,
      name: "Aurangabad",
      farmerCount: 1654,
      weather: "sunny",
      irrigationStatus: "critical",
      coordinates: { lat: 19.8762, lng: 75.3433 }
    },
    {
      id: 4,
      name: "Nagpur",
      farmerCount: 1432,
      weather: "cloudy",
      irrigationStatus: "good",
      coordinates: { lat: 21.1458, lng: 79.0882 }
    },
    {
      id: 5,
      name: "Kolhapur",
      farmerCount: 1289,
      weather: "rainy",
      irrigationStatus: "good",
      coordinates: { lat: 16.7050, lng: 74.2433 }
    },
    {
      id: 6,
      name: "Solapur",
      farmerCount: 1156,
      weather: "sunny",
      irrigationStatus: "critical",
      coordinates: { lat: 17.6599, lng: 75.9064 }
    },
    {
      id: 7,
      name: "Ahmednagar",
      farmerCount: 1034,
      weather: "cloudy",
      irrigationStatus: "moderate",
      coordinates: { lat: 19.0948, lng: 74.7480 }
    },
    {
      id: 8,
      name: "Satara",
      farmerCount: 912,
      weather: "rainy",
      irrigationStatus: "good",
      coordinates: { lat: 17.6805, lng: 74.0183 }
    }
  ];

  const cropDistributionData = [
    { name: "Rice (धान)", farmers: 3245, area: 12450, percentage: 25.2 },
    { name: "Sugarcane (गन्ना)", farmers: 2876, area: 8920, percentage: 22.4 },
    { name: "Cotton (कपास)", farmers: 2134, area: 7650, percentage: 16.6 },
    { name: "Wheat (गहूं)", farmers: 1987, area: 6780, percentage: 15.5 },
    { name: "Soybean (सोयाबीन)", farmers: 1456, area: 4320, percentage: 11.3 },
    { name: "Onion (प्याज)", farmers: 789, area: 2100, percentage: 6.1 },
    { name: "Maize (मक्का)", farmers: 360, area: 890, percentage: 2.8 }
  ];

  const waterUsageTrendsData = [
    { month: "Apr 2024", usage: 245000, savings: 32000, rainfall: 12, efficiency: 78 },
    { month: "May 2024", usage: 289000, savings: 45000, rainfall: 8, efficiency: 82 },
    { month: "Jun 2024", usage: 312000, savings: 67000, rainfall: 145, efficiency: 85 },
    { month: "Jul 2024", usage: 198000, savings: 89000, rainfall: 287, efficiency: 91 },
    { month: "Aug 2024", usage: 167000, savings: 112000, rainfall: 234, efficiency: 94 },
    { month: "Sep 2024", usage: 234000, savings: 78000, rainfall: 89, efficiency: 87 }
  ];

  const smsCampaignData = [
    {
      campaign: "Irrigation Alert - Week 1",
      sent: 2847,
      delivered: 2756,
      read: 2234,
      responded: 1876,
      deliveryRate: 96.8,
      responseRate: 65.9,
      openRate: 78.5,
      actionRate: 45.2,
      failed: 91,
      pending: 0
    },
    {
      campaign: "Weather Advisory - Week 2",
      sent: 3156,
      delivered: 3089,
      read: 2567,
      responded: 1923,
      deliveryRate: 97.9,
      responseRate: 60.9,
      openRate: 81.3,
      actionRate: 42.8,
      failed: 67,
      pending: 0
    },
    {
      campaign: "Crop Care Tips - Week 3",
      sent: 2934,
      delivered: 2845,
      read: 2123,
      responded: 1654,
      deliveryRate: 97.0,
      responseRate: 56.4,
      openRate: 72.4,
      actionRate: 38.9,
      failed: 89,
      pending: 0
    },
    {
      campaign: "Water Conservation - Week 4",
      sent: 3245,
      delivered: 3178,
      read: 2789,
      responded: 2234,
      deliveryRate: 97.9,
      responseRate: 68.8,
      openRate: 85.9,
      actionRate: 52.1,
      failed: 67,
      pending: 0
    }
  ];

  useEffect(() => {
    // Check for saved language preference
    const savedLanguage = localStorage.getItem('preferred-language');
    if (savedLanguage) {
      setCurrentLanguage(savedLanguage);
    }

    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    // Auto-refresh timer
    const refreshTimer = setInterval(() => {
      setLastUpdated(new Date());
    }, 900000); // 15 minutes

    return () => {
      clearTimeout(timer);
      clearInterval(refreshTimer);
    };
  }, []);

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleDistrictSelect = (district) => {
    setSelectedDistrict(district);
  };

  const handleExportData = (type) => {
    // Mock export functionality
    console.log(`Exporting ${type} data...`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <GlobalFilterBar onFiltersChange={handleFiltersChange} />
        
        <div className="p-6 space-y-6">
          {/* Page Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-heading font-bold text-foreground">
                {currentLanguage === 'hi' ? 'मुख्य डैशबोर्ड अवलोकन' : 
                 currentLanguage === 'mr'? 'मुख्य डॅशबोर्ड विहंगावलोकन' : 'Main Dashboard Overview'}
              </h1>
              <p className="text-muted-foreground font-body">
                {currentLanguage === 'hi' ? 'कृषि विस्तार अधिकारियों के लिए व्यापक कमांड केंद्र' :
                 currentLanguage === 'mr'? 'कृषी विस्तार अधिकाऱ्यांसाठी व्यापक कमांड सेंटर' : 'Comprehensive command center for agricultural extension officers'}
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="text-xs text-muted-foreground">
                Last updated: {lastUpdated?.toLocaleTimeString()}
              </div>
              <Button variant="outline" size="sm" iconName="Download" onClick={() => handleExportData('dashboard')}>
                Export Report
              </Button>
              <Button variant="default" size="sm" iconName="RefreshCw">
                Refresh Data
              </Button>
            </div>
          </div>

          {/* KPI Cards Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {kpiData?.map((kpi, index) => (
              <KPICard
                key={index}
                title={kpi?.title}
                value={kpi?.value}
                subtitle={kpi?.subtitle}
                icon={kpi?.icon}
                trend={kpi?.trend}
                trendValue={kpi?.trendValue}
                color={kpi?.color}
                isLoading={isLoading}
              />
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            {/* Map Section */}
            <div className="xl:col-span-8">
              <FarmerDistributionMap
                mapData={mapData}
                selectedDistrict={selectedDistrict}
                onDistrictSelect={handleDistrictSelect}
                isLoading={isLoading}
              />
            </div>

            {/* Alerts Panel */}
            <div className="xl:col-span-4">
              <IrrigationAlertsPanel
                alerts={irrigationAlerts}
                isLoading={isLoading}
              />
            </div>
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {/* Crop Distribution Chart */}
            <div className="lg:col-span-1">
              <CropDistributionChart
                data={cropDistributionData}
                isLoading={isLoading}
              />
            </div>

            {/* Water Usage Trends Chart */}
            <div className="lg:col-span-1">
              <WaterUsageTrendsChart
                data={waterUsageTrendsData}
                isLoading={isLoading}
              />
            </div>

            {/* SMS Campaign Chart */}
            <div className="lg:col-span-2 xl:col-span-1">
              <SMSCampaignChart
                data={smsCampaignData}
                isLoading={isLoading}
              />
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="font-heading font-semibold text-foreground mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
                <Icon name="Send" size={24} className="text-primary" />
                <span className="text-sm font-medium">Send SMS Alert</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-auto p-4 flex flex-col items-center space-y-2"
                onClick={() => window.location.href = '/farmer-registration'}
              >
                <Icon name="UserPlus" size={24} className="text-secondary" />
                <span className="text-sm font-medium">Register Farmer</span>
              </Button>
              <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
                <Icon name="CloudRain" size={24} className="text-accent" />
                <span className="text-sm font-medium">Weather Report</span>
              </Button>
              <Button variant="outline" className="h-auto p-4 flex flex-col items-center space-y-2">
                <Icon name="BarChart3" size={24} className="text-success" />
                <span className="text-sm font-medium">Generate Report</span>
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MainDashboardOverview;