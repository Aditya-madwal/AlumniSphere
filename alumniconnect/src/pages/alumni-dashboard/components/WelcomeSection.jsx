import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const WelcomeSection = ({ userProfile }) => {
  const currentHour = new Date()?.getHours();
  const getGreeting = () => {
    if (currentHour < 12) return 'Good morning';
    if (currentHour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="bg-gradient-to-r from-primary to-primary/80 rounded-lg p-6 text-white mb-6">
      <div className="flex items-center space-x-4">
        <div className="w-16 h-16 rounded-full overflow-hidden bg-white/20 flex-shrink-0">
          <Image
            src={userProfile?.avatar}
            alt={userProfile?.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1">
          <h1 className="text-2xl font-bold mb-1">
            {getGreeting()}, {userProfile?.firstName}!
          </h1>
          <p className="text-white/90 mb-2">
            Welcome back to your AlumniConnect dashboard
          </p>
          <div className="flex items-center space-x-4 text-sm text-white/80">
            <div className="flex items-center space-x-1">
              <Icon name="GraduationCap" size={16} />
              <span>Class of {userProfile?.graduationYear}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="MapPin" size={16} />
              <span>{userProfile?.location}</span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm text-white/80 mb-1">Profile Completion</div>
          <div className="flex items-center space-x-2">
            <div className="w-20 h-2 bg-white/20 rounded-full overflow-hidden">
              <div 
                className="h-full bg-white rounded-full transition-all duration-300"
                style={{ width: `${userProfile?.profileCompletion}%` }}
              />
            </div>
            <span className="text-sm font-medium">{userProfile?.profileCompletion}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeSection;