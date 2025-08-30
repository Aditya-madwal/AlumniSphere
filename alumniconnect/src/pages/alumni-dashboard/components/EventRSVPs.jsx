import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EventRSVPs = ({ rsvpEvents }) => {
  const navigate = useNavigate();

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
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

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'waitlist':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmed':
        return 'CheckCircle';
      case 'pending':
        return 'Clock';
      case 'waitlist':
        return 'Users';
      default:
        return 'Calendar';
    }
  };

  const getDaysUntilEvent = (dateString) => {
    const eventDate = new Date(dateString);
    const today = new Date();
    const diffTime = eventDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Tomorrow';
    if (diffDays > 0) return `In ${diffDays} days`;
    return 'Past event';
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-text-primary flex items-center space-x-2">
          <Icon name="CalendarCheck" size={20} className="text-primary" />
          <span>Your Event RSVPs</span>
        </h2>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('/event-management')}
          className="text-primary hover:text-primary/80"
        >
          Manage
        </Button>
      </div>
      <div className="space-y-4">
        {rsvpEvents?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="CalendarCheck" size={48} className="text-muted-foreground mx-auto mb-4" />
            <p className="text-text-secondary">No upcoming RSVPs</p>
            <p className="text-sm text-muted-foreground mb-4">Discover and register for events</p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate('/event-management')}
            >
              Browse Events
            </Button>
          </div>
        ) : (
          rsvpEvents?.map((event) => (
            <div
              key={event?.id}
              className="border border-border rounded-lg p-4 hover:shadow-elevation-1 transition-micro"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="font-medium text-text-primary">{event?.title}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(event?.rsvpStatus)}`}>
                      <Icon name={getStatusIcon(event?.rsvpStatus)} size={12} className="inline mr-1" />
                      {event?.rsvpStatus?.charAt(0)?.toUpperCase() + event?.rsvpStatus?.slice(1)}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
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

                  <div className="flex items-center justify-between">
                    <div className="text-sm">
                      <span className="text-muted-foreground">
                        {getDaysUntilEvent(event?.date)}
                      </span>
                      {event?.attendees && (
                        <span className="text-muted-foreground ml-2">
                          • {event?.attendees} attending
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      {event?.rsvpStatus === 'pending' && (
                        <>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => console.log('Decline RSVP:', event?.id)}
                          >
                            Decline
                          </Button>
                          <Button
                            variant="default"
                            size="sm"
                            onClick={() => console.log('Confirm RSVP:', event?.id)}
                          >
                            Confirm
                          </Button>
                        </>
                      )}
                      
                      {event?.rsvpStatus === 'confirmed' && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => console.log('View event details:', event?.id)}
                        >
                          View Details
                        </Button>
                      )}
                      
                      {event?.rsvpStatus === 'waitlist' && (
                        <Button
                          variant="outline"
                          size="sm"
                          disabled
                        >
                          On Waitlist
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {event?.notes && (
                <div className="mt-3 p-3 bg-muted/50 rounded-lg">
                  <p className="text-sm text-text-secondary">
                    <Icon name="Info" size={14} className="inline mr-1" />
                    {event?.notes}
                  </p>
                </div>
              )}
            </div>
          ))
        )}
      </div>
      {rsvpEvents?.length > 0 && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              {rsvpEvents?.filter(e => e?.rsvpStatus === 'confirmed')?.length} confirmed, 
              {rsvpEvents?.filter(e => e?.rsvpStatus === 'pending')?.length} pending
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/event-management')}
              className="text-primary hover:text-primary/80"
            >
              View All Events
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventRSVPs;