import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import EventCard from './EventCard';

const UpcomingEventsSection = () => {
  const upcomingEvents = [
    {
      id: 1,
      title: "Annual Alumni Gala 2024",
      date: "2024-12-15T19:00:00Z",
      time: "7:00 PM - 11:00 PM",
      location: "Grand Ballroom, University Center",
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=200&fit=crop",
      status: "Upcoming",
      rsvpCount: 147,
      views: 892,
      description: "Join us for an elegant evening celebrating our alumni achievements"
    },
    {
      id: 2,
      title: "Tech Industry Networking Meetup",
      date: "2024-11-20T18:30:00Z",
      time: "6:30 PM - 9:00 PM",
      location: "Innovation Hub, Downtown Campus",
      image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=400&h=200&fit=crop",
      status: "Upcoming",
      rsvpCount: 73,
      views: 456,
      description: "Connect with fellow alumni working in technology sector"
    },
    {
      id: 3,
      title: "Career Development Workshop",
      date: "2024-11-10T14:00:00Z",
      time: "2:00 PM - 5:00 PM",
      location: "Virtual Event",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=200&fit=crop",
      status: "Upcoming",
      rsvpCount: 89,
      views: 623,
      description: "Professional development session for recent graduates"
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">Upcoming Events</h3>
          <p className="text-sm text-text-secondary">Events scheduled for the next 30 days</p>
        </div>
        <Button variant="outline" size="sm">
          <Icon name="Calendar" size={16} className="mr-2" />
          View Calendar
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {upcomingEvents?.map((event) => (
          <EventCard key={event?.id} event={event} />
        ))}
      </div>
      <div className="flex justify-center mt-6">
        <Button variant="outline" size="sm">
          View All Events
          <Icon name="ArrowRight" size={16} className="ml-2" />
        </Button>
      </div>
    </div>
  );
};

export default UpcomingEventsSection;