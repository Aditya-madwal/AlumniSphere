import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import MessagePreview from './MessagePreview';

const RecentMessagesSection = () => {
  const recentMessages = [
    {
      id: 1,
      senderName: "Sarah Johnson",
      senderAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      content: "Hi! I wanted to discuss the upcoming reunion planning. Could we schedule a meeting this week?",
      timestamp: new Date(Date.now() - 900000), // 15 minutes ago
      isRead: false,
      hasAttachment: false,
      type: "direct",
      isOnline: true
    },
    {
      id: 2,
      senderName: "Michael Chen",
      senderAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      content: "Thank you for organizing the networking event. The response has been fantastic! Attached are the final headcount numbers.",
      timestamp: new Date(Date.now() - 3600000), // 1 hour ago
      isRead: false,
      hasAttachment: true,
      type: "direct",
      isOnline: false
    },
    {
      id: 3,
      senderName: "Alumni Committee",
      senderAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      content: "Monthly committee meeting scheduled for next Friday. Please review the agenda and budget proposals beforehand.",
      timestamp: new Date(Date.now() - 7200000), // 2 hours ago
      isRead: true,
      hasAttachment: false,
      type: "group",
      isOnline: true
    },
    {
      id: 4,
      senderName: "David Park",
      senderAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      content: "I\'d like to volunteer for the mentorship program. How can I get started?",
      timestamp: new Date(Date.now() - 10800000), // 3 hours ago
      isRead: true,
      hasAttachment: false,
      type: "direct",
      isOnline: false
    },
    {
      id: 5,
      senderName: "Jessica Williams",
      senderAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
      content: "The career fair was amazing! Thank you for inviting me to speak. Here are some photos from the event.",
      timestamp: new Date(Date.now() - 14400000), // 4 hours ago
      isRead: true,
      hasAttachment: true,
      type: "direct",
      isOnline: true
    }
  ];

  const unreadCount = recentMessages?.filter(message => !message?.isRead)?.length;

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">Recent Messages</h3>
          <p className="text-sm text-text-secondary">
            Latest conversations {unreadCount > 0 && `• ${unreadCount} unread`}
          </p>
        </div>
        <Button variant="outline" size="sm">
          <Icon name="MessageSquare" size={16} className="mr-2" />
          View All
        </Button>
      </div>
      <div className="space-y-1">
        {recentMessages?.map((message) => (
          <MessagePreview key={message?.id} message={message} />
        ))}
      </div>
      <div className="flex justify-center mt-6 pt-4 border-t border-border">
        <Button variant="default" size="sm">
          <Icon name="Plus" size={16} className="mr-2" />
          Compose Message
        </Button>
      </div>
    </div>
  );
};

export default RecentMessagesSection;