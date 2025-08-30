import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const AlumniProfileCard = ({ alumni }) => {
  const getStatusColor = (status) => {
    const colors = {
      'Recently Updated': 'bg-success text-success-foreground',
      'New Registration': 'bg-accent text-accent-foreground',
      'Profile Complete': 'bg-primary text-primary-foreground'
    };
    return colors?.[status] || 'bg-muted text-muted-foreground';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 min-w-[280px] hover:shadow-elevation-2 transition-micro">
      <div className="flex items-start space-x-3 mb-3">
        <div className="relative">
          <Image
            src={alumni?.avatar}
            alt={alumni?.name}
            className="w-12 h-12 rounded-full object-cover"
          />
          {alumni?.isOnline && (
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-success border-2 border-card rounded-full"></div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-text-primary truncate">{alumni?.name}</h4>
          <p className="text-sm text-text-secondary truncate">{alumni?.position}</p>
          <p className="text-xs text-text-secondary">{alumni?.company}</p>
        </div>
      </div>
      <div className="flex items-center justify-between mb-3">
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(alumni?.status)}`}>
          {alumni?.status}
        </span>
        <span className="text-xs text-text-secondary">{alumni?.lastUpdated}</span>
      </div>
      <div className="flex items-center space-x-4 text-xs text-text-secondary">
        <div className="flex items-center space-x-1">
          <Icon name="GraduationCap" size={14} />
          <span>{alumni?.graduationYear}</span>
        </div>
        <div className="flex items-center space-x-1">
          <Icon name="MapPin" size={14} />
          <span>{alumni?.location}</span>
        </div>
      </div>
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
        <div className="flex items-center space-x-2">
          <Icon name="Calendar" size={14} className="text-text-secondary" />
          <span className="text-xs text-text-secondary">{alumni?.eventsAttended} events</span>
        </div>
        <button className="text-primary hover:text-primary/80 transition-micro">
          <Icon name="ExternalLink" size={14} />
        </button>
      </div>
    </div>
  );
};

export default AlumniProfileCard;