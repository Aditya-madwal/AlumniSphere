import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const UpcomingEvents = ({ events }) => {
  const navigate = useNavigate();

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

  const getEventTypeIcon = (type) => {
    switch (type) {
      case 'networking':
        return 'Users';
      case 'reunion':
        return 'Heart';
      case 'workshop':
        return 'BookOpen';
      case 'fundraiser':
        return 'DollarSign';
      default:
        return 'Calendar';
    }
  };

  const getEventTypeColor = (type) => {
    switch (type) {
      case 'networking':
        return 'bg-blue-100 text-blue-800';
      case 'reunion':
        return 'bg-pink-100 text-pink-800';
      case 'workshop':
        return 'bg-green-100 text-green-800';
      case 'fundraiser':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-text-primary flex items-center space-x-2">
          <Icon name="Calendar" size={20} className="text-primary" />
          <span>Upcoming Events</span>
        </h2>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('/event-management')}
          className="text-primary hover:text-primary/80"
        >
          View All
        </Button>
      </div>
      <div className="space-y-4">
        {events?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="Calendar" size={48} className="text-muted-foreground mx-auto mb-4" />
            <p className="text-text-secondary">No upcoming events</p>
            <p className="text-sm text-muted-foreground">Check back later for new events</p>
          </div>
        ) : (
          events?.map((event) => (
            <div
              key={event?.id}
              className="border border-border rounded-lg p-4 hover:shadow-elevation-1 transition-micro"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getEventTypeColor(event?.type)}`}>
                      <Icon name={getEventTypeIcon(event?.type)} size={12} className="inline mr-1" />
                      {event?.type?.charAt(0)?.toUpperCase() + event?.type?.slice(1)}
                    </span>
                    {event?.isRegistered && (
                      <span className="px-2 py-1 bg-success/10 text-success rounded-full text-xs font-medium">
                        Registered
                      </span>
                    )}
                  </div>
                  <h3 className="font-medium text-text-primary mb-1">{event?.title}</h3>
                  <p className="text-sm text-text-secondary mb-2 line-clamp-2">{event?.description}</p>
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Icon name="Calendar" size={14} />
                      <span>{formatDate(event?.date)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Icon name="Clock" size={14} />
                      <span>{formatTime(event?.date)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Icon name="MapPin" size={14} />
                      <span>{event?.location}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-sm text-text-secondary">
                  <Icon name="Users" size={14} />
                  <span>{event?.attendees} attending</span>
                </div>
                {!event?.isRegistered ? (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => console.log('Register for event:', event?.id)}
                  >
                    Register
                  </Button>
                ) : (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => console.log('View event details:', event?.id)}
                  >
                    View Details
                  </Button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default UpcomingEvents;