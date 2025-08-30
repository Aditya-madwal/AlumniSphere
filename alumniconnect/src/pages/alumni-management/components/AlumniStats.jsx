import React from 'react';
import Icon from '../../../components/AppIcon';

const AlumniStats = ({ stats }) => {
  const statCards = [
    {
      title: 'Total Alumni',
      value: stats?.total?.toLocaleString(),
      change: '+12 this month',
      changeType: 'positive',
      icon: 'Users',
      color: 'text-primary'
    },
    {
      title: 'Active Members',
      value: stats?.active?.toLocaleString(),
      change: '+8% from last month',
      changeType: 'positive',
      icon: 'UserCheck',
      color: 'text-success'
    },
    {
      title: 'Recent Graduates',
      value: stats?.recent?.toLocaleString(),
      change: 'Class of 2024',
      changeType: 'neutral',
      icon: 'GraduationCap',
      color: 'text-accent'
    },
    {
      title: 'Engagement Rate',
      value: `${stats?.engagementRate}%`,
      change: '+2.3% this quarter',
      changeType: 'positive',
      icon: 'TrendingUp',
      color: 'text-warning'
    }
  ];

  const getChangeIcon = (type) => {
    switch (type) {
      case 'positive':
        return { name: 'TrendingUp', color: 'text-success' };
      case 'negative':
        return { name: 'TrendingDown', color: 'text-error' };
      default:
        return { name: 'Minus', color: 'text-text-secondary' };
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
      {statCards?.map((stat, index) => {
        const changeIcon = getChangeIcon(stat?.changeType);
        return (
          <div key={index} className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-lg bg-muted flex items-center justify-center ${stat?.color}`}>
                <Icon name={stat?.icon} size={24} />
              </div>
              <div className={`flex items-center space-x-1 ${changeIcon?.color}`}>
                <Icon name={changeIcon?.name} size={16} />
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-text-primary mb-1">{stat?.value}</h3>
              <p className="text-sm text-text-secondary mb-2">{stat?.title}</p>
              <div className={`flex items-center space-x-1 text-xs ${changeIcon?.color}`}>
                <Icon name={changeIcon?.name} size={12} />
                <span>{stat?.change}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AlumniStats;