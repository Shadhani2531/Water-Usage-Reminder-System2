import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LiveMessageLog = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const messageLog = [
    {
      id: 1,
      farmerName: "राजेश पाटील",
      phoneNumber: "+91 9876543210",
      message: "आज बारिश की संभावना है। सिंचाई स्थगित करें।",
      status: "delivered",
      timestamp: new Date(Date.now() - 300000),
      response: "धन्यवाद",
      district: "Pune",
      cropType: "Rice"
    },
    {
      id: 2,
      farmerName: "सुनीता शर्मा",
      phoneNumber: "+91 9876543211",
      message: "Weather alert: Heavy rainfall expected. Postpone irrigation.",
      status: "pending",
      timestamp: new Date(Date.now() - 180000),
      response: null,
      district: "Nashik",
      cropType: "Cotton"
    },
    {
      id: 3,
      farmerName: "अमित कुमार",
      phoneNumber: "+91 9876543212",
      message: "मिट्टी की नमी 65% है। आज सिंचाई की आवश्यकता नहीं।",
      status: "failed",
      timestamp: new Date(Date.now() - 120000),
      response: null,
      district: "Aurangabad",
      cropType: "Wheat",
      failureReason: "Network timeout"
    },
    {
      id: 4,
      farmerName: "प्रिया देशमुख",
      phoneNumber: "+91 9876543213",
      message: "Drip irrigation recommended for next 2 days.",
      status: "delivered",
      timestamp: new Date(Date.now() - 60000),
      response: "Received",
      district: "Kolhapur",
      cropType: "Sugarcane"
    },
    {
      id: 5,
      farmerName: "विकास जाधव",
      phoneNumber: "+91 9876543214",
      message: "कृपया अपनी फसल की स्थिति की जानकारी दें।",
      status: "delivered",
      timestamp: new Date(Date.now() - 30000),
      response: null,
      district: "Satara",
      cropType: "Onion"
    }
  ];

  const statusConfig = {
    delivered: { color: 'success', icon: 'CheckCircle', label: 'Delivered' },
    pending: { color: 'warning', icon: 'Clock', label: 'Pending' },
    failed: { color: 'error', icon: 'XCircle', label: 'Failed' }
  };

  const filteredMessages = messageLog?.filter(msg => 
    selectedFilter === 'all' || msg?.status === selectedFilter
  );

  const handleRetry = (messageId) => {
    console.log(`Retrying message ${messageId}`);
  };

  const formatTime = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return timestamp?.toLocaleDateString('en-IN');
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 h-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-heading font-semibold text-lg text-foreground">Live Message Log</h3>
          <p className="text-sm font-body text-muted-foreground">Real-time SMS delivery tracking</p>
        </div>
        
        <div className="flex items-center space-x-1 text-xs font-caption">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          <span className="text-muted-foreground">Live</span>
        </div>
      </div>
      {/* Filter Tabs */}
      <div className="flex space-x-1 mb-4 bg-muted rounded-lg p-1">
        {[
          { key: 'all', label: 'All', count: messageLog?.length },
          { key: 'delivered', label: 'Delivered', count: messageLog?.filter(m => m?.status === 'delivered')?.length },
          { key: 'pending', label: 'Pending', count: messageLog?.filter(m => m?.status === 'pending')?.length },
          { key: 'failed', label: 'Failed', count: messageLog?.filter(m => m?.status === 'failed')?.length }
        ]?.map(filter => (
          <button
            key={filter?.key}
            onClick={() => setSelectedFilter(filter?.key)}
            className={`
              flex-1 px-3 py-2 rounded-md text-xs font-caption transition-colors duration-150
              ${selectedFilter === filter?.key 
                ? 'bg-card text-foreground shadow-sm' 
                : 'text-muted-foreground hover:text-foreground'
              }
            `}
          >
            {filter?.label} ({filter?.count})
          </button>
        ))}
      </div>
      {/* Message List */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {filteredMessages?.map((message) => {
          const statusInfo = statusConfig?.[message?.status];
          
          return (
            <div key={message?.id} className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors duration-150">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="font-body font-medium text-sm text-foreground">{message?.farmerName}</h4>
                    <span className="text-xs font-caption text-muted-foreground">{message?.phoneNumber}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2 text-xs font-caption text-muted-foreground mb-2">
                    <span>{message?.district}</span>
                    <span>•</span>
                    <span>{message?.cropType}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <div className={`
                    flex items-center space-x-1 px-2 py-1 rounded-md text-xs font-caption
                    ${statusInfo?.color === 'success' ? 'bg-success/10 text-success' : ''}
                    ${statusInfo?.color === 'warning' ? 'bg-warning/10 text-warning' : ''}
                    ${statusInfo?.color === 'error' ? 'bg-error/10 text-error' : ''}
                  `}>
                    <Icon name={statusInfo?.icon} size={12} />
                    <span>{statusInfo?.label}</span>
                  </div>
                  
                  <span className="text-xs font-caption text-muted-foreground">
                    {formatTime(message?.timestamp)}
                  </span>
                </div>
              </div>
              <div className="bg-muted rounded-md p-3 mb-2">
                <p className="text-sm font-body text-foreground">{message?.message}</p>
              </div>
              {message?.response && (
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="MessageCircle" size={14} className="text-primary" />
                  <span className="text-sm font-body text-muted-foreground">Response:</span>
                  <span className="text-sm font-body text-foreground">{message?.response}</span>
                </div>
              )}
              {message?.status === 'failed' && (
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Icon name="AlertTriangle" size={14} className="text-error" />
                    <span className="text-xs font-caption text-error">{message?.failureReason}</span>
                  </div>
                  
                  <Button
                    variant="outline"
                    size="xs"
                    onClick={() => handleRetry(message?.id)}
                    iconName="RotateCcw"
                    iconPosition="left"
                  >
                    Retry
                  </Button>
                </div>
              )}
            </div>
          );
        })}
      </div>
      {filteredMessages?.length === 0 && (
        <div className="text-center py-8">
          <Icon name="MessageSquare" size={48} className="text-muted-foreground mx-auto mb-3" />
          <p className="text-sm font-body text-muted-foreground">No messages found for selected filter</p>
        </div>
      )}
    </div>
  );
};

export default LiveMessageLog;