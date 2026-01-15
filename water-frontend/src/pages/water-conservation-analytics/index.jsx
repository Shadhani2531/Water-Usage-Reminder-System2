import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import GlobalFilterBar from '../../components/ui/GlobalFilterBar';
import ConservationKPIStrip from './components/ConservationKPIStrip';
import WaterUsageTrendsChart from './components/WaterUsageTrendsChart';
import ConservationMethodsChart from './components/ConservationMethodsChart';
import RegionalPerformanceHeatmap from './components/RegionalPerformanceHeatmap';
import IrrigationYieldCorrelation from './components/IrrigationYieldCorrelation';
import ConservationLeaderboard from './components/ConservationLeaderboard';
import WaterSourceUtilizationGrid from './components/WaterSourceUtilizationGrid';
import IoTSensorPlaceholder from './components/IoTSensorPlaceholder';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const WaterConservationAnalytics = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [activeTab, setActiveTab] = useState('overview');
  const [filters, setFilters] = useState({});

  useEffect(() => {
    const savedLanguage = localStorage.getItem('preferred-language');
    if (savedLanguage) {
      setCurrentLanguage(savedLanguage);
    }
  }, []);

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const tabOptions = [
    { id: 'overview', label: 'Overview', icon: 'BarChart3' },
    { id: 'analysis', label: 'Analysis', icon: 'TrendingUp' },
    { id: 'reports', label: 'Reports', icon: 'FileText' }
  ];

  const generateReport = (type) => {
    // Mock report generation
    console.log(`Generating ${type} report...`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        <GlobalFilterBar onFiltersChange={handleFiltersChange} />
        
        <main className="px-6 py-8">
          {/* Page Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Water Conservation Analytics
              </h1>
              <p className="text-muted-foreground">
                Comprehensive analysis of irrigation effectiveness and water conservation achievements
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                size="sm"
                iconName="Download"
                iconPosition="left"
                onClick={() => generateReport('conservation')}
              >
                Export Report
              </Button>
              <Button
                variant="outline"
                size="sm"
                iconName="FileText"
                iconPosition="left"
                onClick={() => generateReport('compliance')}
              >
                Compliance Report
              </Button>
              <Button
                variant="default"
                size="sm"
                iconName="RefreshCw"
                iconPosition="left"
              >
                Refresh Data
              </Button>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex items-center space-x-1 mb-8 bg-muted p-1 rounded-lg w-fit">
            {tabOptions?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`
                  flex items-center space-x-2 px-4 py-2 rounded-md font-medium text-sm transition-all duration-200
                  ${activeTab === tab?.id
                    ? 'bg-card text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground hover:bg-card/50'
                  }
                `}
              >
                <Icon name={tab?.icon} size={16} />
                <span>{tab?.label}</span>
              </button>
            ))}
          </div>

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* KPI Strip */}
              <ConservationKPIStrip />

              {/* Main Analytics Grid */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Left Column - Charts (2/3 width) */}
                <div className="xl:col-span-2 space-y-8">
                  <WaterUsageTrendsChart />
                  <ConservationMethodsChart />
                  <RegionalPerformanceHeatmap />
                </div>

                {/* Right Column - Leaderboard (1/3 width) */}
                <div className="xl:col-span-1">
                  <ConservationLeaderboard />
                </div>
              </div>

              {/* Correlation Analysis */}
              <IrrigationYieldCorrelation />
            </div>
          )}

          {/* Analysis Tab */}
          {activeTab === 'analysis' && (
            <div className="space-y-8">
              {/* Data Grid */}
              <WaterSourceUtilizationGrid />
              
              {/* IoT Integration */}
              <IoTSensorPlaceholder />
              
              {/* Additional Analysis Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                <div className="bg-card border border-border rounded-lg p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-2 bg-blue-50 rounded-lg">
                      <Icon name="Calendar" size={20} className="text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Seasonal Patterns</h3>
                      <p className="text-sm text-muted-foreground">Water usage by season</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Monsoon</span>
                      <span className="font-medium text-foreground">-45%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Winter</span>
                      <span className="font-medium text-foreground">+23%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Summer</span>
                      <span className="font-medium text-foreground">+67%</span>
                    </div>
                  </div>
                </div>

                <div className="bg-card border border-border rounded-lg p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-2 bg-green-50 rounded-lg">
                      <Icon name="Target" size={20} className="text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Conservation Goals</h3>
                      <p className="text-sm text-muted-foreground">Progress tracking</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm text-muted-foreground">Annual Target</span>
                        <span className="font-medium text-foreground">73%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div className="bg-green-600 h-2 rounded-full" style={{ width: '73%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm text-muted-foreground">Monthly Target</span>
                        <span className="font-medium text-foreground">89%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: '89%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-card border border-border rounded-lg p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-2 bg-amber-50 rounded-lg">
                      <Icon name="AlertTriangle" size={20} className="text-amber-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Alerts & Recommendations</h3>
                      <p className="text-sm text-muted-foreground">Active notifications</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-sm">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      <span className="text-foreground">3 High water usage alerts</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      <span className="text-foreground">7 Maintenance reminders</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-foreground">12 Optimization suggestions</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Reports Tab */}
          {activeTab === 'reports' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {/* Government Compliance Report */}
                <div className="bg-card border border-border rounded-lg p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-2 bg-blue-50 rounded-lg">
                      <Icon name="FileText" size={20} className="text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Government Compliance</h3>
                      <p className="text-sm text-muted-foreground">Official documentation</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Button variant="outline" size="sm" fullWidth iconName="Download" iconPosition="left">
                      Water Usage Report
                    </Button>
                    <Button variant="outline" size="sm" fullWidth iconName="Download" iconPosition="left">
                      Conservation Certificate
                    </Button>
                    <Button variant="outline" size="sm" fullWidth iconName="Download" iconPosition="left">
                      Farmer Recognition List
                    </Button>
                  </div>
                </div>

                {/* Analytics Reports */}
                <div className="bg-card border border-border rounded-lg p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-2 bg-green-50 rounded-lg">
                      <Icon name="BarChart3" size={20} className="text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Analytics Reports</h3>
                      <p className="text-sm text-muted-foreground">Data insights</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Button variant="outline" size="sm" fullWidth iconName="Download" iconPosition="left">
                      Trend Analysis
                    </Button>
                    <Button variant="outline" size="sm" fullWidth iconName="Download" iconPosition="left">
                      Efficiency Metrics
                    </Button>
                    <Button variant="outline" size="sm" fullWidth iconName="Download" iconPosition="left">
                      ROI Analysis
                    </Button>
                  </div>
                </div>

                {/* Custom Reports */}
                <div className="bg-card border border-border rounded-lg p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-2 bg-purple-50 rounded-lg">
                      <Icon name="Settings" size={20} className="text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Custom Reports</h3>
                      <p className="text-sm text-muted-foreground">Tailored analysis</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Button variant="outline" size="sm" fullWidth iconName="Plus" iconPosition="left">
                      Create Report
                    </Button>
                    <Button variant="outline" size="sm" fullWidth iconName="Calendar" iconPosition="left">
                      Schedule Report
                    </Button>
                    <Button variant="outline" size="sm" fullWidth iconName="Share" iconPosition="left">
                      Share Template
                    </Button>
                  </div>
                </div>
              </div>

              {/* Recent Reports */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Recent Reports</h3>
                <div className="space-y-3">
                  {[
                    { name: 'Monthly Conservation Summary - September 2024', date: '2024-09-28', type: 'PDF', size: '2.4 MB' },
                    { name: 'District Performance Analysis - Q3 2024', date: '2024-09-25', type: 'Excel', size: '1.8 MB' },
                    { name: 'Farmer Recognition List - September 2024', date: '2024-09-22', type: 'PDF', size: '856 KB' },
                    { name: 'Water Usage Compliance Report', date: '2024-09-20', type: 'PDF', size: '3.2 MB' }
                  ]?.map((report, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Icon name="FileText" size={16} className="text-muted-foreground" />
                        <div>
                          <p className="font-medium text-foreground">{report?.name}</p>
                          <p className="text-sm text-muted-foreground">{report?.date} • {report?.type} • {report?.size}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" iconName="Download" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default WaterConservationAnalytics;