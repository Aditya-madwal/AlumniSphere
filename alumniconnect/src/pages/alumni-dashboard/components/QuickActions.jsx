import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';


const QuickActions = ({ profileCompletion }) => {
  const navigate = useNavigate();

  const quickActionItems = [
    {
      id: 'complete-profile',
      title: 'Complete Your Profile',
      description: 'Add more details to help fellow alumni find you',
      icon: 'User',
      color: 'bg-blue-50 text-blue-600 border-blue-200',
      action: () => navigate('/alumni-profile-management'),
      show: profileCompletion < 100
    },
    {
      id: 'update-career',
      title: 'Update Career Info',
      description: 'Share your latest professional achievements',
      icon: 'Briefcase',
      color: 'bg-green-50 text-green-600 border-green-200',
      action: () => navigate('/alumni-profile-management'),
      show: true
    },
    {
      id: 'join-event',
      title: 'Discover Events',
      description: 'Find networking and social events near you',
      icon: 'Calendar',
      color: 'bg-purple-50 text-purple-600 border-purple-200',
      action: () => navigate('/event-management'),
      show: true
    },
    {
      id: 'send-message',
      title: 'Connect with Alumni',
      description: 'Start conversations with fellow graduates',
      icon: 'MessageSquare',
      color: 'bg-orange-50 text-orange-600 border-orange-200',
      action: () => navigate('/messaging-system'),
      show: true
    }
  ];

  const visibleActions = quickActionItems?.filter(action => action?.show);

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <h2 className="text-lg font-semibold text-text-primary mb-4 flex items-center space-x-2">
        <Icon name="Zap" size={20} className="text-primary" />
        <span>Quick Actions</span>
      </h2>
      <div className="space-y-3">
        {visibleActions?.map((action) => (
          <div
            key={action?.id}
            className={`border rounded-lg p-4 cursor-pointer hover:shadow-elevation-1 transition-micro ${action?.color}`}
            onClick={action?.action}
          >
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0">
                <Icon name={action?.icon} size={20} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-sm mb-1">{action?.title}</h3>
                <p className="text-xs opacity-80 line-clamp-2">{action?.description}</p>
              </div>
              <Icon name="ChevronRight" size={16} className="opacity-60" />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-medium text-text-primary">Profile Strength</h3>
          <span className="text-sm text-muted-foreground">{profileCompletion}%</span>
        </div>
        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: `${profileCompletion}%` }}
          />
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          {profileCompletion < 100 
            ? `Complete ${100 - profileCompletion}% more to unlock all features`
            : 'Your profile is complete! Great job!'
          }
        </p>
      </div>
    </div>
  );
};

export default QuickActions;