import React from 'react';
import Icon from '../../../components/AppIcon';

const AchievementBadges = ({ achievements, userStats }) => {
  const getBadgeIcon = (type) => {
    switch (type) {
      case 'networking':
        return 'Users';
      case 'events':
        return 'Calendar';
      case 'donations':
        return 'Heart';
      case 'mentorship':
        return 'GraduationCap';
      case 'volunteer':
        return 'HandHeart';
      case 'career':
        return 'Briefcase';
      default:
        return 'Award';
    }
  };

  const getBadgeColor = (type, level) => {
    const baseColors = {
      networking: 'blue',
      events: 'green',
      donations: 'red',
      mentorship: 'purple',
      volunteer: 'orange',
      career: 'indigo'
    };
    
    const color = baseColors?.[type] || 'gray';
    
    switch (level) {
      case 'bronze':
        return `bg-amber-100 text-amber-800 border-amber-200`;
      case 'silver':
        return `bg-gray-100 text-gray-800 border-gray-200`;
      case 'gold':
        return `bg-yellow-100 text-yellow-800 border-yellow-200`;
      default:
        return `bg-${color}-100 text-${color}-800 border-${color}-200`;
    }
  };

  const getProgressToNext = (current, thresholds) => {
    const sortedThresholds = Object.entries(thresholds)?.sort(([,a], [,b]) => a - b);
    
    for (let i = 0; i < sortedThresholds?.length; i++) {
      const [level, threshold] = sortedThresholds?.[i];
      if (current < threshold) {
        return {
          nextLevel: level,
          needed: threshold - current,
          progress: i > 0 ? ((current - sortedThresholds?.[i-1]?.[1]) / (threshold - sortedThresholds?.[i-1]?.[1])) * 100 : (current / threshold) * 100
        };
      }
    }
    
    return { nextLevel: 'max', needed: 0, progress: 100 };
  };

  const badgeCategories = [
    {
      type: 'networking',
      title: 'Networking',
      description: 'Connect with fellow alumni',
      current: userStats?.connections || 0,
      thresholds: { bronze: 5, silver: 15, gold: 50 }
    },
    {
      type: 'events',
      title: 'Event Participation',
      description: 'Attend alumni events',
      current: userStats?.eventsAttended || 0,
      thresholds: { bronze: 3, silver: 10, gold: 25 }
    },
    {
      type: 'donations',
      title: 'Giving Back',
      description: 'Support your alma mater',
      current: userStats?.donationCount || 0,
      thresholds: { bronze: 1, silver: 5, gold: 15 }
    }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-text-primary flex items-center space-x-2">
          <Icon name="Award" size={20} className="text-primary" />
          <span>Your Achievements</span>
        </h2>
      </div>
      {/* Earned Badges */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-text-primary mb-3">Earned Badges</h3>
        <div className="grid grid-cols-2 gap-3">
          {achievements?.map((achievement) => (
            <div
              key={achievement?.id}
              className={`border rounded-lg p-3 text-center ${getBadgeColor(achievement?.type, achievement?.level)}`}
            >
              <div className="flex justify-center mb-2">
                <Icon name={getBadgeIcon(achievement?.type)} size={24} />
              </div>
              <h4 className="font-medium text-sm mb-1">{achievement?.title}</h4>
              <p className="text-xs opacity-80">{achievement?.description}</p>
              <div className="mt-2">
                <span className="text-xs font-medium px-2 py-1 bg-white/50 rounded-full">
                  {achievement?.level?.charAt(0)?.toUpperCase() + achievement?.level?.slice(1)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Progress Towards Next Badges */}
      <div>
        <h3 className="text-sm font-medium text-text-primary mb-3">Progress Towards Next Badges</h3>
        <div className="space-y-4">
          {badgeCategories?.map((category) => {
            const progress = getProgressToNext(category?.current, category?.thresholds);
            const hasEarned = achievements?.some(a => a?.type === category?.type);
            
            if (progress?.nextLevel === 'max' && hasEarned) return null;
            
            return (
              <div key={category?.type} className="border border-border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Icon name={getBadgeIcon(category?.type)} size={16} className="text-muted-foreground" />
                    <span className="font-medium text-sm text-text-primary">{category?.title}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {category?.current}/{category?.thresholds?.[progress?.nextLevel] || 'Max'}
                  </span>
                </div>
                <p className="text-xs text-text-secondary mb-3">{category?.description}</p>
                <div className="space-y-2">
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(progress?.progress, 100)}%` }}
                    />
                  </div>
                  
                  {progress?.nextLevel !== 'max' && (
                    <p className="text-xs text-muted-foreground">
                      {progress?.needed} more to earn {progress?.nextLevel} badge
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {/* Overall Stats */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-lg font-bold text-primary">{achievements?.length}</div>
            <p className="text-xs text-muted-foreground">Badges Earned</p>
          </div>
          <div>
            <div className="text-lg font-bold text-primary">{userStats?.totalPoints || 0}</div>
            <p className="text-xs text-muted-foreground">Total Points</p>
          </div>
          <div>
            <div className="text-lg font-bold text-primary">
              {Math.round(((userStats?.connections || 0) + (userStats?.eventsAttended || 0) + (userStats?.donationCount || 0)) / 3 * 10)}%
            </div>
            <p className="text-xs text-muted-foreground">Engagement</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AchievementBadges;