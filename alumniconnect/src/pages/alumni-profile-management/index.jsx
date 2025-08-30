import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import PhotoUpload from './components/PhotoUpload';
import PersonalInfoForm from './components/PersonalInfoForm';
import CareerHistoryForm from './components/CareerHistoryForm';
import EducationDetailsForm from './components/EducationDetailsForm';
import PrivacySettingsForm from './components/PrivacySettingsForm';
import ProfilePreview from './components/ProfilePreview';

const AlumniProfileManagement = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('personal');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [showSaveNotification, setShowSaveNotification] = useState(false);
  const [profileData, setProfileData] = useState({
    photo: null,
    personalInfo: null,
    careerHistory: [],
    education: [],
    privacySettings: null
  });

  const tabs = [
    {
      id: 'personal',
      label: 'Personal Information',
      icon: 'User',
      description: 'Basic details and contact information'
    },
    {
      id: 'career',
      label: 'Career History',
      icon: 'Briefcase',
      description: 'Work experience and professional background'
    },
    {
      id: 'education',
      label: 'Education Details',
      icon: 'GraduationCap',
      description: 'Academic qualifications and achievements'
    },
    {
      id: 'privacy',
      label: 'Privacy Settings',
      icon: 'Shield',
      description: 'Control who can see your information'
    }
  ];

  useEffect(() => {
    // Auto-save functionality
    const autoSaveTimer = setTimeout(() => {
      if (hasUnsavedChanges) {
        handleAutoSave();
      }
    }, 30000); // Auto-save after 30 seconds of inactivity

    return () => clearTimeout(autoSaveTimer);
  }, [hasUnsavedChanges]);

  const handleAutoSave = () => {
    console.log('Auto-saving profile data...');
    setHasUnsavedChanges(false);
    setShowSaveNotification(true);
    setTimeout(() => setShowSaveNotification(false), 3000);
  };

  const handlePhotoChange = (photo) => {
    setProfileData(prev => ({ ...prev, photo }));
    setHasUnsavedChanges(true);
  };

  const handlePersonalInfoSave = (data) => {
    setProfileData(prev => ({ ...prev, personalInfo: data }));
    setHasUnsavedChanges(false);
    setShowSaveNotification(true);
    setTimeout(() => setShowSaveNotification(false), 3000);
  };

  const handleCareerHistorySave = (data) => {
    setProfileData(prev => ({ ...prev, careerHistory: data }));
    setHasUnsavedChanges(false);
    setShowSaveNotification(true);
    setTimeout(() => setShowSaveNotification(false), 3000);
  };

  const handleEducationSave = (data) => {
    setProfileData(prev => ({ ...prev, education: data }));
    setHasUnsavedChanges(false);
    setShowSaveNotification(true);
    setTimeout(() => setShowSaveNotification(false), 3000);
  };

  const handlePrivacySettingsSave = (data) => {
    setProfileData(prev => ({ ...prev, privacySettings: data }));
    setHasUnsavedChanges(false);
    setShowSaveNotification(true);
    setTimeout(() => setShowSaveNotification(false), 3000);
  };

  const handleTabChange = (tabId) => {
    if (hasUnsavedChanges) {
      const confirmLeave = window.confirm(
        'You have unsaved changes. Do you want to save them before switching tabs?'
      );
      if (confirmLeave) {
        handleAutoSave();
      }
    }
    setActiveTab(tabId);
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'personal':
        return (
          <div className="space-y-6">
            <PhotoUpload
              currentPhoto={profileData?.photo}
              onPhotoChange={handlePhotoChange}
            />
            <PersonalInfoForm
              initialData={profileData?.personalInfo}
              onSave={handlePersonalInfoSave}
            />
          </div>
        );
      case 'career':
        return (
          <CareerHistoryForm
            initialData={profileData?.careerHistory}
            onSave={handleCareerHistorySave}
          />
        );
      case 'education':
        return (
          <EducationDetailsForm
            initialData={profileData?.education}
            onSave={handleEducationSave}
          />
        );
      case 'privacy':
        return (
          <PrivacySettingsForm
            initialData={profileData?.privacySettings}
            onSave={handlePrivacySettingsSave}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header
        userRole="alumni"
        isCollapsed={isSidebarCollapsed}
        onToggleSidebar={toggleSidebar}
      />
      <Sidebar
        userRole="alumni"
        isCollapsed={isSidebarCollapsed}
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
      />
      {/* Main Content */}
      <main className={`
        pt-16 pb-20 lg:pb-8 transition-all duration-300
        ${isSidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64'}
      `}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 text-sm text-text-secondary mb-2">
              <button
                onClick={() => navigate('/alumni-dashboard')}
                className="hover:text-primary transition-micro"
              >
                Dashboard
              </button>
              <Icon name="ChevronRight" size={16} />
              <span>Profile Management</span>
            </div>
            
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-3xl font-bold text-text-primary">Profile Management</h1>
                <p className="text-text-secondary mt-1">
                  Keep your information current and control your privacy settings
                </p>
              </div>
              
              {hasUnsavedChanges && (
                <div className="flex items-center space-x-2 mt-4 sm:mt-0">
                  <Icon name="AlertCircle" size={16} className="text-warning" />
                  <span className="text-sm text-warning">Unsaved changes</span>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
            {/* Main Content Area */}
            <div className="xl:col-span-3">
              {/* Tab Navigation - Desktop */}
              <div className="hidden md:block mb-8">
                <div className="border-b border-border">
                  <nav className="flex space-x-8">
                    {tabs?.map((tab) => (
                      <button
                        key={tab?.id}
                        onClick={() => handleTabChange(tab?.id)}
                        className={`
                          flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-micro
                          ${activeTab === tab?.id
                            ? 'border-primary text-primary' :'border-transparent text-text-secondary hover:text-text-primary hover:border-border'
                          }
                        `}
                      >
                        <Icon name={tab?.icon} size={16} />
                        <span>{tab?.label}</span>
                      </button>
                    ))}
                  </nav>
                </div>
              </div>

              {/* Tab Navigation - Mobile */}
              <div className="md:hidden mb-6">
                <div className="bg-card rounded-lg border border-border overflow-hidden">
                  {tabs?.map((tab, index) => (
                    <div key={tab?.id}>
                      <button
                        onClick={() => handleTabChange(tab?.id)}
                        className={`
                          w-full flex items-center justify-between p-4 text-left transition-micro
                          ${activeTab === tab?.id
                            ? 'bg-primary/5 text-primary' :'text-text-secondary hover:bg-muted'
                          }
                        `}
                      >
                        <div className="flex items-center space-x-3">
                          <Icon name={tab?.icon} size={16} />
                          <div>
                            <p className="font-medium">{tab?.label}</p>
                            <p className="text-xs text-text-secondary">{tab?.description}</p>
                          </div>
                        </div>
                        <Icon 
                          name={activeTab === tab?.id ? "ChevronUp" : "ChevronDown"} 
                          size={16} 
                        />
                      </button>
                      
                      {activeTab === tab?.id && (
                        <div className="p-4 border-t border-border bg-background">
                          {renderTabContent()}
                        </div>
                      )}
                      
                      {index < tabs?.length - 1 && <div className="border-b border-border"></div>}
                    </div>
                  ))}
                </div>
              </div>

              {/* Tab Content - Desktop */}
              <div className="hidden md:block">
                {renderTabContent()}
              </div>
            </div>

            {/* Right Sidebar - Profile Preview */}
            <div className="xl:col-span-1">
              <div className="sticky top-24">
                <ProfilePreview
                  profileData={profileData?.personalInfo}
                  completionPercentage={75}
                />
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* Floating Save Button */}
      {hasUnsavedChanges && (
        <div className="fixed bottom-6 right-6 z-40">
          <Button
            onClick={handleAutoSave}
            className="shadow-elevation-2"
            iconName="Save"
            iconPosition="left"
          >
            Save Changes
          </Button>
        </div>
      )}
      {/* Save Notification */}
      {showSaveNotification && (
        <div className="fixed top-20 right-6 z-50 bg-success text-success-foreground px-4 py-2 rounded-lg shadow-elevation-2 flex items-center space-x-2">
          <Icon name="CheckCircle" size={16} />
          <span className="text-sm font-medium">Changes saved successfully</span>
        </div>
      )}
    </div>
  );
};

export default AlumniProfileManagement;