import React, { useState } from 'react';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const CampaignFilters = ({ onFiltersChange, className = '' }) => {
  const [filters, setFilters] = useState({
    campaign: '',
    dateRange: 'last7days',
    language: '',
    status: '',
    district: '',
    cropType: '',
    customStartDate: '',
    customEndDate: ''
  });

  const campaignOptions = [
    { value: '', label: 'All Campaigns' },
    { value: 'weather-alerts', label: 'Weather Alerts' },
    { value: 'irrigation-advisory', label: 'Irrigation Advisory' },
    { value: 'crop-guidance', label: 'Crop Guidance' },
    { value: 'pest-management', label: 'Pest Management' },
    { value: 'market-prices', label: 'Market Prices' },
    { value: 'government-schemes', label: 'Government Schemes' }
  ];

  const dateRangeOptions = [
    { value: 'today', label: 'Today' },
    { value: 'yesterday', label: 'Yesterday' },
    { value: 'last7days', label: 'Last 7 Days' },
    { value: 'last30days', label: 'Last 30 Days' },
    { value: 'thismonth', label: 'This Month' },
    { value: 'lastmonth', label: 'Last Month' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const languageOptions = [
    { value: '', label: 'All Languages' },
    { value: 'en', label: 'English' },
    { value: 'hi', label: 'हिंदी (Hindi)' },
    { value: 'mr', label: 'मराठी (Marathi)' }
  ];

  const statusOptions = [
    { value: '', label: 'All Status' },
    { value: 'delivered', label: 'Delivered' },
    { value: 'pending', label: 'Pending' },
    { value: 'failed', label: 'Failed' },
    { value: 'scheduled', label: 'Scheduled' }
  ];

  const districtOptions = [
    { value: '', label: 'All Districts' },
    { value: 'pune', label: 'Pune' },
    { value: 'nashik', label: 'Nashik' },
    { value: 'aurangabad', label: 'Aurangabad' },
    { value: 'nagpur', label: 'Nagpur' },
    { value: 'kolhapur', label: 'Kolhapur' },
    { value: 'solapur', label: 'Solapur' },
    { value: 'ahmednagar', label: 'Ahmednagar' },
    { value: 'satara', label: 'Satara' }
  ];

  const cropTypeOptions = [
    { value: '', label: 'All Crops' },
    { value: 'rice', label: 'Rice (धान)' },
    { value: 'wheat', label: 'Wheat (गहूं)' },
    { value: 'sugarcane', label: 'Sugarcane (गन्ना)' },
    { value: 'cotton', label: 'Cotton (कपास)' },
    { value: 'soybean', label: 'Soybean (सोयाबीन)' },
    { value: 'maize', label: 'Maize (मक्का)' },
    { value: 'onion', label: 'Onion (प्याज)' },
    { value: 'tomato', label: 'Tomato (टमाटर)' }
  ];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    if (onFiltersChange) {
      onFiltersChange(newFilters);
    }
  };

  const handleReset = () => {
    const resetFilters = {
      campaign: '',
      dateRange: 'last7days',
      language: '',
      status: '',
      district: '',
      cropType: '',
      customStartDate: '',
      customEndDate: ''
    };
    setFilters(resetFilters);
    if (onFiltersChange) {
      onFiltersChange(resetFilters);
    }
  };

  const isCustomDateRange = filters?.dateRange === 'custom';
  const activeFiltersCount = Object.values(filters)?.filter(value => 
    value && value !== 'last7days'
  )?.length;

  return (
    <div className={`bg-card border-b border-border ${className}`}>
      <div className="px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <h3 className="font-heading font-medium text-foreground">Campaign Filters</h3>
            {activeFiltersCount > 0 && (
              <div className="flex items-center space-x-1 bg-primary/10 text-primary px-2 py-1 rounded-md text-xs font-caption">
                <Icon name="Filter" size={12} />
                <span>{activeFiltersCount} active</span>
              </div>
            )}
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleReset}
              iconName="RotateCcw"
              iconPosition="left"
            >
              Reset
            </Button>
            <div className="flex items-center space-x-1 text-xs font-caption text-muted-foreground">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span>Auto-refresh: ON</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {/* Campaign Type */}
          <Select
            label="Campaign Type"
            options={campaignOptions}
            value={filters?.campaign}
            onChange={(value) => handleFilterChange('campaign', value)}
            searchable
          />

          {/* Date Range */}
          <Select
            label="Date Range"
            options={dateRangeOptions}
            value={filters?.dateRange}
            onChange={(value) => handleFilterChange('dateRange', value)}
          />

          {/* Language */}
          <Select
            label="Language"
            options={languageOptions}
            value={filters?.language}
            onChange={(value) => handleFilterChange('language', value)}
          />

          {/* Status */}
          <Select
            label="Delivery Status"
            options={statusOptions}
            value={filters?.status}
            onChange={(value) => handleFilterChange('status', value)}
          />

          {/* Custom Date Range */}
          {isCustomDateRange && (
            <>
              <Input
                label="Start Date"
                type="date"
                value={filters?.customStartDate}
                onChange={(e) => handleFilterChange('customStartDate', e?.target?.value)}
              />
              <Input
                label="End Date"
                type="date"
                value={filters?.customEndDate}
                onChange={(e) => handleFilterChange('customEndDate', e?.target?.value)}
              />
            </>
          )}

          {/* District */}
          <Select
            label="District"
            options={districtOptions}
            value={filters?.district}
            onChange={(value) => handleFilterChange('district', value)}
            searchable
          />

          {/* Crop Type */}
          <Select
            label="Crop Type"
            options={cropTypeOptions}
            value={filters?.cropType}
            onChange={(value) => handleFilterChange('cropType', value)}
            searchable
          />
        </div>

        {/* Active Filters Summary */}
        {activeFiltersCount > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {filters?.campaign && (
              <div className="flex items-center space-x-1 bg-primary/10 text-primary px-2 py-1 rounded-md text-xs font-caption">
                <span>Campaign: {campaignOptions?.find(c => c?.value === filters?.campaign)?.label}</span>
                <button
                  onClick={() => handleFilterChange('campaign', '')}
                  className="hover:bg-primary/20 rounded-full p-0.5"
                >
                  <Icon name="X" size={12} />
                </button>
              </div>
            )}
            
            {filters?.language && (
              <div className="flex items-center space-x-1 bg-secondary/10 text-secondary px-2 py-1 rounded-md text-xs font-caption">
                <span>Language: {languageOptions?.find(l => l?.value === filters?.language)?.label}</span>
                <button
                  onClick={() => handleFilterChange('language', '')}
                  className="hover:bg-secondary/20 rounded-full p-0.5"
                >
                  <Icon name="X" size={12} />
                </button>
              </div>
            )}
            
            {filters?.status && (
              <div className="flex items-center space-x-1 bg-accent/10 text-accent px-2 py-1 rounded-md text-xs font-caption">
                <span>Status: {statusOptions?.find(s => s?.value === filters?.status)?.label}</span>
                <button
                  onClick={() => handleFilterChange('status', '')}
                  className="hover:bg-accent/20 rounded-full p-0.5"
                >
                  <Icon name="X" size={12} />
                </button>
              </div>
            )}
            
            {filters?.district && (
              <div className="flex items-center space-x-1 bg-success/10 text-success px-2 py-1 rounded-md text-xs font-caption">
                <span>District: {districtOptions?.find(d => d?.value === filters?.district)?.label}</span>
                <button
                  onClick={() => handleFilterChange('district', '')}
                  className="hover:bg-success/20 rounded-full p-0.5"
                >
                  <Icon name="X" size={12} />
                </button>
              </div>
            )}
            
            {filters?.cropType && (
              <div className="flex items-center space-x-1 bg-warning/10 text-warning px-2 py-1 rounded-md text-xs font-caption">
                <span>Crop: {cropTypeOptions?.find(c => c?.value === filters?.cropType)?.label}</span>
                <button
                  onClick={() => handleFilterChange('cropType', '')}
                  className="hover:bg-warning/20 rounded-full p-0.5"
                >
                  <Icon name="X" size={12} />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CampaignFilters;