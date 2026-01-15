import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ConservationLeaderboard = () => {
  const [selectedCategory, setSelectedCategory] = useState('districts');

  const districtLeaderboard = [
    {
      id: 1,
      name: 'Pune',
      score: 85,
      waterSaved: 425000,
      farmers: 1247,
      badge: 'Platinum',
      trend: '+12%',
      avatar: '🏆'
    },
    {
      id: 2,
      name: 'Kolhapur',
      score: 82,
      waterSaved: 398000,
      farmers: 1089,
      badge: 'Gold',
      trend: '+8%',
      avatar: '🥇'
    },
    {
      id: 3,
      name: 'Satara',
      score: 79,
      waterSaved: 378000,
      farmers: 945,
      badge: 'Gold',
      trend: '+15%',
      avatar: '🥈'
    },
    {
      id: 4,
      name: 'Nashik',
      score: 78,
      waterSaved: 387000,
      farmers: 987,
      badge: 'Silver',
      trend: '+6%',
      avatar: '🥉'
    },
    {
      id: 5,
      name: 'Ahmednagar',
      score: 75,
      waterSaved: 356000,
      farmers: 892,
      badge: 'Silver',
      trend: '+4%',
      avatar: '🏅'
    }
  ];

  const farmerLeaderboard = [
    {
      id: 1,
      name: 'राजेश पाटील',
      location: 'Pune',
      score: 95,
      waterSaved: 12500,
      cropArea: 5.2,
      badge: 'Champion',
      trend: '+18%',
      avatar: '👨‍🌾'
    },
    {
      id: 2,
      name: 'सुनीता शर्मा',
      location: 'Kolhapur',
      score: 92,
      waterSaved: 11800,
      cropArea: 4.8,
      badge: 'Expert',
      trend: '+22%',
      avatar: '👩‍🌾'
    },
    {
      id: 3,
      name: 'विकास जाधव',
      location: 'Satara',
      score: 89,
      waterSaved: 10900,
      cropArea: 4.5,
      badge: 'Expert',
      trend: '+14%',
      avatar: '👨‍🌾'
    },
    {
      id: 4,
      name: 'प्रिया देशमुख',
      location: 'Nashik',
      score: 87,
      waterSaved: 10200,
      cropArea: 4.1,
      badge: 'Advanced',
      trend: '+16%',
      avatar: '👩‍🌾'
    },
    {
      id: 5,
      name: 'अमित कुलकर्णी',
      location: 'Ahmednagar',
      score: 84,
      waterSaved: 9800,
      cropArea: 3.9,
      badge: 'Advanced',
      trend: '+11%',
      avatar: '👨‍🌾'
    }
  ];

  const categoryOptions = [
    { value: 'districts', label: 'Districts' },
    { value: 'farmers', label: 'Farmers' }
  ];

  const getBadgeColor = (badge) => {
    const colors = {
      'Platinum': 'bg-slate-100 text-slate-800 border-slate-300',
      'Champion': 'bg-purple-100 text-purple-800 border-purple-300',
      'Gold': 'bg-yellow-100 text-yellow-800 border-yellow-300',
      'Expert': 'bg-blue-100 text-blue-800 border-blue-300',
      'Silver': 'bg-gray-100 text-gray-800 border-gray-300',
      'Advanced': 'bg-green-100 text-green-800 border-green-300'
    };
    return colors?.[badge] || 'bg-gray-100 text-gray-800 border-gray-300';
  };

  const getCurrentData = () => {
    return selectedCategory === 'districts' ? districtLeaderboard : farmerLeaderboard;
  };

  const getRankIcon = (rank) => {
    if (rank === 1) return '👑';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return '🏅';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">Conservation Leaderboard</h3>
          <p className="text-sm text-muted-foreground">Top performers in water conservation</p>
        </div>
        <div className="flex items-center space-x-2">
          {categoryOptions?.map((option) => (
            <Button
              key={option?.value}
              variant={selectedCategory === option?.value ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory(option?.value)}
            >
              {option?.label}
            </Button>
          ))}
        </div>
      </div>
      <div className="space-y-3">
        {getCurrentData()?.map((item, index) => (
          <div
            key={item?.id}
            className={`
              flex items-center justify-between p-4 rounded-lg border transition-all duration-200 hover:shadow-md
              ${index === 0 ? 'bg-gradient-to-r from-yellow-50 to-amber-50 border-yellow-200' :
                index === 1 ? 'bg-gradient-to-r from-gray-50 to-slate-50 border-gray-200' :
                index === 2 ? 'bg-gradient-to-r from-orange-50 to-amber-50 border-orange-200': 'bg-muted border-border'}
            `}
          >
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <span className="text-2xl">{getRankIcon(index + 1)}</span>
                <span className="text-lg font-bold text-foreground">#{index + 1}</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="text-2xl">{item?.avatar}</div>
                <div>
                  <h4 className="font-semibold text-foreground">{item?.name}</h4>
                  {selectedCategory === 'farmers' && (
                    <p className="text-sm text-muted-foreground">{item?.location}</p>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-6">
              <div className="text-right">
                <p className="text-sm text-muted-foreground">
                  {selectedCategory === 'districts' ? 'Water Saved' : 'Water Saved'}
                </p>
                <p className="font-semibold text-foreground">
                  {item?.waterSaved?.toLocaleString()}L
                </p>
              </div>
              
              <div className="text-right">
                <p className="text-sm text-muted-foreground">
                  {selectedCategory === 'districts' ? 'Farmers' : 'Area'}
                </p>
                <p className="font-semibold text-foreground">
                  {selectedCategory === 'districts' ? item?.farmers : `${item?.cropArea} ha`}
                </p>
              </div>
              
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Score</p>
                <div className="flex items-center space-x-2">
                  <p className="text-lg font-bold text-foreground">{item?.score}</p>
                  <span className="text-sm text-green-600 font-medium">{item?.trend}</span>
                </div>
              </div>
              
              <div className={`px-3 py-1 rounded-full text-xs font-medium border ${getBadgeColor(item?.badge)}`}>
                {item?.badge}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-6 border-t border-border">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Icon name="Trophy" size={16} className="text-yellow-600" />
              <span className="text-sm font-medium text-foreground">Top Performer</span>
            </div>
            <p className="text-lg font-bold text-yellow-600">
              {getCurrentData()?.[0]?.name}
            </p>
            <p className="text-xs text-muted-foreground">
              {getCurrentData()?.[0]?.waterSaved?.toLocaleString()}L saved
            </p>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Icon name="TrendingUp" size={16} className="text-green-600" />
              <span className="text-sm font-medium text-foreground">Best Growth</span>
            </div>
            <p className="text-lg font-bold text-green-600">
              {selectedCategory === 'districts' ? 'Satara' : 'सुनीता शर्मा'}
            </p>
            <p className="text-xs text-muted-foreground">
              {selectedCategory === 'districts' ? '+15%' : '+22%'} improvement
            </p>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Icon name="Target" size={16} className="text-blue-600" />
              <span className="text-sm font-medium text-foreground">Average Score</span>
            </div>
            <p className="text-lg font-bold text-blue-600">
              {Math.round(getCurrentData()?.reduce((sum, item) => sum + item?.score, 0) / getCurrentData()?.length)}
            </p>
            <p className="text-xs text-muted-foreground">Across all {selectedCategory}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConservationLeaderboard;