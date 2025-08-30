import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ProfilePreview = ({ profileData, completionPercentage }) => {
  const mockProfileData = {
    firstName: "John",
    lastName: "Smith",
    email: "john.smith@email.com",
    phone: "+1 (555) 123-4567",
    bio: `Passionate software engineer with 5+ years of experience in full-stack development.\nSpecializing in React, Node.js, and cloud technologies.\n\nAlways eager to connect with fellow alumni and share knowledge about the tech industry.`,
    linkedIn: "https://linkedin.com/in/johnsmith",
    twitter: "@johnsmith",
    currentPosition: "Senior Software Engineer at Google Inc.",
    location: "Mountain View, CA",
    graduationYear: "2018",
    degree: "Master of Science in Computer Science",
    profilePhoto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  };

  const data = profileData || mockProfileData;
  const completion = completionPercentage || 85;

  const getCompletionColor = (percentage) => {
    if (percentage >= 80) return 'text-success';
    if (percentage >= 60) return 'text-warning';
    return 'text-error';
  };

  const getCompletionBgColor = (percentage) => {
    if (percentage >= 80) return 'bg-success';
    if (percentage >= 60) return 'bg-warning';
    return 'bg-error';
  };

  const completionItems = [
    { label: 'Profile Photo', completed: !!data?.profilePhoto },
    { label: 'Basic Information', completed: !!(data?.firstName && data?.lastName && data?.email) },
    { label: 'Bio/About Me', completed: !!data?.bio },
    { label: 'Career History', completed: !!data?.currentPosition },
    { label: 'Education Details', completed: !!data?.degree },
    { label: 'Social Media Links', completed: !!(data?.linkedIn || data?.twitter) }
  ];

  return (
    <div className="space-y-6">
      {/* Profile Completion */}
      <div className="bg-card rounded-lg p-6 border border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text-primary">Profile Completion</h3>
          <span className={`text-2xl font-bold ${getCompletionColor(completion)}`}>
            {completion}%
          </span>
        </div>
        
        <div className="w-full bg-muted rounded-full h-3 mb-4">
          <div 
            className={`h-3 rounded-full transition-all duration-500 ${getCompletionBgColor(completion)}`}
            style={{ width: `${completion}%` }}
          ></div>
        </div>
        
        <div className="space-y-2">
          {completionItems?.map((item, index) => (
            <div key={index} className="flex items-center space-x-2">
              <Icon 
                name={item?.completed ? "CheckCircle" : "Circle"} 
                size={16} 
                className={item?.completed ? "text-success" : "text-muted-foreground"} 
              />
              <span className={`text-sm ${item?.completed ? "text-text-primary" : "text-text-secondary"}`}>
                {item?.label}
              </span>
            </div>
          ))}
        </div>
        
        {completion < 100 && (
          <div className="mt-4 p-3 bg-warning/10 rounded-lg border border-warning/20">
            <div className="flex items-start space-x-2">
              <Icon name="AlertTriangle" size={16} className="text-warning mt-0.5" />
              <div>
                <p className="text-sm font-medium text-text-primary">Complete your profile</p>
                <p className="text-xs text-text-secondary mt-1">
                  A complete profile helps other alumni find and connect with you more easily.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Profile Preview */}
      <div className="bg-card rounded-lg p-6 border border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text-primary">Profile Preview</h3>
          <div className="flex items-center space-x-1 text-xs text-text-secondary">
            <Icon name="Eye" size={14} />
            <span>As others see you</span>
          </div>
        </div>
        
        {/* Profile Header */}
        <div className="flex items-start space-x-4 mb-6">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-muted border-2 border-border flex-shrink-0">
            {data?.profilePhoto ? (
              <Image
                src={data?.profilePhoto}
                alt={`${data?.firstName} ${data?.lastName}`}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Icon name="User" size={24} className="text-muted-foreground" />
              </div>
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <h4 className="text-xl font-semibold text-text-primary">
              {data?.firstName} {data?.lastName}
            </h4>
            {data?.currentPosition && (
              <p className="text-primary font-medium">{data?.currentPosition}</p>
            )}
            {data?.location && (
              <p className="text-sm text-text-secondary flex items-center mt-1">
                <Icon name="MapPin" size={14} className="mr-1" />
                {data?.location}
              </p>
            )}
            {data?.graduationYear && (
              <p className="text-sm text-text-secondary flex items-center mt-1">
                <Icon name="GraduationCap" size={14} className="mr-1" />
                Class of {data?.graduationYear}
              </p>
            )}
          </div>
        </div>
        
        {/* Bio */}
        {data?.bio && (
          <div className="mb-6">
            <h5 className="text-sm font-medium text-text-primary mb-2">About</h5>
            <p className="text-sm text-text-secondary whitespace-pre-line line-clamp-4">
              {data?.bio}
            </p>
          </div>
        )}
        
        {/* Contact & Social */}
        <div className="space-y-3">
          <h5 className="text-sm font-medium text-text-primary">Contact & Social</h5>
          
          <div className="grid grid-cols-1 gap-2">
            {data?.email && (
              <div className="flex items-center space-x-2 text-sm text-text-secondary">
                <Icon name="Mail" size={14} />
                <span>{data?.email}</span>
              </div>
            )}
            
            {data?.phone && (
              <div className="flex items-center space-x-2 text-sm text-text-secondary">
                <Icon name="Phone" size={14} />
                <span>{data?.phone}</span>
              </div>
            )}
            
            {data?.linkedIn && (
              <div className="flex items-center space-x-2 text-sm text-text-secondary">
                <Icon name="Linkedin" size={14} />
                <span>LinkedIn Profile</span>
              </div>
            )}
            
            {data?.twitter && (
              <div className="flex items-center space-x-2 text-sm text-text-secondary">
                <Icon name="Twitter" size={14} />
                <span>{data?.twitter}</span>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Visibility Status */}
      <div className="bg-card rounded-lg p-6 border border-border">
        <div className="flex items-center space-x-2 mb-3">
          <Icon name="Shield" size={16} className="text-primary" />
          <h3 className="text-lg font-semibold text-text-primary">Visibility Status</h3>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-text-secondary">Profile Visibility</span>
            <span className="text-sm font-medium text-text-primary">Alumni Only</span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-text-secondary">Directory Listing</span>
            <div className="flex items-center space-x-1">
              <Icon name="CheckCircle" size={14} className="text-success" />
              <span className="text-sm font-medium text-success">Enabled</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-text-secondary">Contact Information</span>
            <span className="text-sm font-medium text-text-primary">Partially Visible</span>
          </div>
        </div>
        
        <div className="mt-4 p-3 bg-primary/10 rounded-lg border border-primary/20">
          <div className="flex items-start space-x-2">
            <Icon name="Info" size={16} className="text-primary mt-0.5" />
            <div>
              <p className="text-sm font-medium text-text-primary">Privacy Settings Active</p>
              <p className="text-xs text-text-secondary mt-1">
                Your profile respects the privacy settings you've configured.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePreview;