import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ActivityFeed = ({ activities }) => {
  const [likedActivities, setLikedActivities] = useState(new Set());
  const [showComments, setShowComments] = useState(new Set());

  const formatTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 168) return `${Math.floor(diffInHours / 24)}d ago`;
    return date?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'job_change':
        return 'Briefcase';
      case 'achievement':
        return 'Trophy';
      case 'event_attendance':
        return 'Calendar';
      case 'donation':
        return 'Heart';
      case 'profile_update':
        return 'User';
      default:
        return 'Activity';
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'job_change':
        return 'text-blue-600';
      case 'achievement':
        return 'text-yellow-600';
      case 'event_attendance':
        return 'text-green-600';
      case 'donation':
        return 'text-red-600';
      case 'profile_update':
        return 'text-purple-600';
      default:
        return 'text-gray-600';
    }
  };

  const handleLike = (activityId) => {
    setLikedActivities(prev => {
      const newSet = new Set(prev);
      if (newSet?.has(activityId)) {
        newSet?.delete(activityId);
      } else {
        newSet?.add(activityId);
      }
      return newSet;
    });
  };

  const toggleComments = (activityId) => {
    setShowComments(prev => {
      const newSet = new Set(prev);
      if (newSet?.has(activityId)) {
        newSet?.delete(activityId);
      } else {
        newSet?.add(activityId);
      }
      return newSet;
    });
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-text-primary flex items-center space-x-2">
          <Icon name="Activity" size={20} className="text-primary" />
          <span>Alumni Activity Feed</span>
        </h2>
        <Button
          variant="ghost"
          size="sm"
          className="text-primary hover:text-primary/80"
        >
          <Icon name="RefreshCw" size={16} className="mr-1" />
          Refresh
        </Button>
      </div>
      <div className="space-y-6">
        {activities?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="Activity" size={48} className="text-muted-foreground mx-auto mb-4" />
            <p className="text-text-secondary">No recent activity</p>
            <p className="text-sm text-muted-foreground">Connect with more alumni to see updates</p>
          </div>
        ) : (
          activities?.map((activity) => (
            <div key={activity?.id} className="border-b border-border pb-6 last:border-b-0 last:pb-0">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={activity?.user?.avatar}
                    alt={activity?.user?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="font-medium text-text-primary">{activity?.user?.name}</h3>
                    <span className="text-sm text-muted-foreground">•</span>
                    <span className="text-sm text-muted-foreground">{activity?.user?.graduationYear}</span>
                    <span className="text-sm text-muted-foreground">•</span>
                    <span className="text-sm text-muted-foreground">{formatTimeAgo(activity?.timestamp)}</span>
                  </div>
                  
                  <div className="flex items-start space-x-2 mb-3">
                    <div className={`mt-0.5 ${getActivityColor(activity?.type)}`}>
                      <Icon name={getActivityIcon(activity?.type)} size={16} />
                    </div>
                    <div className="flex-1">
                      <p className="text-text-primary mb-2">{activity?.content}</p>
                      {activity?.image && (
                        <div className="rounded-lg overflow-hidden mb-3 max-w-md">
                          <Image
                            src={activity?.image}
                            alt="Activity image"
                            className="w-full h-48 object-cover"
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                    <button
                      onClick={() => handleLike(activity?.id)}
                      className={`flex items-center space-x-1 hover:text-red-600 transition-micro ${
                        likedActivities?.has(activity?.id) ? 'text-red-600' : ''
                      }`}
                    >
                      <Icon 
                        name={likedActivities?.has(activity?.id) ? 'Heart' : 'Heart'} 
                        size={16} 
                        className={likedActivities?.has(activity?.id) ? 'fill-current' : ''}
                      />
                      <span>
                        {activity?.likes + (likedActivities?.has(activity?.id) ? 1 : 0)}
                      </span>
                    </button>
                    
                    <button
                      onClick={() => toggleComments(activity?.id)}
                      className="flex items-center space-x-1 hover:text-blue-600 transition-micro"
                    >
                      <Icon name="MessageCircle" size={16} />
                      <span>{activity?.comments?.length}</span>
                    </button>
                    
                    <button className="flex items-center space-x-1 hover:text-green-600 transition-micro">
                      <Icon name="Share" size={16} />
                      <span>Share</span>
                    </button>
                  </div>

                  {showComments?.has(activity?.id) && activity?.comments?.length > 0 && (
                    <div className="mt-4 space-y-3 pl-4 border-l-2 border-border">
                      {activity?.comments?.map((comment) => (
                        <div key={comment?.id} className="flex items-start space-x-2">
                          <div className="w-6 h-6 rounded-full overflow-hidden flex-shrink-0">
                            <Image
                              src={comment?.user?.avatar}
                              alt={comment?.user?.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <div className="bg-muted rounded-lg px-3 py-2">
                              <p className="font-medium text-sm text-text-primary">{comment?.user?.name}</p>
                              <p className="text-sm text-text-secondary">{comment?.content}</p>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">
                              {formatTimeAgo(comment?.timestamp)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ActivityFeed;