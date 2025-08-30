import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ConversationDetails = ({ 
  conversation, 
  sharedFiles, 
  participants,
  onToggleNotifications,
  onBlockUser,
  onDeleteConversation,
  userRole = 'administrator' 
}) => {
  const [activeTab, setActiveTab] = useState('details');

  if (!conversation) {
    return (
      <div className="w-80 bg-card border-l border-border flex items-center justify-center">
        <div className="text-center p-8">
          <Icon name="Info" size={48} className="text-muted-foreground mx-auto mb-4" />
          <p className="text-text-secondary">Select a conversation to view details</p>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'details', label: 'Details', icon: 'Info' },
    { id: 'files', label: 'Files', icon: 'File' },
    { id: 'participants', label: 'People', icon: 'Users' }
  ];

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i))?.toFixed(2)) + ' ' + sizes?.[i];
  };

  const getFileIcon = (type) => {
    switch (type) {
      case 'image':
        return 'Image';
      case 'pdf':
        return 'FileText';
      case 'doc':
        return 'FileText';
      default:
        return 'File';
    }
  };

  return (
    <div className="w-80 bg-card border-l border-border flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="text-center">
          <Image
            src={conversation?.avatar}
            alt={conversation?.name}
            className="w-16 h-16 rounded-full object-cover mx-auto mb-3"
          />
          <h3 className="font-semibold text-text-primary">{conversation?.name}</h3>
          <p className="text-sm text-text-secondary">{conversation?.role || 'Alumni'}</p>
          <div className="flex items-center justify-center space-x-1 mt-2">
            <div className={`w-2 h-2 rounded-full ${conversation?.isOnline ? 'bg-success' : 'bg-muted'}`}></div>
            <span className="text-xs text-text-secondary">
              {conversation?.isOnline ? 'Online' : 'Offline'}
            </span>
          </div>
        </div>
      </div>
      {/* Tabs */}
      <div className="flex border-b border-border">
        {tabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => setActiveTab(tab?.id)}
            className={`
              flex-1 flex items-center justify-center space-x-1 py-3 text-sm font-medium transition-micro
              ${activeTab === tab?.id
                ? 'text-primary border-b-2 border-primary bg-primary/5' :'text-text-secondary hover:text-text-primary hover:bg-muted'
              }
            `}
          >
            <Icon name={tab?.icon} size={16} />
            <span className="hidden sm:inline">{tab?.label}</span>
          </button>
        ))}
      </div>
      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'details' && (
          <div className="p-4 space-y-4">
            {/* Contact Information */}
            <div>
              <h4 className="font-medium text-text-primary mb-3">Contact Information</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Icon name="Mail" size={16} className="text-text-secondary" />
                  <span className="text-sm text-text-primary">{conversation?.email}</span>
                </div>
                {conversation?.phone && (
                  <div className="flex items-center space-x-3">
                    <Icon name="Phone" size={16} className="text-text-secondary" />
                    <span className="text-sm text-text-primary">{conversation?.phone}</span>
                  </div>
                )}
                {conversation?.location && (
                  <div className="flex items-center space-x-3">
                    <Icon name="MapPin" size={16} className="text-text-secondary" />
                    <span className="text-sm text-text-primary">{conversation?.location}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Conversation Settings */}
            <div>
              <h4 className="font-medium text-text-primary mb-3">Settings</h4>
              <div className="space-y-2">
                <button
                  onClick={() => onToggleNotifications(!conversation?.notificationsEnabled)}
                  className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-micro"
                >
                  <div className="flex items-center space-x-3">
                    <Icon name="Bell" size={16} className="text-text-secondary" />
                    <span className="text-sm text-text-primary">Notifications</span>
                  </div>
                  <div className={`
                    w-10 h-6 rounded-full transition-micro relative
                    ${conversation?.notificationsEnabled ? 'bg-primary' : 'bg-muted'}
                  `}>
                    <div className={`
                      w-4 h-4 bg-white rounded-full absolute top-1 transition-micro
                      ${conversation?.notificationsEnabled ? 'left-5' : 'left-1'}
                    `}></div>
                  </div>
                </button>

                <button className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-muted transition-micro text-left">
                  <Icon name="Pin" size={16} className="text-text-secondary" />
                  <span className="text-sm text-text-primary">Pin Conversation</span>
                </button>

                <button className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-muted transition-micro text-left">
                  <Icon name="Archive" size={16} className="text-text-secondary" />
                  <span className="text-sm text-text-primary">Archive</span>
                </button>
              </div>
            </div>

            {/* Actions */}
            <div>
              <h4 className="font-medium text-text-primary mb-3">Actions</h4>
              <div className="space-y-2">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-warning hover:bg-warning/10"
                  onClick={() => onBlockUser(conversation?.id)}
                >
                  <Icon name="UserX" size={16} className="mr-3" />
                  Block User
                </Button>

                <Button
                  variant="ghost"
                  className="w-full justify-start text-error hover:bg-error/10"
                  onClick={() => onDeleteConversation(conversation?.id)}
                >
                  <Icon name="Trash2" size={16} className="mr-3" />
                  Delete Conversation
                </Button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'files' && (
          <div className="p-4">
            <h4 className="font-medium text-text-primary mb-4">Shared Files</h4>
            {sharedFiles?.length === 0 ? (
              <div className="text-center py-8">
                <Icon name="File" size={48} className="text-muted-foreground mx-auto mb-4" />
                <p className="text-text-secondary">No shared files</p>
              </div>
            ) : (
              <div className="space-y-3">
                {sharedFiles?.map((file) => (
                  <div key={file?.id} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-muted transition-micro">
                    <div className="w-10 h-10 bg-surface rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon name={getFileIcon(file?.type)} size={20} className="text-text-secondary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-text-primary text-sm truncate">{file?.name}</p>
                      <p className="text-xs text-text-secondary">
                        {formatFileSize(file?.size)} • {new Date(file.uploadedAt)?.toLocaleDateString()}
                      </p>
                    </div>
                    <Button variant="ghost" size="icon" className="flex-shrink-0">
                      <Icon name="Download" size={16} />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'participants' && (
          <div className="p-4">
            <h4 className="font-medium text-text-primary mb-4">Participants</h4>
            <div className="space-y-3">
              {participants?.map((participant) => (
                <div key={participant?.id} className="flex items-center space-x-3">
                  <Image
                    src={participant?.avatar}
                    alt={participant?.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-text-primary text-sm">{participant?.name}</p>
                    <p className="text-xs text-text-secondary">{participant?.role}</p>
                  </div>
                  {participant?.isAdmin && (
                    <span className="bg-primary/10 text-primary text-xs px-2 py-1 rounded-full">
                      Admin
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ConversationDetails;