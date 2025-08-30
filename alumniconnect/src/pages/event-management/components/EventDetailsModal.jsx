import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const EventDetailsModal = ({ isOpen, onClose, event, onEdit, onDelete }) => {
  const [activeTab, setActiveTab] = useState('details');

  if (!isOpen || !event) return null;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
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

  const mockAttendees = [
    {
      id: 1,
      name: 'John Smith',
      email: 'john.smith@email.com',
      avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
      status: 'confirmed',
      registeredAt: '2024-01-15T10:30:00Z'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      email: 'sarah.johnson@email.com',
      avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
      status: 'confirmed',
      registeredAt: '2024-01-16T14:20:00Z'
    },
    {
      id: 3,
      name: 'Mike Chen',
      email: 'mike.chen@email.com',
      avatar: 'https://randomuser.me/api/portraits/men/3.jpg',
      status: 'pending',
      registeredAt: '2024-01-17T09:15:00Z'
    }
  ];

  const mockMessages = [
    {
      id: 1,
      sender: 'Admin',
      message: 'Welcome to the Annual Alumni Gala! We\'re excited to see everyone.',
      timestamp: '2024-01-15T10:00:00Z',
      type: 'announcement'
    },
    {
      id: 2,
      sender: 'John Smith',
      message: 'Looking forward to this event! Will there be parking available?',
      timestamp: '2024-01-16T15:30:00Z',
      type: 'question'
    }
  ];

  const tabs = [
    { id: 'details', label: 'Details', icon: 'Info' },
    { id: 'attendees', label: 'Attendees', icon: 'Users', count: mockAttendees?.length },
    { id: 'messages', label: 'Messages', icon: 'MessageSquare', count: mockMessages?.length },
    { id: 'analytics', label: 'Analytics', icon: 'BarChart3' }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'details':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="font-medium text-text-primary mb-2">Description</h3>
              <p className="text-text-secondary">{event?.description}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-medium text-text-primary mb-2">Event Details</h3>
                <div className="space-y-3">
                  <div className="flex items-center text-sm">
                    <Icon name="Calendar" size={16} className="mr-2 text-text-secondary" />
                    <span>{formatDate(event?.date)}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Icon name="Clock" size={16} className="mr-2 text-text-secondary" />
                    <span>{formatTime(event?.date)}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Icon name="MapPin" size={16} className="mr-2 text-text-secondary" />
                    <span>{event?.location}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Icon name="Tag" size={16} className="mr-2 text-text-secondary" />
                    <span className="capitalize">{event?.type}</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="font-medium text-text-primary mb-2">Registration</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">Registered:</span>
                    <span className="font-medium">{event?.rsvpCount}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">Capacity:</span>
                    <span className="font-medium">{event?.maxAttendees}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">Available:</span>
                    <span className="font-medium">{event?.maxAttendees - event?.rsvpCount}</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full"
                      style={{ width: `${(event?.rsvpCount / event?.maxAttendees) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'attendees':
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-text-primary">Registered Attendees</h3>
              <Button variant="outline" size="sm" iconName="Download">
                Export List
              </Button>
            </div>
            <div className="space-y-3">
              {mockAttendees?.map((attendee) => (
                <div key={attendee?.id} className="flex items-center justify-between p-3 bg-surface rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Image
                      src={attendee?.avatar}
                      alt={attendee?.name}
                      className="w-10 h-10 rounded-full"
                    />
                    <div>
                      <p className="font-medium text-text-primary">{attendee?.name}</p>
                      <p className="text-sm text-text-secondary">{attendee?.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      attendee?.status === 'confirmed' ?'bg-success/20 text-success' :'bg-warning/20 text-warning'
                    }`}>
                      {attendee?.status}
                    </span>
                    <Button variant="ghost" size="icon">
                      <Icon name="MoreVertical" size={16} />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'messages':
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-text-primary">Event Messages</h3>
              <Button variant="outline" size="sm" iconName="Plus">
                Send Message
              </Button>
            </div>
            <div className="space-y-3">
              {mockMessages?.map((message) => (
                <div key={message?.id} className="p-4 bg-surface rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-text-primary">{message?.sender}</span>
                    <span className="text-xs text-text-secondary">
                      {new Date(message.timestamp)?.toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-text-secondary">{message?.message}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'analytics':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-surface p-4 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-text-secondary">Total Views</p>
                    <p className="text-2xl font-bold text-text-primary">{event?.viewCount}</p>
                  </div>
                  <Icon name="Eye" size={24} className="text-primary" />
                </div>
              </div>
              
              <div className="bg-surface p-4 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-text-secondary">RSVPs</p>
                    <p className="text-2xl font-bold text-text-primary">{event?.rsvpCount}</p>
                  </div>
                  <Icon name="Users" size={24} className="text-success" />
                </div>
              </div>
              
              <div className="bg-surface p-4 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-text-secondary">Messages</p>
                    <p className="text-2xl font-bold text-text-primary">{event?.messageCount}</p>
                  </div>
                  <Icon name="MessageSquare" size={24} className="text-warning" />
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-medium text-text-primary mb-4">Registration Timeline</h3>
              <div className="bg-surface p-4 rounded-lg">
                <p className="text-text-secondary text-center py-8">
                  Registration analytics chart would be displayed here
                </p>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-popover rounded-lg shadow-elevation-2 w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="relative">
          <Image
            src={event?.image}
            alt={event?.title}
            className="w-full h-48 object-cover"
          />
          <div className="absolute top-4 right-4 flex items-center space-x-2">
            <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(event?.status)}`}>
              {event?.status?.charAt(0)?.toUpperCase() + event?.status?.slice(1)}
            </span>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="bg-black/20 text-white hover:bg-black/40"
            >
              <Icon name="X" size={20} />
            </Button>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-text-primary mb-2">{event?.title}</h1>
              <div className="flex items-center space-x-4 text-text-secondary">
                <div className="flex items-center">
                  <Icon name="Calendar" size={16} className="mr-1" />
                  <span>{formatDate(event?.date)}</span>
                </div>
                <div className="flex items-center">
                  <Icon name="MapPin" size={16} className="mr-1" />
                  <span>{event?.location}</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                onClick={() => onEdit(event)}
                iconName="Edit"
                iconPosition="left"
              >
                Edit
              </Button>
              <Button
                variant="destructive"
                onClick={() => onDelete(event)}
                iconName="Trash2"
                iconPosition="left"
              >
                Delete
              </Button>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-b border-border mb-6">
            <div className="flex space-x-8">
              {tabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`flex items-center space-x-2 py-2 border-b-2 transition-micro ${
                    activeTab === tab?.id
                      ? 'border-primary text-primary' :'border-transparent text-text-secondary hover:text-text-primary'
                  }`}
                >
                  <Icon name={tab?.icon} size={16} />
                  <span>{tab?.label}</span>
                  {tab?.count && (
                    <span className="bg-muted text-text-secondary px-2 py-0.5 text-xs rounded-full">
                      {tab?.count}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="max-h-96 overflow-y-auto">
            {renderTabContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetailsModal;