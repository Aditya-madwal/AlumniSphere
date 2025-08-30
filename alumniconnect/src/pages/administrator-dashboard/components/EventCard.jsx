import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const EventCard = ({ event }) => {
  const getStatusColor = (status) => {
    const colors = {
      'Upcoming': 'bg-accent text-accent-foreground',
      'In Progress': 'bg-warning text-warning-foreground',
      'Completed': 'bg-success text-success-foreground',
      'Cancelled': 'bg-error text-error-foreground'
    };
    return colors?.[status] || 'bg-muted text-muted-foreground';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-elevation-2 transition-micro">
      <div className="relative h-32 overflow-hidden">
        <Image
          src={event?.image}
          alt={event?.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(event?.status)}`}>
            {event?.status}
          </span>
        </div>
      </div>
      <div className="p-4">
        <h4 className="font-semibold text-text-primary mb-2 line-clamp-2">{event?.title}</h4>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center space-x-2 text-sm text-text-secondary">
            <Icon name="Calendar" size={14} />
            <span>{formatDate(event?.date)}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-text-secondary">
            <Icon name="Clock" size={14} />
            <span>{event?.time}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-text-secondary">
            <Icon name="MapPin" size={14} />
            <span className="truncate">{event?.location}</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Icon name="Users" size={14} className="text-success" />
              <span className="text-sm font-medium text-success">{event?.rsvpCount}</span>
              <span className="text-xs text-text-secondary">RSVPs</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Eye" size={14} className="text-text-secondary" />
              <span className="text-sm text-text-secondary">{event?.views}</span>
            </div>
          </div>
          <button className="text-primary hover:text-primary/80 transition-micro">
            <Icon name="ExternalLink" size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;