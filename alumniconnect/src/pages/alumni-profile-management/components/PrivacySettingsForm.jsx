import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';

const PrivacySettingsForm = ({ initialData, onSave }) => {
  const [privacySettings, setPrivacySettings] = useState(initialData || {
    profileVisibility: 'alumni-only',
    showEmail: true,
    showPhone: false,
    showAddress: false,
    showSocialMedia: true,
    showCareerHistory: true,
    showEducation: true,
    allowMessages: true,
    allowEventInvites: true,
    allowJobNotifications: true,
    allowNewsletters: true,
    allowDirectoryListing: true,
    allowPhotoDownload: false,
    showOnlineStatus: true,
    allowSearchEngineIndexing: false
  });

  const [isSaving, setIsSaving] = useState(false);

  const visibilityOptions = [
    {
      value: 'public',
      label: 'Public',
      description: 'Visible to everyone, including non-alumni',
      icon: 'Globe'
    },
    {
      value: 'alumni-only',
      label: 'Alumni Only',
      description: 'Visible only to verified alumni from your institution',
      icon: 'Users'
    },
    {
      value: 'connections-only',
      label: 'Connections Only',
      description: 'Visible only to alumni you\'ve connected with',
      icon: 'UserCheck'
    },
    {
      value: 'private',
      label: 'Private',
      description: 'Not visible to anyone except administrators',
      icon: 'Lock'
    }
  ];

  const privacyCategories = [
    {
      title: 'Contact Information',
      description: 'Control who can see your contact details',
      settings: [
        {
          key: 'showEmail',
          label: 'Email Address',
          description: 'Allow other alumni to see your email address'
        },
        {
          key: 'showPhone',
          label: 'Phone Number',
          description: 'Display your phone number on your profile'
        },
        {
          key: 'showAddress',
          label: 'Address',
          description: 'Show your current location/address'
        },
        {
          key: 'showSocialMedia',
          label: 'Social Media Links',
          description: 'Display links to your social media profiles'
        }
      ]
    },
    {
      title: 'Professional Information',
      description: 'Manage visibility of your career and education details',
      settings: [
        {
          key: 'showCareerHistory',
          label: 'Career History',
          description: 'Show your work experience and current position'
        },
        {
          key: 'showEducation',
          label: 'Education Details',
          description: 'Display your educational background and achievements'
        }
      ]
    },
    {
      title: 'Communication Preferences',
      description: 'Choose how other alumni can contact you',
      settings: [
        {
          key: 'allowMessages',
          label: 'Direct Messages',
          description: 'Allow other alumni to send you private messages'
        },
        {
          key: 'allowEventInvites',
          label: 'Event Invitations',
          description: 'Receive invitations to alumni events and gatherings'
        },
        {
          key: 'allowJobNotifications',
          label: 'Job Opportunities',
          description: 'Get notified about relevant job openings'
        },
        {
          key: 'allowNewsletters',
          label: 'Newsletters',
          description: 'Receive alumni newsletters and updates'
        }
      ]
    },
    {
      title: 'Directory & Search',
      description: 'Control how you appear in searches and directories',
      settings: [
        {
          key: 'allowDirectoryListing',
          label: 'Alumni Directory',
          description: 'Include your profile in the searchable alumni directory'
        },
        {
          key: 'allowSearchEngineIndexing',
          label: 'Search Engine Indexing',
          description: 'Allow search engines to index your public profile'
        },
        {
          key: 'showOnlineStatus',
          label: 'Online Status',
          description: 'Show when you\'re online or recently active'
        },
        {
          key: 'allowPhotoDownload',
          label: 'Photo Download',
          description: 'Allow others to download your profile photo'
        }
      ]
    }
  ];

  const handleVisibilityChange = (value) => {
    setPrivacySettings(prev => ({
      ...prev,
      profileVisibility: value
    }));
  };

  const handleSettingChange = (key, value) => {
    setPrivacySettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
      onSave(privacySettings);
    } catch (error) {
      console.error('Error saving privacy settings:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const getVisibilityIcon = (visibility) => {
    const option = visibilityOptions?.find(opt => opt?.value === visibility);
    return option ? option?.icon : 'Users';
  };

  return (
    <div className="space-y-6">
      {/* Profile Visibility */}
      <div className="bg-card rounded-lg p-6 border border-border">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="Eye" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-text-primary">Profile Visibility</h3>
        </div>
        
        <p className="text-text-secondary mb-6">
          Choose who can see your profile information
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibilityOptions?.map((option) => (
            <div
              key={option?.value}
              className={`
                p-4 rounded-lg border-2 cursor-pointer transition-micro
                ${privacySettings?.profileVisibility === option?.value
                  ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                }
              `}
              onClick={() => handleVisibilityChange(option?.value)}
            >
              <div className="flex items-start space-x-3">
                <div className={`
                  w-8 h-8 rounded-full flex items-center justify-center
                  ${privacySettings?.profileVisibility === option?.value
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground'
                  }
                `}>
                  <Icon name={option?.icon} size={16} />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-text-primary">{option?.label}</h4>
                  <p className="text-sm text-text-secondary mt-1">{option?.description}</p>
                </div>
                <div className={`
                  w-4 h-4 rounded-full border-2 flex items-center justify-center
                  ${privacySettings?.profileVisibility === option?.value
                    ? 'border-primary bg-primary' :'border-border'
                  }
                `}>
                  {privacySettings?.profileVisibility === option?.value && (
                    <div className="w-2 h-2 bg-primary-foreground rounded-full"></div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Privacy Categories */}
      {privacyCategories?.map((category, index) => (
        <div key={index} className="bg-card rounded-lg p-6 border border-border">
          <h3 className="text-lg font-semibold text-text-primary mb-2">{category?.title}</h3>
          <p className="text-text-secondary mb-6">{category?.description}</p>
          
          <div className="space-y-4">
            {category?.settings?.map((setting) => (
              <div key={setting?.key} className="flex items-start space-x-3">
                <Checkbox
                  checked={privacySettings?.[setting?.key]}
                  onChange={(e) => handleSettingChange(setting?.key, e?.target?.checked)}
                  className="mt-1"
                />
                <div className="flex-1">
                  <label className="font-medium text-text-primary cursor-pointer">
                    {setting?.label}
                  </label>
                  <p className="text-sm text-text-secondary mt-1">{setting?.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
      {/* Privacy Summary */}
      <div className="bg-accent/10 rounded-lg p-6 border border-accent/20">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={20} className="text-accent mt-0.5" />
          <div>
            <h4 className="font-medium text-text-primary mb-2">Privacy Summary</h4>
            <div className="text-sm text-text-secondary space-y-1">
              <p>• Your profile is currently visible to: <strong>
                {visibilityOptions?.find(opt => opt?.value === privacySettings?.profileVisibility)?.label}
              </strong></p>
              <p>• Contact information sharing: <strong>
                {[privacySettings?.showEmail, privacySettings?.showPhone, privacySettings?.showAddress]?.filter(Boolean)?.length} of 3 enabled
              </strong></p>
              <p>• Communication channels: <strong>
                {[privacySettings?.allowMessages, privacySettings?.allowEventInvites, 
                  privacySettings?.allowJobNotifications]?.filter(Boolean)?.length} of 3 enabled
              </strong></p>
            </div>
          </div>
        </div>
      </div>
      {/* Data Rights */}
      <div className="bg-card rounded-lg p-6 border border-border">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Data Rights & Control</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button
            variant="outline"
            iconName="Download"
            iconPosition="left"
            onClick={() => console.log('Download data')}
          >
            Download My Data
          </Button>
          
          <Button
            variant="outline"
            iconName="Trash2"
            iconPosition="left"
            onClick={() => console.log('Delete account')}
          >
            Delete Account
          </Button>
        </div>
        
        <p className="text-xs text-text-secondary mt-4">
          You have the right to download all your data or permanently delete your account. 
          These actions cannot be undone. Contact support if you need assistance.
        </p>
      </div>
      {/* Save Button */}
      <div className="flex justify-end">
        <Button
          onClick={handleSave}
          loading={isSaving}
          iconName="Save"
          iconPosition="left"
        >
          Save Privacy Settings
        </Button>
      </div>
    </div>
  );
};

export default PrivacySettingsForm;