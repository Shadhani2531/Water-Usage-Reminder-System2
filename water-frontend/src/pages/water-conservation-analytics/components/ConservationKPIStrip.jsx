import React from 'react';
import Icon from '../../../components/AppIcon';

const ConservationKPIStrip = () => {
  const kpiData = [
    {
      id: 1,
      title: "Total Water Saved",
      value: "2,847,392",
      unit: "Liters",
      change: "+12.3%",
      changeType: "positive",
      icon: "Droplets",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      achievement: "Gold"
    },
    {
      id: 2,
      title: "Conservation Rate",
      value: "73.8",
      unit: "%",
      change: "+5.2%",
      changeType: "positive",
      icon: "TrendingUp",
      color: "text-green-600",
      bgColor: "bg-green-50",
      achievement: "Platinum"
    },
    {
      id: 3,
      title: "Cost Savings",
      value: "₹4,23,567",
      unit: "",
      change: "+8.7%",
      changeType: "positive",
      icon: "IndianRupee",
      color: "text-amber-600",
      bgColor: "bg-amber-50",
      achievement: "Silver"
    },
    {
      id: 4,
      title: "Farmer Adoption",
      value: "1,247",
      unit: "Farmers",
      change: "+15.4%",
      changeType: "positive",
      icon: "Users",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      achievement: "Gold"
    }
  ];

  const getAchievementBadge = (achievement) => {
    const badges = {
      Platinum: { color: "bg-slate-100 text-slate-800", icon: "Crown" },
      Gold: { color: "bg-yellow-100 text-yellow-800", icon: "Award" },
      Silver: { color: "bg-gray-100 text-gray-800", icon: "Medal" }
    };
    return badges?.[achievement] || badges?.Silver;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
      {kpiData?.map((kpi) => {
        const badge = getAchievementBadge(kpi?.achievement);
        return (
          <div
            key={kpi?.id}
            className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-all duration-200"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-lg ${kpi?.bgColor}`}>
                <Icon name={kpi?.icon} size={24} className={kpi?.color} />
              </div>
              <div className={`px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1 ${badge?.color}`}>
                <Icon name={badge?.icon} size={12} />
                <span>{kpi?.achievement}</span>
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-muted-foreground">{kpi?.title}</h3>
              <div className="flex items-baseline space-x-2">
                <span className="text-2xl font-bold text-foreground">{kpi?.value}</span>
                {kpi?.unit && <span className="text-sm text-muted-foreground">{kpi?.unit}</span>}
              </div>
              <div className="flex items-center space-x-1">
                <Icon 
                  name={kpi?.changeType === 'positive' ? 'TrendingUp' : 'TrendingDown'} 
                  size={14} 
                  className={kpi?.changeType === 'positive' ? 'text-green-600' : 'text-red-600'} 
                />
                <span className={`text-sm font-medium ${kpi?.changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
                  {kpi?.change}
                </span>
                <span className="text-sm text-muted-foreground">vs last month</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ConservationKPIStrip;