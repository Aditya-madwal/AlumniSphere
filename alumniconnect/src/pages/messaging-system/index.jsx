import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import ConversationList from './components/ConversationList';
import ChatInterface from './components/ChatInterface';
import ConversationDetails from './components/ConversationDetails';
import NewMessageModal from './components/NewMessageModal';
import Icon from '../../components/AppIcon';
import Image from '../../components/AppImage';



const MessagingSystem = () => {
  const [userRole, setUserRole] = useState('administrator');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [activeConversation, setActiveConversation] = useState(null);
  const [showNewMessageModal, setShowNewMessageModal] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileView, setMobileView] = useState('conversations'); // conversations, chat, details

  // Mock data for conversations
  const [conversations, setConversations] = useState([
    {
      id: 1,
      name: "Sarah Johnson",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      lastMessage: "Thanks for organizing the alumni meetup! It was great connecting with everyone.",
      lastSender: "Sarah Johnson",
      timestamp: new Date(Date.now() - 300000),
      unreadCount: 2,
      isOnline: true,
      isTyping: false,
      isPinned: true,
      email: "sarah.johnson@email.com",
      phone: "+1 (555) 123-4567",
      location: "San Francisco, CA",
      role: "Class of 2018",
      notificationsEnabled: true,
      lastSeen: new Date(Date.now() - 60000)
    },
    {
      id: 2,
      name: "Michael Chen",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      lastMessage: "You: The event details have been updated. Please check your email for the latest information.",
      lastSender: "You",
      timestamp: new Date(Date.now() - 1800000),
      unreadCount: 0,
      isOnline: false,
      isTyping: false,
      isPinned: false,
      email: "michael.chen@email.com",
      phone: "+1 (555) 234-5678",
      location: "New York, NY",
      role: "Class of 2019",
      notificationsEnabled: true,
      lastSeen: new Date(Date.now() - 3600000)
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      lastMessage: "Looking forward to the networking session next week!",
      lastSender: "Emily Rodriguez",
      timestamp: new Date(Date.now() - 7200000),
      unreadCount: 1,
      isOnline: true,
      isTyping: true,
      isPinned: false,
      email: "emily.rodriguez@email.com",
      location: "Los Angeles, CA",
      role: "Class of 2020",
      notificationsEnabled: false,
      lastSeen: new Date()
    },
    {
      id: 4,
      name: "David Thompson",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      lastMessage: "Can you share the presentation slides from yesterday\'s session?",
      lastSender: "David Thompson",
      timestamp: new Date(Date.now() - 86400000),
      unreadCount: 0,
      isOnline: false,
      isTyping: false,
      isPinned: false,
      email: "david.thompson@email.com",
      phone: "+1 (555) 345-6789",
      location: "Chicago, IL",
      role: "Class of 2017",
      notificationsEnabled: true,
      lastSeen: new Date(Date.now() - 86400000)
    }
  ]);

  // Mock messages for active conversation
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "Sarah Johnson",
      content: "Hi! Thanks for organizing the alumni meetup. It was really great to see everyone again.",
      timestamp: new Date(Date.now() - 3600000),
      type: "text",
      status: "read"
    },
    {
      id: 2,
      sender: "You",
      content: "I\'m so glad you enjoyed it! The turnout was amazing. We\'re already planning the next one for spring.",
      timestamp: new Date(Date.now() - 3300000),
      type: "text",
      status: "read"
    },
    {
      id: 3,
      sender: "Sarah Johnson",
      content: "That sounds wonderful! I'd love to help with the planning if you need any assistance.",
      timestamp: new Date(Date.now() - 3000000),
      type: "text",
      status: "read"
    },
    {
      id: 4,
      sender: "You",
      content: "Actually, that would be perfect! We could use someone with your event management experience. Are you free for a quick call this week?",
      timestamp: new Date(Date.now() - 2700000),
      type: "text",
      status: "read"
    },
    {
      id: 5,
      sender: "Sarah Johnson",
      content: "Absolutely! I\'m free Wednesday afternoon or Friday morning. What works better for you?",
      timestamp: new Date(Date.now() - 300000),
      type: "text",
      status: "delivered"
    }
  ]);

  // Mock shared files
  const sharedFiles = [
    {
      id: 1,
      name: "Alumni_Meetup_Photos.zip",
      type: "archive",
      size: 15728640,
      uploadedAt: new Date(Date.now() - 86400000)
    },
    {
      id: 2,
      name: "Event_Presentation.pdf",
      type: "pdf",
      size: 2097152,
      uploadedAt: new Date(Date.now() - 172800000)
    },
    {
      id: 3,
      name: "Contact_List.xlsx",
      type: "spreadsheet",
      size: 524288,
      uploadedAt: new Date(Date.now() - 259200000)
    }
  ];

  // Mock participants
  const participants = [
    {
      id: 1,
      name: "Sarah Johnson",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      role: "Alumni",
      isAdmin: false
    },
    {
      id: 2,
      name: "Admin User",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      role: "Administrator",
      isAdmin: true
    }
  ];

  // Mock contacts for new message
  const contacts = [
    {
      id: 1,
      name: "Sarah Johnson",
      email: "sarah.johnson@email.com",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      role: "Class of 2018"
    },
    {
      id: 2,
      name: "Michael Chen",
      email: "michael.chen@email.com",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      role: "Class of 2019"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      email: "emily.rodriguez@email.com",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      role: "Class of 2020"
    },
    {
      id: 4,
      name: "David Thompson",
      email: "david.thompson@email.com",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      role: "Class of 2017"
    },
    {
      id: 5,
      name: "Lisa Wang",
      email: "lisa.wang@email.com",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
      role: "Class of 2021"
    }
  ];

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (!mobile) {
        setMobileView('conversations');
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleToggleSidebar = () => {
    if (isMobile) {
      setIsMobileSidebarOpen(!isMobileSidebarOpen);
    } else {
      setIsSidebarCollapsed(!isSidebarCollapsed);
    }
  };

  const handleConversationSelect = (conversation) => {
    setActiveConversation(conversation);
    if (isMobile) {
      setMobileView('chat');
    }
    
    // Mark conversation as read
    setConversations(prev =>
      prev?.map(conv =>
        conv?.id === conversation?.id ? { ...conv, unreadCount: 0 } : conv
      )
    );
  };

  const handleSendMessage = (messageText) => {
    const newMessage = {
      id: messages?.length + 1,
      sender: "You",
      content: messageText,
      timestamp: new Date(),
      type: "text",
      status: "sent"
    };

    setMessages(prev => [...prev, newMessage]);

    // Update conversation last message
    setConversations(prev =>
      prev?.map(conv =>
        conv?.id === activeConversation?.id
          ? {
              ...conv,
              lastMessage: messageText,
              lastSender: "You",
              timestamp: new Date()
            }
          : conv
      )
    );
  };

  const handleFileUpload = (file) => {
    const newMessage = {
      id: messages?.length + 1,
      sender: "You",
      content: "",
      timestamp: new Date(),
      type: "file",
      fileName: file?.name,
      fileSize: `${(file?.size / 1024 / 1024)?.toFixed(2)} MB`,
      status: "sent"
    };

    setMessages(prev => [...prev, newMessage]);
  };

  const handleNewMessage = () => {
    setShowNewMessageModal(true);
  };

  const handleSendNewMessage = (messageData) => {
    console.log('Sending new message:', messageData);
    // In a real app, this would create a new conversation or add to existing one
  };

  const handleToggleNotifications = (enabled) => {
    if (activeConversation) {
      setConversations(prev =>
        prev?.map(conv =>
          conv?.id === activeConversation?.id
            ? { ...conv, notificationsEnabled: enabled }
            : conv
        )
      );
      setActiveConversation(prev => ({ ...prev, notificationsEnabled: enabled }));
    }
  };

  const handleBlockUser = (userId) => {
    console.log('Blocking user:', userId);
    // Implement block user functionality
  };

  const handleDeleteConversation = (conversationId) => {
    setConversations(prev => prev?.filter(conv => conv?.id !== conversationId));
    if (activeConversation?.id === conversationId) {
      setActiveConversation(null);
      if (isMobile) {
        setMobileView('conversations');
      }
    }
  };

  const handleBackToConversations = () => {
    setMobileView('conversations');
    setActiveConversation(null);
  };

  const handleShowDetails = () => {
    setMobileView('details');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header
        userRole={userRole}
        isCollapsed={isSidebarCollapsed}
        onToggleSidebar={handleToggleSidebar}
      />

      <div className="flex h-screen pt-16">
        <Sidebar
          userRole={userRole}
          isCollapsed={isSidebarCollapsed}
          isOpen={isMobileSidebarOpen}
          onClose={() => setIsMobileSidebarOpen(false)}
        />

        <main className={`
          flex-1 flex h-full overflow-hidden
          ${isSidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64'}
        `}>
          {/* Desktop Layout */}
          {!isMobile && (
            <>
              <ConversationList
                conversations={conversations}
                activeConversation={activeConversation}
                onConversationSelect={handleConversationSelect}
                onNewMessage={handleNewMessage}
                userRole={userRole}
              />

              <ChatInterface
                conversation={activeConversation}
                messages={activeConversation ? messages : []}
                onSendMessage={handleSendMessage}
                onFileUpload={handleFileUpload}
                userRole={userRole}
              />

              <ConversationDetails
                conversation={activeConversation}
                sharedFiles={sharedFiles}
                participants={participants}
                onToggleNotifications={handleToggleNotifications}
                onBlockUser={handleBlockUser}
                onDeleteConversation={handleDeleteConversation}
                userRole={userRole}
              />
            </>
          )}

          {/* Mobile Layout */}
          {isMobile && (
            <>
              {mobileView === 'conversations' && (
                <ConversationList
                  conversations={conversations}
                  activeConversation={activeConversation}
                  onConversationSelect={handleConversationSelect}
                  onNewMessage={handleNewMessage}
                  userRole={userRole}
                />
              )}

              {mobileView === 'chat' && (
                <div className="flex-1 flex flex-col">
                  <div className="flex items-center p-4 border-b border-border bg-card">
                    <button
                      onClick={handleBackToConversations}
                      className="mr-3 p-2 hover:bg-muted rounded-lg transition-micro"
                    >
                      <Icon name="ArrowLeft" size={20} />
                    </button>
                    <div className="flex items-center space-x-3 flex-1">
                      <Image
                        src={activeConversation?.avatar}
                        alt={activeConversation?.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <h3 className="font-medium text-text-primary">{activeConversation?.name}</h3>
                        <p className="text-sm text-text-secondary">
                          {activeConversation?.isOnline ? 'Online' : 'Offline'}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={handleShowDetails}
                      className="p-2 hover:bg-muted rounded-lg transition-micro"
                    >
                      <Icon name="Info" size={20} />
                    </button>
                  </div>

                  <ChatInterface
                    conversation={activeConversation}
                    messages={activeConversation ? messages : []}
                    onSendMessage={handleSendMessage}
                    onFileUpload={handleFileUpload}
                    userRole={userRole}
                  />
                </div>
              )}

              {mobileView === 'details' && (
                <div className="flex-1 flex flex-col">
                  <div className="flex items-center p-4 border-b border-border bg-card">
                    <button
                      onClick={() => setMobileView('chat')}
                      className="mr-3 p-2 hover:bg-muted rounded-lg transition-micro"
                    >
                      <Icon name="ArrowLeft" size={20} />
                    </button>
                    <h3 className="font-medium text-text-primary">Conversation Details</h3>
                  </div>

                  <ConversationDetails
                    conversation={activeConversation}
                    sharedFiles={sharedFiles}
                    participants={participants}
                    onToggleNotifications={handleToggleNotifications}
                    onBlockUser={handleBlockUser}
                    onDeleteConversation={handleDeleteConversation}
                    userRole={userRole}
                  />
                </div>
              )}
            </>
          )}
        </main>
      </div>

      <NewMessageModal
        isOpen={showNewMessageModal}
        onClose={() => setShowNewMessageModal(false)}
        onSendMessage={handleSendNewMessage}
        contacts={contacts}
        userRole={userRole}
      />
    </div>
  );
};

export default MessagingSystem;