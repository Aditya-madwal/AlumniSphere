import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const MessagePreview = ({ message }) => {
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      const diffInMinutes = Math.floor((now - date) / (1000 * 60));
      return `${diffInMinutes}m ago`;
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else {
      return date?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  return (
    <div className="flex items-start space-x-3 p-3 hover:bg-muted rounded-lg transition-micro cursor-pointer">
      <div className="relative">
        <Image
          src={message?.senderAvatar}
          alt={message?.senderName}
          className="w-10 h-10 rounded-full object-cover"
        />
        {message?.isOnline && (
          <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-success border-2 border-card rounded-full"></div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <h5 className="font-medium text-text-primary truncate">{message?.senderName}</h5>
          <span className="text-xs text-text-secondary">{formatTime(message?.timestamp)}</span>
        </div>
        
        <p className="text-sm text-text-secondary line-clamp-2 mb-1">{message?.content}</p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {message?.hasAttachment && (
              <Icon name="Paperclip" size={12} className="text-text-secondary" />
            )}
            {message?.type === 'group' && (
              <Icon name="Users" size={12} className="text-text-secondary" />
            )}
          </div>
          {!message?.isRead && (
            <div className="w-2 h-2 bg-primary rounded-full"></div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessagePreview;