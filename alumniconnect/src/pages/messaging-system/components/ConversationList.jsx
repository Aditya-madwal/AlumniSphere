import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';


const ConversationList = ({ 
  conversations, 
  activeConversation, 
  onConversationSelect, 
  onNewMessage,
  userRole = 'administrator' 
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredConversations = conversations?.filter(conversation =>
    conversation?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
    conversation?.lastMessage?.toLowerCase()?.includes(searchQuery?.toLowerCase())
  );

  const formatTime = (timestamp) => {
    const now = new Date();
    const messageTime = new Date(timestamp);
    const diffInHours = (now - messageTime) / (1000 * 60 * 60);

    if (diffInHours < 1) {
      const diffInMinutes = Math.floor((now - messageTime) / (1000 * 60));
      return `${diffInMinutes}m`;
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h`;
    } else {
      return messageTime?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  return (
    <div className="w-80 bg-card border-r border-border flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-text-primary">Messages</h2>
          <button
            onClick={onNewMessage}
            className="w-8 h-8 bg-primary text-primary-foreground rounded-lg flex items-center justify-center hover:bg-primary/90 transition-micro"
          >
            <Icon name="Plus" size={16} />
          </button>
        </div>
        
        {/* Search */}
        <div className="relative">
          <Icon 
            name="Search" 
            size={16} 
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
          />
          <input
            type="text"
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e?.target?.value)}
            className="w-full pl-9 pr-4 py-2 bg-surface border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-micro text-sm"
          />
        </div>
      </div>
      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto">
        {filteredConversations?.length === 0 ? (
          <div className="p-8 text-center">
            <Icon name="MessageSquare" size={48} className="text-muted-foreground mx-auto mb-4" />
            <h3 className="font-medium text-text-primary mb-2">No conversations</h3>
            <p className="text-sm text-text-secondary">
              {searchQuery ? 'No conversations match your search' : 'Start a new conversation to get started'}
            </p>
          </div>
        ) : (
          <div className="py-2">
            {filteredConversations?.map((conversation) => (
              <button
                key={conversation?.id}
                onClick={() => onConversationSelect(conversation)}
                className={`
                  w-full flex items-center space-x-3 px-4 py-3 hover:bg-muted transition-micro text-left
                  ${activeConversation?.id === conversation?.id ? 'bg-primary/10 border-r-2 border-primary' : ''}
                `}
              >
                <div className="relative flex-shrink-0">
                  <Image
                    src={conversation?.avatar}
                    alt={conversation?.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  {conversation?.isOnline && (
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-success rounded-full border-2 border-card"></div>
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-medium text-text-primary truncate">
                      {conversation?.name}
                    </h4>
                    <span className="text-xs text-text-secondary flex-shrink-0">
                      {formatTime(conversation?.timestamp)}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-text-secondary truncate flex-1">
                      {conversation?.isTyping ? (
                        <span className="text-primary italic">typing...</span>
                      ) : (
                        <>
                          {conversation?.lastSender === 'You' && (
                            <span className="text-text-secondary">You: </span>
                          )}
                          {conversation?.lastMessage}
                        </>
                      )}
                    </p>
                    
                    <div className="flex items-center space-x-1 ml-2">
                      {conversation?.unreadCount > 0 && (
                        <span className="bg-primary text-primary-foreground text-xs rounded-full px-2 py-0.5 min-w-[20px] text-center">
                          {conversation?.unreadCount > 99 ? '99+' : conversation?.unreadCount}
                        </span>
                      )}
                      {conversation?.isPinned && (
                        <Icon name="Pin" size={12} className="text-warning" />
                      )}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
      {/* Footer */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center space-x-2 text-xs text-text-secondary">
          <div className="w-2 h-2 bg-success rounded-full"></div>
          <span>Online</span>
          <div className="w-2 h-2 bg-muted rounded-full ml-4"></div>
          <span>Away</span>
        </div>
      </div>
    </div>
  );
};

export default ConversationList;