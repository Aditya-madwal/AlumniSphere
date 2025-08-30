import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const NewMessageModal = ({ 
  isOpen, 
  onClose, 
  onSendMessage, 
  contacts,
  userRole = 'administrator' 
}) => {
  const [selectedContacts, setSelectedContacts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('individual'); // individual or group

  const filteredContacts = contacts?.filter(contact =>
    contact?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
    contact?.email?.toLowerCase()?.includes(searchQuery?.toLowerCase())
  );

  const handleContactSelect = (contact) => {
    if (messageType === 'individual') {
      setSelectedContacts([contact]);
    } else {
      setSelectedContacts(prev => {
        const isSelected = prev?.find(c => c?.id === contact?.id);
        if (isSelected) {
          return prev?.filter(c => c?.id !== contact?.id);
        } else {
          return [...prev, contact];
        }
      });
    }
  };

  const handleRemoveContact = (contactId) => {
    setSelectedContacts(prev => prev?.filter(c => c?.id !== contactId));
  };

  const handleSendMessage = () => {
    if (selectedContacts?.length > 0 && message?.trim()) {
      onSendMessage({
        recipients: selectedContacts,
        subject: subject?.trim(),
        message: message?.trim(),
        type: messageType
      });
      
      // Reset form
      setSelectedContacts([]);
      setSearchQuery('');
      setSubject('');
      setMessage('');
      setMessageType('individual');
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-popover rounded-lg shadow-elevation-2 w-full max-w-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-lg font-semibold text-text-primary">New Message</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden flex flex-col">
          {/* Message Type Toggle */}
          <div className="p-6 border-b border-border">
            <div className="flex items-center space-x-4">
              <label className="text-sm font-medium text-text-primary">Message Type:</label>
              <div className="flex bg-muted rounded-lg p-1">
                <button
                  onClick={() => setMessageType('individual')}
                  className={`
                    px-3 py-1 text-sm rounded-md transition-micro
                    ${messageType === 'individual' ?'bg-background text-text-primary shadow-sm' :'text-text-secondary hover:text-text-primary'
                    }
                  `}
                >
                  Individual
                </button>
                <button
                  onClick={() => setMessageType('group')}
                  className={`
                    px-3 py-1 text-sm rounded-md transition-micro
                    ${messageType === 'group' ?'bg-background text-text-primary shadow-sm' :'text-text-secondary hover:text-text-primary'
                    }
                  `}
                >
                  Group
                </button>
              </div>
            </div>
          </div>

          <div className="flex-1 flex overflow-hidden">
            {/* Contact Selection */}
            <div className="w-1/2 border-r border-border flex flex-col">
              <div className="p-4 border-b border-border">
                <Input
                  type="text"
                  placeholder="Search contacts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e?.target?.value)}
                  className="w-full"
                />
              </div>

              <div className="flex-1 overflow-y-auto">
                {filteredContacts?.length === 0 ? (
                  <div className="p-8 text-center">
                    <Icon name="Users" size={48} className="text-muted-foreground mx-auto mb-4" />
                    <p className="text-text-secondary">No contacts found</p>
                  </div>
                ) : (
                  <div className="p-2">
                    {filteredContacts?.map((contact) => {
                      const isSelected = selectedContacts?.find(c => c?.id === contact?.id);
                      return (
                        <button
                          key={contact?.id}
                          onClick={() => handleContactSelect(contact)}
                          className={`
                            w-full flex items-center space-x-3 p-3 rounded-lg transition-micro text-left
                            ${isSelected 
                              ? 'bg-primary/10 border border-primary' :'hover:bg-muted'
                            }
                          `}
                        >
                          <Image
                            src={contact?.avatar}
                            alt={contact?.name}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-text-primary text-sm">{contact?.name}</p>
                            <p className="text-xs text-text-secondary truncate">{contact?.email}</p>
                          </div>
                          {isSelected && (
                            <Icon name="Check" size={16} className="text-primary" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Message Composition */}
            <div className="w-1/2 flex flex-col">
              {/* Selected Contacts */}
              {selectedContacts?.length > 0 && (
                <div className="p-4 border-b border-border">
                  <label className="text-sm font-medium text-text-primary mb-2 block">
                    To: ({selectedContacts?.length})
                  </label>
                  <div className="flex flex-wrap gap-2 max-h-24 overflow-y-auto">
                    {selectedContacts?.map((contact) => (
                      <div
                        key={contact?.id}
                        className="flex items-center space-x-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm"
                      >
                        <span>{contact?.name}</span>
                        <button
                          onClick={() => handleRemoveContact(contact?.id)}
                          className="hover:text-primary/80 transition-micro"
                        >
                          <Icon name="X" size={12} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Subject */}
              <div className="p-4 border-b border-border">
                <Input
                  type="text"
                  label="Subject (Optional)"
                  placeholder="Enter message subject..."
                  value={subject}
                  onChange={(e) => setSubject(e?.target?.value)}
                />
              </div>

              {/* Message */}
              <div className="flex-1 p-4 flex flex-col">
                <label className="text-sm font-medium text-text-primary mb-2">Message</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e?.target?.value)}
                  placeholder="Type your message here..."
                  className="flex-1 w-full p-3 bg-surface border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none transition-micro"
                  rows="6"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-border">
          <div className="text-sm text-text-secondary">
            {selectedContacts?.length > 0 && (
              <span>{selectedContacts?.length} recipient{selectedContacts?.length > 1 ? 's' : ''} selected</span>
            )}
          </div>
          
          <div className="flex items-center space-x-3">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              onClick={handleSendMessage}
              disabled={selectedContacts?.length === 0 || !message?.trim()}
            >
              <Icon name="Send" size={16} className="mr-2" />
              Send Message
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewMessageModal;