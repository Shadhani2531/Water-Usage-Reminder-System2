import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const WaterSourceUtilizationGrid = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSource, setSelectedSource] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const waterSourceData = [
    {
      id: 1,
      district: 'Pune',
      village: 'Hadapsar',
      source: 'Well',
      capacity: 15000,
      utilization: 85,
      efficiency: 72,
      farmers: 45,
      cropType: 'Rice',
      seasonalPattern: 'High',
      lastUpdated: '2024-09-28',
      status: 'Active'
    },
    {
      id: 2,
      district: 'Nashik',
      village: 'Sinnar',
      source: 'Canal',
      capacity: 25000,
      utilization: 78,
      efficiency: 68,
      farmers: 67,
      cropType: 'Sugarcane',
      seasonalPattern: 'Medium',
      lastUpdated: '2024-09-27',
      status: 'Active'
    },
    {
      id: 3,
      district: 'Kolhapur',
      village: 'Ichalkaranji',
      source: 'Drip',
      capacity: 8000,
      utilization: 92,
      efficiency: 88,
      farmers: 23,
      cropType: 'Cotton',
      seasonalPattern: 'Low',
      lastUpdated: '2024-09-28',
      status: 'Active'
    },
    {
      id: 4,
      district: 'Aurangabad',
      village: 'Paithan',
      source: 'Sprinkler',
      capacity: 12000,
      utilization: 76,
      efficiency: 74,
      farmers: 34,
      cropType: 'Wheat',
      seasonalPattern: 'High',
      lastUpdated: '2024-09-26',
      status: 'Maintenance'
    },
    {
      id: 5,
      district: 'Satara',
      village: 'Karad',
      source: 'Rainfed',
      capacity: 0,
      utilization: 65,
      efficiency: 45,
      farmers: 89,
      cropType: 'Maize',
      seasonalPattern: 'Variable',
      lastUpdated: '2024-09-28',
      status: 'Active'
    },
    {
      id: 6,
      district: 'Solapur',
      village: 'Pandharpur',
      source: 'Well',
      capacity: 18000,
      utilization: 82,
      efficiency: 69,
      farmers: 52,
      cropType: 'Soybean',
      seasonalPattern: 'Medium',
      lastUpdated: '2024-09-27',
      status: 'Active'
    },
    {
      id: 7,
      district: 'Ahmednagar',
      village: 'Shrirampur',
      source: 'Canal',
      capacity: 22000,
      utilization: 73,
      efficiency: 66,
      farmers: 78,
      cropType: 'Onion',
      seasonalPattern: 'High',
      lastUpdated: '2024-09-28',
      status: 'Active'
    },
    {
      id: 8,
      district: 'Nagpur',
      village: 'Katol',
      source: 'Drip',
      capacity: 9500,
      utilization: 89,
      efficiency: 85,
      farmers: 28,
      cropType: 'Tomato',
      seasonalPattern: 'Low',
      lastUpdated: '2024-09-27',
      status: 'Active'
    },
    {
      id: 9,
      district: 'Pune',
      village: 'Baramati',
      source: 'Sprinkler',
      capacity: 14000,
      utilization: 79,
      efficiency: 76,
      farmers: 41,
      cropType: 'Rice',
      seasonalPattern: 'Medium',
      lastUpdated: '2024-09-28',
      status: 'Active'
    },
    {
      id: 10,
      district: 'Kolhapur',
      village: 'Sangli',
      source: 'Well',
      capacity: 16500,
      utilization: 84,
      efficiency: 71,
      farmers: 48,
      cropType: 'Sugarcane',
      seasonalPattern: 'High',
      lastUpdated: '2024-09-26',
      status: 'Active'
    },
    {
      id: 11,
      district: 'Nashik',
      village: 'Malegaon',
      source: 'Canal',
      capacity: 28000,
      utilization: 71,
      efficiency: 64,
      farmers: 95,
      cropType: 'Cotton',
      seasonalPattern: 'Medium',
      lastUpdated: '2024-09-28',
      status: 'Active'
    },
    {
      id: 12,
      district: 'Satara',
      village: 'Wai',
      source: 'Drip',
      capacity: 7500,
      utilization: 94,
      efficiency: 91,
      farmers: 19,
      cropType: 'Wheat',
      seasonalPattern: 'Low',
      lastUpdated: '2024-09-27',
      status: 'Active'
    }
  ];

  const sourceOptions = [
    { value: '', label: 'All Sources' },
    { value: 'Well', label: 'Well' },
    { value: 'Canal', label: 'Canal' },
    { value: 'Drip', label: 'Drip Irrigation' },
    { value: 'Sprinkler', label: 'Sprinkler' },
    { value: 'Rainfed', label: 'Rainfed' }
  ];

  const districtOptions = [
    { value: '', label: 'All Districts' },
    { value: 'Pune', label: 'Pune' },
    { value: 'Nashik', label: 'Nashik' },
    { value: 'Kolhapur', label: 'Kolhapur' },
    { value: 'Aurangabad', label: 'Aurangabad' },
    { value: 'Satara', label: 'Satara' },
    { value: 'Solapur', label: 'Solapur' },
    { value: 'Ahmednagar', label: 'Ahmednagar' },
    { value: 'Nagpur', label: 'Nagpur' }
  ];

  const getFilteredData = () => {
    return waterSourceData?.filter(item => {
      const matchesSearch = item?.village?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                           item?.district?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                           item?.cropType?.toLowerCase()?.includes(searchTerm?.toLowerCase());
      const matchesSource = selectedSource === '' || item?.source === selectedSource;
      const matchesDistrict = selectedDistrict === '' || item?.district === selectedDistrict;
      
      return matchesSearch && matchesSource && matchesDistrict;
    });
  };

  const getPaginatedData = () => {
    const filteredData = getFilteredData();
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredData?.slice(startIndex, endIndex);
  };

  const getTotalPages = () => {
    return Math.ceil(getFilteredData()?.length / itemsPerPage);
  };

  const getSourceIcon = (source) => {
    const icons = {
      'Well': 'CircleDot',
      'Canal': 'Waves',
      'Drip': 'Droplets',
      'Sprinkler': 'Zap',
      'Rainfed': 'CloudRain'
    };
    return icons?.[source] || 'Circle';
  };

  const getEfficiencyColor = (efficiency) => {
    if (efficiency >= 80) return 'text-green-600 bg-green-50';
    if (efficiency >= 60) return 'text-blue-600 bg-blue-50';
    if (efficiency >= 40) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const getStatusColor = (status) => {
    const colors = {
      'Active': 'text-green-600 bg-green-50 border-green-200',
      'Maintenance': 'text-yellow-600 bg-yellow-50 border-yellow-200',
      'Inactive': 'text-red-600 bg-red-50 border-red-200'
    };
    return colors?.[status] || 'text-gray-600 bg-gray-50 border-gray-200';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">Water Source Utilization</h3>
          <p className="text-sm text-muted-foreground">Detailed analysis of water sources and usage patterns</p>
        </div>
        <Button
          variant="outline"
          size="sm"
          iconName="Download"
          iconPosition="left"
        >
          Export Data
        </Button>
      </div>
      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Input
          type="search"
          placeholder="Search villages, districts..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e?.target?.value)}
        />
        <Select
          options={sourceOptions}
          value={selectedSource}
          onChange={setSelectedSource}
          placeholder="Filter by source"
        />
        <Select
          options={districtOptions}
          value={selectedDistrict}
          onChange={setSelectedDistrict}
          placeholder="Filter by district"
        />
        <Button
          variant="outline"
          size="sm"
          iconName="RotateCcw"
          iconPosition="left"
          onClick={() => {
            setSearchTerm('');
            setSelectedSource('');
            setSelectedDistrict('');
            setCurrentPage(1);
          }}
        >
          Reset
        </Button>
      </div>
      {/* Data Grid */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Location</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Source</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Capacity</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Utilization</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Efficiency</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Farmers</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Crop</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
            </tr>
          </thead>
          <tbody>
            {getPaginatedData()?.map((item) => (
              <tr key={item?.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                <td className="py-3 px-4">
                  <div>
                    <p className="font-medium text-foreground">{item?.village}</p>
                    <p className="text-sm text-muted-foreground">{item?.district}</p>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center space-x-2">
                    <Icon name={getSourceIcon(item?.source)} size={16} className="text-primary" />
                    <span className="text-foreground">{item?.source}</span>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <span className="text-foreground">
                    {item?.capacity > 0 ? `${item?.capacity?.toLocaleString()}L` : 'N/A'}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-16 bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full" 
                        style={{ width: `${item?.utilization}%` }}
                      />
                    </div>
                    <span className="text-sm text-foreground">{item?.utilization}%</span>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getEfficiencyColor(item?.efficiency)}`}>
                    {item?.efficiency}%
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span className="text-foreground">{item?.farmers}</span>
                </td>
                <td className="py-3 px-4">
                  <span className="text-foreground">{item?.cropType}</span>
                </td>
                <td className="py-3 px-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(item?.status)}`}>
                    {item?.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Pagination */}
      <div className="flex items-center justify-between mt-6">
        <p className="text-sm text-muted-foreground">
          Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, getFilteredData()?.length)} of {getFilteredData()?.length} results
        </p>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            iconName="ChevronLeft"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
          />
          <span className="text-sm text-foreground">
            Page {currentPage} of {getTotalPages()}
          </span>
          <Button
            variant="outline"
            size="sm"
            iconName="ChevronRight"
            disabled={currentPage === getTotalPages()}
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, getTotalPages()))}
          />
        </div>
      </div>
    </div>
  );
};

export default WaterSourceUtilizationGrid;