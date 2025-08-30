import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AnnouncementsList = ({ announcements }) => {
  const [expandedAnnouncement, setExpandedAnnouncement] = useState(null);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getAnnouncementIcon = (type) => {
    switch (type) {
      case 'news':
        return 'Newspaper';
      case 'event':
        return 'Calendar';
      case 'achievement':
        return 'Trophy';
      case 'update':
        return 'Info';
      default:
        return 'Bell';
    }
  };

  const getAnnouncementColor = (type) => {
    switch (type) {
      case 'news':
        return 'text-blue-600';
      case 'event':
        return 'text-green-600';
      case 'achievement':
        return 'text-yellow-600';
      case 'update':
        return 'text-purple-600';
      default:
        return 'text-gray-600';
    }
  };

  const toggleExpanded = (id) => {
    setExpandedAnnouncement(expandedAnnouncement === id ? null : id);
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-text-primary flex items-center space-x-2">
          <Icon name="Bell" size={20} className="text-primary" />
          <span>Recent Announcements</span>
        </h2>
        <Button
          variant="ghost"
          size="sm"
          className="text-primary hover:text-primary/80"
        >
          View All
        </Button>
      </div>
      <div className="space-y-4">
        {announcements?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="Bell" size={48} className="text-muted-foreground mx-auto mb-4" />
            <p className="text-text-secondary">No recent announcements</p>
            <p className="text-sm text-muted-foreground">Stay tuned for updates from your institution</p>
          </div>
        ) : (
          announcements?.map((announcement) => (
            <div
              key={announcement?.id}
              className="border border-border rounded-lg p-4 hover:shadow-elevation-1 transition-micro"
            >
              <div className="flex items-start space-x-3">
                <div className={`mt-1 ${getAnnouncementColor(announcement?.type)}`}>
                  <Icon name={getAnnouncementIcon(announcement?.type)} size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-text-primary">{announcement?.title}</h3>
                    <span className="text-sm text-muted-foreground">
                      {formatDate(announcement?.date)}
                    </span>
                  </div>
                  <p className="text-sm text-text-secondary mb-3">
                    {expandedAnnouncement === announcement?.id
                      ? announcement?.content
                      : `${announcement?.content?.substring(0, 150)}${announcement?.content?.length > 150 ? '...' : ''}`
                    }
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span>By {announcement?.author}</span>
                      {announcement?.category && (
                        <span className="px-2 py-1 bg-muted rounded-full text-xs">
                          {announcement?.category}
                        </span>
                      )}
                    </div>
                    {announcement?.content?.length > 150 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleExpanded(announcement?.id)}
                        className="text-primary hover:text-primary/80"
                      >
                        {expandedAnnouncement === announcement?.id ? 'Show Less' : 'Read More'}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AnnouncementsList;