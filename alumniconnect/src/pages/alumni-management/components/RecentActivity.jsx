import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const RecentActivity = ({ activities }) => {
  const getActivityIcon = (type) => {
    const icons = {
      'registration': { name: 'UserPlus', color: 'text-success' },
      'profile_update': { name: 'Edit', color: 'text-accent' },
      'event_attendance': { name: 'Calendar', color: 'text-primary' },
      'donation': { name: 'Heart', color: 'text-error' },
      'message': { name: 'MessageSquare', color: 'text-warning' },
      'login': { name: 'LogIn', color: 'text-text-secondary' }
    };
    return icons?.[type] || icons?.['login'];
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const activityTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - activityTime) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  return (
    <div className="bg-card border border-border rounded-lg">
      <div className="p-4 border-b border-border">
        <div className="flex items-center space-x-2">
          <Icon name="Activity" size={20} className="text-primary" />
          <h3 className="font-semibold text-text-primary">Recent Activity</h3>
        </div>
      </div>
      <div className="max-h-96 overflow-y-auto">
        {activities?.length === 0 ? (
          <div className="p-8 text-center">
            <Icon name="Clock" size={48} className="text-muted-foreground mx-auto mb-4" />
            <p className="text-text-secondary">No recent activity</p>
          </div>
        ) : (
          <div className="p-4 space-y-4">
            {activities?.map((activity) => {
              const iconConfig = getActivityIcon(activity?.type);
              return (
                <div key={activity?.id} className="flex items-start space-x-3">
                  <div className={`w-8 h-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0 ${iconConfig?.color}`}>
                    <Icon name={iconConfig?.name} size={14} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="text-sm text-text-primary font-medium">
                          {activity?.title}
                        </p>
                        <p className="text-xs text-text-secondary mt-1">
                          {activity?.description}
                        </p>
                        {activity?.user && (
                          <div className="flex items-center space-x-2 mt-2">
                            <Image
                              src={activity?.user?.avatar}
                              alt={activity?.user?.name}
                              className="w-5 h-5 rounded-full object-cover"
                            />
                            <span className="text-xs text-text-secondary">
                              {activity?.user?.name}
                            </span>
                          </div>
                        )}
                      </div>
                      <span className="text-xs text-muted-foreground flex-shrink-0 ml-2">
                        {formatTimeAgo(activity?.timestamp)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      {activities?.length > 0 && (
        <div className="p-4 border-t border-border">
          <button className="w-full text-sm text-primary hover:text-primary/80 transition-micro">
            View all activity
          </button>
        </div>
      )}
    </div>
  );
};

export default RecentActivity;