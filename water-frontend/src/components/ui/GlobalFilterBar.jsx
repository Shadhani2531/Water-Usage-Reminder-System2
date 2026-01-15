import React, { useState, useEffect } from 'react';
import Select from './Select';
import Input from './Input';
import Button from './Button';
import Icon from '../AppIcon';

const GlobalFilterBar = ({ onFiltersChange, className = '' }) => {
  const [filters, setFilters] = useState({
    district: '',
    dateRange: 'last7days',
    cropType: '',
    customStartDate: '',
    customEndDate: ''
  });
  const [isExpanded, setIsExpanded] = useState(false);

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

  const dateRangeOptions = [
    { value: 'today', label: 'Today' },
    { value: 'yesterday', label: 'Yesterday' },
    { value: 'last7days', label: 'Last 7 Days' },
    { value: 'last30days', label: 'Last 30 Days' },
    { value: 'thismonth', label: 'This Month' },
    { value: 'lastmonth', label: 'Last Month' },
    { value: 'custom', label: 'Custom Range' }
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

  useEffect(() => {
    if (onFiltersChange) {
      onFiltersChange(filters);
    }
  }, [filters, onFiltersChange]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleReset = () => {
    setFilters({
      district: '',
      dateRange: 'last7days',
      cropType: '',
      customStartDate: '',
      customEndDate: ''
    });
  };

  const isCustomDateRange = filters?.dateRange === 'custom';

  return (
    <div className={`bg-card border-b border-border ${className}`}>
      <div className="px-6 py-4">
        {/* Mobile Filter Toggle */}
        <div className="flex items-center justify-between lg:hidden mb-4">
          <h3 className="font-heading font-medium text-foreground">Filters</h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <Icon name={isExpanded ? "ChevronUp" : "ChevronDown"} size={16} />
          </Button>
        </div>

        {/* Filter Controls */}
        <div className={`
          grid gap-4 transition-all duration-300 ease-out
          ${isExpanded || window.innerWidth >= 1024 ? 'grid-cols-1 lg:grid-cols-4 xl:grid-cols-6' : 'hidden lg:grid lg:grid-cols-4 xl:grid-cols-6'}
        `}>
          {/* District Filter */}
          <div className="lg:col-span-1">
            <Select
              label="District"
              options={districtOptions}
              value={filters?.district}
              onChange={(value) => handleFilterChange('district', value)}
              placeholder="Select district"
              searchable
              className="w-full"
            />
          </div>

          {/* Date Range Filter */}
          <div className="lg:col-span-1">
            <Select
              label="Date Range"
              options={dateRangeOptions}
              value={filters?.dateRange}
              onChange={(value) => handleFilterChange('dateRange', value)}
              className="w-full"
            />
          </div>

          {/* Custom Date Inputs */}
          {isCustomDateRange && (
            <>
              <div className="lg:col-span-1">
                <Input
                  label="Start Date"
                  type="date"
                  value={filters?.customStartDate}
                  onChange={(e) => handleFilterChange('customStartDate', e?.target?.value)}
                  className="w-full"
                />
              </div>
              <div className="lg:col-span-1">
                <Input
                  label="End Date"
                  type="date"
                  value={filters?.customEndDate}
                  onChange={(e) => handleFilterChange('customEndDate', e?.target?.value)}
                  className="w-full"
                />
              </div>
            </>
          )}

          {/* Crop Type Filter */}
          <div className={`lg:col-span-1 ${isCustomDateRange ? 'xl:col-span-1' : 'xl:col-span-2'}`}>
            <Select
              label="Crop Type"
              options={cropTypeOptions}
              value={filters?.cropType}
              onChange={(value) => handleFilterChange('cropType', value)}
              placeholder="Select crop"
              searchable
              className="w-full"
            />
          </div>

          {/* Action Buttons */}
          <div className={`flex items-end space-x-2 ${isCustomDateRange ? 'xl:col-span-1' : 'xl:col-span-1'}`}>
            <Button
              variant="outline"
              size="sm"
              onClick={handleReset}
              iconName="RotateCcw"
              iconPosition="left"
              className="flex-1 lg:flex-none"
            >
              Reset
            </Button>
            <Button
              variant="default"
              size="sm"
              iconName="Search"
              iconPosition="left"
              className="flex-1 lg:flex-none"
            >
              Apply
            </Button>
          </div>
        </div>

        {/* Active Filters Summary */}
        <div className="mt-4 flex flex-wrap gap-2">
          {filters?.district && (
            <div className="flex items-center space-x-1 bg-primary/10 text-primary px-2 py-1 rounded-md text-xs font-caption">
              <span>District: {districtOptions?.find(d => d?.value === filters?.district)?.label}</span>
              <button
                onClick={() => handleFilterChange('district', '')}
                className="hover:bg-primary/20 rounded-full p-0.5"
              >
                <Icon name="X" size={12} />
              </button>
            </div>
          )}
          {filters?.cropType && (
            <div className="flex items-center space-x-1 bg-secondary/10 text-secondary px-2 py-1 rounded-md text-xs font-caption">
              <span>Crop: {cropTypeOptions?.find(c => c?.value === filters?.cropType)?.label}</span>
              <button
                onClick={() => handleFilterChange('cropType', '')}
                className="hover:bg-secondary/20 rounded-full p-0.5"
              >
                <Icon name="X" size={12} />
              </button>
            </div>
          )}
          {filters?.dateRange !== 'last7days' && (
            <div className="flex items-center space-x-1 bg-accent/10 text-accent px-2 py-1 rounded-md text-xs font-caption">
              <span>Period: {dateRangeOptions?.find(d => d?.value === filters?.dateRange)?.label}</span>
              <button
                onClick={() => handleFilterChange('dateRange', 'last7days')}
                className="hover:bg-accent/20 rounded-full p-0.5"
              >
                <Icon name="X" size={12} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GlobalFilterBar;