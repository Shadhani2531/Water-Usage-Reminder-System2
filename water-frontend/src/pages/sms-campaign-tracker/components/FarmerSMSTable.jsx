import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const FarmerSMSTable = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'timestamp', direction: 'desc' });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const smsData = [
    {
      id: 1,
      farmerName: "राजेश पाटील",
      phoneNumber: "+91 9876543210",
      district: "Pune",
      cropType: "Rice",
      message: "आज बारिश की संभावना है। सिंचाई स्थगित करें।",
      status: "delivered",
      timestamp: new Date('2025-09-28T09:45:00'),
      deliveryTime: "2.3s",
      response: "धन्यवाद",
      cost: 0.15,
      language: "Hindi"
    },
    {
      id: 2,
      farmerName: "सुनीता शर्मा",
      phoneNumber: "+91 9876543211",
      district: "Nashik",
      cropType: "Cotton",
      message: "Weather alert: Heavy rainfall expected. Postpone irrigation.",
      status: "delivered",
      timestamp: new Date('2025-09-28T09:30:00'),
      deliveryTime: "1.8s",
      response: "Received",
      cost: 0.15,
      language: "English"
    },
    {
      id: 3,
      farmerName: "अमित कुमार",
      phoneNumber: "+91 9876543212",
      district: "Aurangabad",
      cropType: "Wheat",
      message: "मिट्टी की नमी 65% है। आज सिंचाई की आवश्यकता नहीं।",
      status: "failed",
      timestamp: new Date('2025-09-28T09:15:00'),
      deliveryTime: "-",
      response: null,
      cost: 0.00,
      language: "Hindi",
      failureReason: "Network timeout"
    },
    {
      id: 4,
      farmerName: "प्रिया देशमुख",
      phoneNumber: "+91 9876543213",
      district: "Kolhapur",
      cropType: "Sugarcane",
      message: "Drip irrigation recommended for next 2 days.",
      status: "delivered",
      timestamp: new Date('2025-09-28T09:00:00'),
      deliveryTime: "3.1s",
      response: null,
      cost: 0.15,
      language: "English"
    },
    {
      id: 5,
      farmerName: "विकास जाधव",
      phoneNumber: "+91 9876543214",
      district: "Satara",
      cropType: "Onion",
      message: "कृपया अपनी फसल की स्थिति की जानकारी दें।",
      status: "pending",
      timestamp: new Date('2025-09-28T08:45:00'),
      deliveryTime: "-",
      response: null,
      cost: 0.00,
      language: "Hindi"
    },
    {
      id: 6,
      farmerName: "अनिता राव",
      phoneNumber: "+91 9876543215",
      district: "Nagpur",
      cropType: "Soybean",
      message: "Market price update: Soybean ₹4,200/quintal",
      status: "delivered",
      timestamp: new Date('2025-09-28T08:30:00'),
      deliveryTime: "2.7s",
      response: "Good news",
      cost: 0.15,
      language: "English"
    },
    {
      id: 7,
      farmerName: "संजय मोरे",
      phoneNumber: "+91 9876543216",
      district: "Solapur",
      cropType: "Cotton",
      message: "कीट प्रबंधन: व्हाइट फ्लाई के लिए स्प्रे करें।",
      status: "delivered",
      timestamp: new Date('2025-09-28T08:15:00'),
      deliveryTime: "1.9s",
      response: null,
      cost: 0.15,
      language: "Hindi"
    },
    {
      id: 8,
      farmerName: "मीरा पवार",
      phoneNumber: "+91 9876543217",
      district: "Ahmednagar",
      cropType: "Tomato",
      message: "Government subsidy available for drip irrigation.",
      status: "delivered",
      timestamp: new Date('2025-09-28T08:00:00'),
      deliveryTime: "2.1s",
      response: "How to apply?",
      cost: 0.15,
      language: "English"
    }
  ];

  const statusConfig = {
    delivered: { color: 'text-success', bg: 'bg-success/10', icon: 'CheckCircle' },
    pending: { color: 'text-warning', bg: 'bg-warning/10', icon: 'Clock' },
    failed: { color: 'text-error', bg: 'bg-error/10', icon: 'XCircle' }
  };

  const filteredData = smsData?.filter(item =>
    item?.farmerName?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    item?.phoneNumber?.includes(searchTerm) ||
    item?.district?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    item?.cropType?.toLowerCase()?.includes(searchTerm?.toLowerCase())
  );

  const sortedData = [...filteredData]?.sort((a, b) => {
    if (sortConfig?.key) {
      const aValue = a?.[sortConfig?.key];
      const bValue = b?.[sortConfig?.key];
      
      if (sortConfig?.direction === 'asc') {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      }
    }
    return 0;
  });

  const totalPages = Math.ceil(sortedData?.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = sortedData?.slice(startIndex, startIndex + itemsPerPage);

  const handleSort = (key) => {
    setSortConfig(prevConfig => ({
      key,
      direction: prevConfig?.key === key && prevConfig?.direction === 'desc' ? 'asc' : 'desc'
    }));
  };

  const handleExport = () => {
    console.log('Exporting SMS data...');
  };

  const handleRetry = (messageId) => {
    console.log(`Retrying message ${messageId}`);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-heading font-semibold text-lg text-foreground">Farmer SMS History</h3>
          <p className="text-sm font-body text-muted-foreground">
            Showing {paginatedData?.length} of {filteredData?.length} messages
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <Input
            type="search"
            placeholder="Search farmers, phone, district..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e?.target?.value)}
            className="w-64"
          />
          <Button
            variant="outline"
            onClick={handleExport}
            iconName="Download"
            iconPosition="left"
          >
            Export
          </Button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4">
                <button
                  onClick={() => handleSort('farmerName')}
                  className="flex items-center space-x-1 font-heading font-medium text-sm text-muted-foreground hover:text-foreground"
                >
                  <span>Farmer</span>
                  <Icon name="ArrowUpDown" size={14} />
                </button>
              </th>
              <th className="text-left py-3 px-4">
                <button
                  onClick={() => handleSort('district')}
                  className="flex items-center space-x-1 font-heading font-medium text-sm text-muted-foreground hover:text-foreground"
                >
                  <span>Location</span>
                  <Icon name="ArrowUpDown" size={14} />
                </button>
              </th>
              <th className="text-left py-3 px-4">
                <span className="font-heading font-medium text-sm text-muted-foreground">Message</span>
              </th>
              <th className="text-left py-3 px-4">
                <button
                  onClick={() => handleSort('status')}
                  className="flex items-center space-x-1 font-heading font-medium text-sm text-muted-foreground hover:text-foreground"
                >
                  <span>Status</span>
                  <Icon name="ArrowUpDown" size={14} />
                </button>
              </th>
              <th className="text-left py-3 px-4">
                <button
                  onClick={() => handleSort('timestamp')}
                  className="flex items-center space-x-1 font-heading font-medium text-sm text-muted-foreground hover:text-foreground"
                >
                  <span>Time</span>
                  <Icon name="ArrowUpDown" size={14} />
                </button>
              </th>
              <th className="text-left py-3 px-4">
                <span className="font-heading font-medium text-sm text-muted-foreground">Response</span>
              </th>
              <th className="text-left py-3 px-4">
                <span className="font-heading font-medium text-sm text-muted-foreground">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedData?.map((item) => {
              const statusInfo = statusConfig?.[item?.status];
              
              return (
                <tr key={item?.id} className="border-b border-border hover:bg-muted/50 transition-colors duration-150">
                  <td className="py-4 px-4">
                    <div>
                      <p className="font-body font-medium text-sm text-foreground">{item?.farmerName}</p>
                      <p className="text-xs font-caption text-muted-foreground">{item?.phoneNumber}</p>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div>
                      <p className="text-sm font-body text-foreground">{item?.district}</p>
                      <p className="text-xs font-caption text-muted-foreground">{item?.cropType}</p>
                    </div>
                  </td>
                  <td className="py-4 px-4 max-w-xs">
                    <div className="space-y-1">
                      <p className="text-sm font-body text-foreground truncate" title={item?.message}>
                        {item?.message}
                      </p>
                      <div className="flex items-center space-x-2 text-xs font-caption text-muted-foreground">
                        <span>{item?.language}</span>
                        <span>•</span>
                        <span>₹{item?.cost?.toFixed(2)}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded-md text-xs font-caption ${statusInfo?.bg} ${statusInfo?.color}`}>
                      <Icon name={statusInfo?.icon} size={12} />
                      <span className="capitalize">{item?.status}</span>
                    </div>
                    {item?.deliveryTime !== '-' && (
                      <p className="text-xs font-caption text-muted-foreground mt-1">{item?.deliveryTime}</p>
                    )}
                  </td>
                  <td className="py-4 px-4">
                    <p className="text-sm font-body text-foreground">
                      {item?.timestamp?.toLocaleString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </td>
                  <td className="py-4 px-4">
                    {item?.response ? (
                      <div className="flex items-center space-x-1">
                        <Icon name="MessageCircle" size={14} className="text-primary" />
                        <span className="text-sm font-body text-foreground truncate max-w-24" title={item?.response}>
                          {item?.response}
                        </span>
                      </div>
                    ) : (
                      <span className="text-xs font-caption text-muted-foreground">No response</span>
                    )}
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-2">
                      {item?.status === 'failed' && (
                        <Button
                          variant="outline"
                          size="xs"
                          onClick={() => handleRetry(item?.id)}
                          iconName="RotateCcw"
                        />
                      )}
                      <Button
                        variant="ghost"
                        size="xs"
                        iconName="Eye"
                        title="View details"
                      />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-6">
          <p className="text-sm font-body text-muted-foreground">
            Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredData?.length)} of {filteredData?.length} results
          </p>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              iconName="ChevronLeft"
            />
            
            <div className="flex items-center space-x-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const pageNum = i + 1;
                return (
                  <Button
                    key={pageNum}
                    variant={currentPage === pageNum ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setCurrentPage(pageNum)}
                  >
                    {pageNum}
                  </Button>
                );
              })}
            </div>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              iconName="ChevronRight"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default FarmerSMSTable;