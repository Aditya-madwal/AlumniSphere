import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const BulkActions = ({ selectedCount, onBulkAction, onClearSelection }) => {
  const [selectedAction, setSelectedAction] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const bulkActionOptions = [
    { value: '', label: 'Choose an action...' },
    { value: 'send-message', label: 'Send Message' },
    { value: 'send-invitation', label: 'Send Event Invitation' },
    { value: 'export-data', label: 'Export Selected Data' },
    { value: 'update-engagement', label: 'Update Engagement Status' },
    { value: 'add-to-group', label: 'Add to Group' },
    { value: 'send-newsletter', label: 'Send Newsletter' }
  ];

  const handleExecuteAction = async () => {
    if (!selectedAction) return;
    
    setIsProcessing(true);
    try {
      await onBulkAction(selectedAction);
      setSelectedAction('');
    } catch (error) {
      console.error('Bulk action failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  if (selectedCount === 0) return null;

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-30">
      <div className="bg-card border border-border rounded-lg shadow-elevation-2 p-4 min-w-96">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <Icon name="Check" size={16} color="white" />
            </div>
            <span className="font-medium text-text-primary">
              {selectedCount} alumni selected
            </span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClearSelection}
            className="h-8 w-8"
          >
            <Icon name="X" size={16} />
          </Button>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex-1">
            <Select
              placeholder="Choose bulk action"
              options={bulkActionOptions}
              value={selectedAction}
              onChange={setSelectedAction}
            />
          </div>
          <Button
            onClick={handleExecuteAction}
            disabled={!selectedAction || isProcessing}
            loading={isProcessing}
            iconName="Play"
            iconPosition="left"
          >
            Execute
          </Button>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex items-center space-x-2 mt-3 pt-3 border-t border-border">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onBulkAction('send-message')}
            iconName="MessageSquare"
            iconPosition="left"
          >
            Message
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onBulkAction('export-data')}
            iconName="Download"
            iconPosition="left"
          >
            Export
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onBulkAction('send-invitation')}
            iconName="Calendar"
            iconPosition="left"
          >
            Invite
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BulkActions;