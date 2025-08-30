import React, { useState } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const NotificationPanel = ({ isOpen, onClose, userRole = 'administrator' }) => {
  const [activeTab, setActiveTab] = useState('all');
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'info',
      title: userRole === 'administrator' ? 'New alumni registration' : 'Event invitation',
      message: userRole === 'administrator' ? 'John Smith has joined the network' : 'You\'re invited to the Tech Networking Meetup',
      timestamp: '2 minutes ago',
      read: false,
      category: 'system'
    },
    {
      id: 2,
      type: 'warning',
      title: userRole === 'administrator' ? 'Event capacity warning' : 'Event reminder',
      message: userRole === 'administrator' ? 'Annual Gala is 90% full' : 'Annual Gala is tomorrow at 7 PM',
      timestamp: '1 hour ago',
      read: false,
      category: 'event'
    },
    {
      id: 3,
      type: 'success',
      title: userRole === 'administrator' ? 'Report generated' : 'Profile updated',
      message: userRole === 'administrator' ? 'Monthly alumni engagement report is ready' : 'Your profile changes have been saved',
      timestamp: '3 hours ago',
      read: true,
      category: 'system'
    },
    {
      id: 4,
      type: 'message',
      title: 'New message',
      message: userRole === 'administrator' ? 'Sarah Johnson sent a message about the reunion' : 'Mike Chen sent you a connection request',
      timestamp: '5 hours ago',
      read: false,
      category: 'message'
    }
  ]);

  const tabs = [
    { id: 'all', label: 'All', count: notifications?.length },
    { id: 'unread', label: 'Unread', count: notifications?.filter(n => !n?.read)?.length },
    { id: 'system', label: 'System', count: notifications?.filter(n => n?.category === 'system')?.length },
    { id: 'message', label: 'Messages', count: notifications?.filter(n => n?.category === 'message')?.length }
  ];

  const getFilteredNotifications = () => {
    switch (activeTab) {
      case 'unread':
        return notifications?.filter(n => !n?.read);
      case 'system':
        return notifications?.filter(n => n?.category === 'system');
      case 'message':
        return notifications?.filter(n => n?.category === 'message');
      default:
        return notifications;
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'info':
        return { name: 'Info', color: 'text-accent' };
      case 'warning':
        return { name: 'AlertTriangle', color: 'text-warning' };
      case 'success':
        return { name: 'CheckCircle', color: 'text-success' };
      case 'message':
        return { name: 'MessageSquare', color: 'text-primary' };
      default:
        return { name: 'Bell', color: 'text-muted-foreground' };
    }
  };

  const markAsRead = (id) => {
    setNotifications(prev =>
      prev?.map(notification =>
        notification?.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev?.map(notification => ({ ...notification, read: true }))
    );
  };

  const deleteNotification = (id) => {
    setNotifications(prev => prev?.filter(notification => notification?.id !== id));
  };

  if (!isOpen) return null;

  const filteredNotifications = getFilteredNotifications();

  return (
    <div className="absolute right-0 top-full mt-2 w-96 bg-popover border border-border rounded-lg shadow-elevation-2 z-50">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h3 className="font-semibold text-text-primary">Notifications</h3>
        <div className="flex items-center space-x-2">
          {notifications?.some(n => !n?.read) && (
            <Button
              variant="ghost"
              size="sm"
              onClick={markAllAsRead}
              className="text-xs"
            >
              Mark all read
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
          >
            <Icon name="X" size={16} />
          </Button>
        </div>
      </div>
      {/* Tabs */}
      <div className="flex border-b border-border">
        {tabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => setActiveTab(tab?.id)}
            className={`
              flex-1 px-3 py-2 text-sm font-medium transition-micro relative
              ${activeTab === tab?.id
                ? 'text-primary border-b-2 border-primary bg-primary/5' :'text-text-secondary hover:text-text-primary hover:bg-muted'
              }
            `}
          >
            {tab?.label}
            {tab?.count > 0 && (
              <span className={`
                ml-1 px-1.5 py-0.5 text-xs rounded-full
                ${activeTab === tab?.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-text-secondary'
                }
              `}>
                {tab?.count}
              </span>
            )}
          </button>
        ))}
      </div>
      {/* Notifications List */}
      <div className="max-h-96 overflow-y-auto">
        {filteredNotifications?.length === 0 ? (
          <div className="p-8 text-center">
            <Icon name="Bell" size={48} className="text-muted-foreground mx-auto mb-4" />
            <h4 className="font-medium text-text-primary mb-2">No notifications</h4>
            <p className="text-sm text-text-secondary">
              {activeTab === 'unread' ? 'All caught up!' : 'You\'ll see notifications here when they arrive'}
            </p>
          </div>
        ) : (
          <div className="py-2">
            {filteredNotifications?.map((notification) => {
              const iconConfig = getNotificationIcon(notification?.type);
              return (
                <div
                  key={notification?.id}
                  className={`
                    relative px-4 py-3 border-b border-border last:border-b-0 hover:bg-muted transition-micro
                    ${!notification?.read ? 'bg-primary/5' : ''}
                  `}
                >
                  <div className="flex items-start space-x-3">
                    <div className={`mt-0.5 ${iconConfig?.color}`}>
                      <Icon name={iconConfig?.name} size={16} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <h4 className="font-medium text-text-primary text-sm">
                          {notification?.title}
                        </h4>
                        <div className="flex items-center space-x-1 ml-2">
                          {!notification?.read && (
                            <button
                              onClick={() => markAsRead(notification?.id)}
                              className="text-primary hover:text-primary/80 transition-micro"
                              title="Mark as read"
                            >
                              <Icon name="Circle" size={8} />
                            </button>
                          )}
                          <button
                            onClick={() => deleteNotification(notification?.id)}
                            className="text-muted-foreground hover:text-error transition-micro opacity-0 group-hover:opacity-100"
                            title="Delete notification"
                          >
                            <Icon name="X" size={14} />
                          </button>
                        </div>
                      </div>
                      <p className="text-sm text-text-secondary mt-1 line-clamp-2">
                        {notification?.message}
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">
                        {notification?.timestamp}
                      </p>
                    </div>
                  </div>
                  {!notification?.read && (
                    <div className="absolute left-2 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-primary rounded-full"></div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
      {/* Footer */}
      {filteredNotifications?.length > 0 && (
        <div className="p-4 border-t border-border">
          <Button
            variant="ghost"
            size="sm"
            className="w-full"
            onClick={() => console.log('View all notifications')}
          >
            View all notifications
          </Button>
        </div>
      )}
    </div>
  );
};

export default NotificationPanel;