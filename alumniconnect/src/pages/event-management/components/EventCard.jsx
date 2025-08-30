import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const EventCard = ({ event, onEdit, onViewAttendees, onDelete }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'upcoming':
        return 'bg-success text-success-foreground';
      case 'ongoing':
        return 'bg-warning text-warning-foreground';
      case 'past':
        return 'bg-muted text-muted-foreground';
      case 'draft':
        return 'bg-secondary text-secondary-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getProgressPercentage = () => {
    if (event?.maxAttendees === 0) return 0;
    return Math.min((event?.rsvpCount / event?.maxAttendees) * 100, 100);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-elevation-2 transition-micro">
      <div className="relative">
        <Image
          src={event?.image}
          alt={event?.title}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-3 left-3">
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(event?.status)}`}>
            {event?.status?.charAt(0)?.toUpperCase() + event?.status?.slice(1)}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <span className="bg-black/50 text-white px-2 py-1 text-xs rounded-full">
            {event?.type}
          </span>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-text-primary text-lg line-clamp-2 flex-1">
            {event?.title}
          </h3>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-text-secondary text-sm">
            <Icon name="Calendar" size={16} className="mr-2" />
            <span>{formatDate(event?.date)} at {formatTime(event?.date)}</span>
          </div>
          <div className="flex items-center text-text-secondary text-sm">
            <Icon name="MapPin" size={16} className="mr-2" />
            <span className="line-clamp-1">{event?.location}</span>
          </div>
        </div>

        <p className="text-text-secondary text-sm mb-4 line-clamp-2">
          {event?.description}
        </p>

        <div className="mb-4">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-text-secondary">RSVP Progress</span>
            <span className="font-medium text-text-primary">
              {event?.rsvpCount}/{event?.maxAttendees}
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${getProgressPercentage()}%` }}
            ></div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 text-sm text-text-secondary">
            <div className="flex items-center">
              <Icon name="Users" size={16} className="mr-1" />
              <span>{event?.rsvpCount}</span>
            </div>
            <div className="flex items-center">
              <Icon name="MessageSquare" size={16} className="mr-1" />
              <span>{event?.messageCount}</span>
            </div>
            <div className="flex items-center">
              <Icon name="Eye" size={16} className="mr-1" />
              <span>{event?.viewCount}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2 mt-4 pt-4 border-t border-border">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onViewAttendees(event)}
            iconName="Users"
            iconPosition="left"
            className="flex-1"
          >
            Attendees
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onEdit(event)}
            iconName="Edit"
            iconPosition="left"
            className="flex-1"
          >
            Edit
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(event)}
            className="text-error hover:text-error hover:bg-error/10"
          >
            <Icon name="Trash2" size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;