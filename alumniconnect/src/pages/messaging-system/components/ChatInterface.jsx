import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ChatInterface = ({ 
  conversation, 
  messages, 
  onSendMessage, 
  onFileUpload,
  userRole = 'administrator' 
}) => {
  const [messageText, setMessageText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = () => {
    if (messageText?.trim()) {
      onSendMessage(messageText?.trim());
      setMessageText('');
    }
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter' && !e?.shiftKey) {
      e?.preventDefault();
      handleSendMessage();
    }
  };

  const handleFileSelect = (e) => {
    const file = e?.target?.files?.[0];
    if (file) {
      onFileUpload(file);
    }
  };

  const formatMessageTime = (timestamp) => {
    return new Date(timestamp)?.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const formatMessageDate = (timestamp) => {
    const messageDate = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday?.setDate(yesterday?.getDate() - 1);

    if (messageDate?.toDateString() === today?.toDateString()) {
      return 'Today';
    } else if (messageDate?.toDateString() === yesterday?.toDateString()) {
      return 'Yesterday';
    } else {
      return messageDate?.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: messageDate?.getFullYear() !== today?.getFullYear() ? 'numeric' : undefined
      });
    }
  };

  const renderMessage = (message, index) => {
    const isCurrentUser = message?.sender === 'You';
    const showDateSeparator = index === 0 || 
      new Date(messages[index - 1].timestamp)?.toDateString() !== new Date(message.timestamp)?.toDateString();

    return (
      <React.Fragment key={message?.id}>
        {showDateSeparator && (
          <div className="flex items-center justify-center my-4">
            <div className="bg-muted text-text-secondary text-xs px-3 py-1 rounded-full">
              {formatMessageDate(message?.timestamp)}
            </div>
          </div>
        )}
        <div className={`flex items-end space-x-2 mb-4 ${isCurrentUser ? 'justify-end' : 'justify-start'}`}>
          {!isCurrentUser && (
            <Image
              src={conversation?.avatar}
              alt={conversation?.name}
              className="w-8 h-8 rounded-full object-cover flex-shrink-0"
            />
          )}
          
          <div className={`max-w-xs lg:max-w-md ${isCurrentUser ? 'order-1' : 'order-2'}`}>
            <div className={`
              px-4 py-2 rounded-2xl
              ${isCurrentUser 
                ? 'bg-primary text-primary-foreground rounded-br-md' 
                : 'bg-surface text-text-primary rounded-bl-md'
              }
            `}>
              {message?.type === 'text' && (
                <p className="text-sm whitespace-pre-wrap">{message?.content}</p>
              )}
              
              {message?.type === 'file' && (
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-muted rounded flex items-center justify-center">
                    <Icon name="File" size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{message?.fileName}</p>
                    <p className="text-xs opacity-75">{message?.fileSize}</p>
                  </div>
                </div>
              )}
              
              {message?.type === 'image' && (
                <div>
                  <Image
                    src={message?.imageUrl}
                    alt="Shared image"
                    className="max-w-full h-auto rounded-lg mb-2"
                  />
                  {message?.caption && (
                    <p className="text-sm">{message?.caption}</p>
                  )}
                </div>
              )}
            </div>
            
            <div className={`flex items-center space-x-1 mt-1 ${isCurrentUser ? 'justify-end' : 'justify-start'}`}>
              <span className="text-xs text-text-secondary">
                {formatMessageTime(message?.timestamp)}
              </span>
              {isCurrentUser && (
                <Icon 
                  name={message?.status === 'read' ? 'CheckCheck' : 'Check'} 
                  size={12} 
                  className={message?.status === 'read' ? 'text-primary' : 'text-text-secondary'} 
                />
              )}
            </div>
          </div>
        </div>
      </React.Fragment>
    );
  };

  if (!conversation) {
    return (
      <div className="flex-1 flex items-center justify-center bg-background">
        <div className="text-center">
          <Icon name="MessageSquare" size={64} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-text-primary mb-2">Select a conversation</h3>
          <p className="text-text-secondary">Choose a conversation from the sidebar to start messaging</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-background">
      {/* Chat Header */}
      <div className="flex items-center justify-between p-4 border-b border-border bg-card">
        <div className="flex items-center space-x-3">
          <Image
            src={conversation?.avatar}
            alt={conversation?.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h3 className="font-medium text-text-primary">{conversation?.name}</h3>
            <p className="text-sm text-text-secondary">
              {conversation?.isOnline ? (
                <span className="flex items-center">
                  <span className="w-2 h-2 bg-success rounded-full mr-2"></span>
                  Online
                </span>
              ) : (
                `Last seen ${formatMessageTime(conversation?.lastSeen)}`
              )}
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="icon">
            <Icon name="Phone" size={20} />
          </Button>
          <Button variant="ghost" size="icon">
            <Icon name="Video" size={20} />
          </Button>
          <Button variant="ghost" size="icon">
            <Icon name="MoreVertical" size={20} />
          </Button>
        </div>
      </div>
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages?.map((message, index) => renderMessage(message, index))}
        
        {isTyping && (
          <div className="flex items-end space-x-2">
            <Image
              src={conversation?.avatar}
              alt={conversation?.name}
              className="w-8 h-8 rounded-full object-cover flex-shrink-0"
            />
            <div className="bg-surface px-4 py-2 rounded-2xl rounded-bl-md">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-text-secondary rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-text-secondary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-text-secondary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>
      {/* Message Input */}
      <div className="p-4 border-t border-border bg-card">
        <div className="flex items-end space-x-2">
          <div className="flex-1 relative">
            <textarea
              value={messageText}
              onChange={(e) => setMessageText(e?.target?.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type a message..."
              className="w-full px-4 py-3 pr-12 bg-surface border border-border rounded-2xl focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none max-h-32 transition-micro"
              rows="1"
              style={{ minHeight: '44px' }}
            />
            
            <div className="absolute right-2 bottom-2 flex items-center space-x-1">
              <button
                onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                className="w-8 h-8 flex items-center justify-center text-text-secondary hover:text-text-primary transition-micro"
              >
                <Icon name="Smile" size={16} />
              </button>
              
              <input
                ref={fileInputRef}
                type="file"
                onChange={handleFileSelect}
                className="hidden"
                accept="image/*,.pdf,.doc,.docx"
              />
              <button
                onClick={() => fileInputRef?.current?.click()}
                className="w-8 h-8 flex items-center justify-center text-text-secondary hover:text-text-primary transition-micro"
              >
                <Icon name="Paperclip" size={16} />
              </button>
            </div>
          </div>
          
          <Button
            onClick={handleSendMessage}
            disabled={!messageText?.trim()}
            size="icon"
            className="w-11 h-11 rounded-full"
          >
            <Icon name="Send" size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;