import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const AlumniDetailsModal = ({ alumnus, isOpen, onClose, onSendMessage, onEditProfile }) => {
  if (!isOpen || !alumnus) return null;

  const getEngagementBadge = (status) => {
    const badges = {
      'High': { color: 'bg-success text-success-foreground', icon: 'TrendingUp' },
      'Medium': { color: 'bg-warning text-warning-foreground', icon: 'Minus' },
      'Low': { color: 'bg-error text-error-foreground', icon: 'TrendingDown' },
      'New': { color: 'bg-accent text-accent-foreground', icon: 'Star' }
    };
    const badge = badges?.[status] || badges?.['Low'];
    return (
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${badge?.color}`}>
        <Icon name={badge?.icon} size={14} className="mr-1" />
        {status}Engagement
              </span>
    );
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 transition-modal">
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-2xl bg-popover rounded-lg shadow-elevation-2 max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <h2 className="text-xl font-semibold text-text-primary">Alumni Details</h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
            >
              <Icon name="X" size={20} />
            </Button>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Profile Section */}
            <div className="flex items-start space-x-6 mb-8">
              <Image
                src={alumnus?.avatar}
                alt={alumnus?.name}
                className="w-24 h-24 rounded-full object-cover"
              />
              <div className="flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-text-primary mb-2">{alumnus?.name}</h3>
                    <p className="text-text-secondary mb-2">{alumnus?.email}</p>
                    <p className="text-text-secondary">{alumnus?.phone}</p>
                  </div>
                  {getEngagementBadge(alumnus?.engagement)}
                </div>
                <div className="flex items-center space-x-4">
                  <Button
                    onClick={() => onSendMessage(alumnus)}
                    iconName="MessageSquare"
                    iconPosition="left"
                  >
                    Send Message
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => onEditProfile(alumnus)}
                    iconName="Edit"
                    iconPosition="left"
                  >
                    Edit Profile
                  </Button>
                </div>
              </div>
            </div>

            {/* Information Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* Education */}
              <div className="bg-surface rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-3">
                  <Icon name="GraduationCap" size={20} className="text-primary" />
                  <h4 className="font-semibold text-text-primary">Education</h4>
                </div>
                <div className="space-y-2">
                  <p className="text-text-primary">
                    <span className="font-medium">Graduation Year:</span> {alumnus?.graduationYear}
                  </p>
                  <p className="text-text-primary">
                    <span className="font-medium">Department:</span> {alumnus?.department}
                  </p>
                  <p className="text-text-primary">
                    <span className="font-medium">Degree:</span> {alumnus?.degree}
                  </p>
                  <p className="text-text-primary">
                    <span className="font-medium">GPA:</span> {alumnus?.gpa}
                  </p>
                </div>
              </div>

              {/* Current Position */}
              <div className="bg-surface rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-3">
                  <Icon name="Briefcase" size={20} className="text-primary" />
                  <h4 className="font-semibold text-text-primary">Current Position</h4>
                </div>
                <div className="space-y-2">
                  <p className="text-text-primary">
                    <span className="font-medium">Position:</span> {alumnus?.currentPosition}
                  </p>
                  <p className="text-text-primary">
                    <span className="font-medium">Company:</span> {alumnus?.company}
                  </p>
                  <p className="text-text-primary">
                    <span className="font-medium">Industry:</span> {alumnus?.industry}
                  </p>
                  <p className="text-text-primary">
                    <span className="font-medium">Experience:</span> {alumnus?.experience} years
                  </p>
                </div>
              </div>

              {/* Contact Information */}
              <div className="bg-surface rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-3">
                  <Icon name="MapPin" size={20} className="text-primary" />
                  <h4 className="font-semibold text-text-primary">Location</h4>
                </div>
                <div className="space-y-2">
                  <p className="text-text-primary">
                    <span className="font-medium">Current Location:</span> {alumnus?.location}
                  </p>
                  <p className="text-text-primary">
                    <span className="font-medium">Address:</span> {alumnus?.address}
                  </p>
                  <p className="text-text-primary">
                    <span className="font-medium">Time Zone:</span> {alumnus?.timezone}
                  </p>
                </div>
              </div>

              {/* Engagement History */}
              <div className="bg-surface rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-3">
                  <Icon name="Activity" size={20} className="text-primary" />
                  <h4 className="font-semibold text-text-primary">Engagement</h4>
                </div>
                <div className="space-y-2">
                  <p className="text-text-primary">
                    <span className="font-medium">Last Contact:</span> {formatDate(alumnus?.lastContact)}
                  </p>
                  <p className="text-text-primary">
                    <span className="font-medium">Events Attended:</span> {alumnus?.eventsAttended}
                  </p>
                  <p className="text-text-primary">
                    <span className="font-medium">Donations:</span> ${alumnus?.totalDonations?.toLocaleString() || '0'}
                  </p>
                  <p className="text-text-primary">
                    <span className="font-medium">Referrals:</span> {alumnus?.referrals || 0}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-surface rounded-lg p-4 mb-6">
              <div className="flex items-center space-x-2 mb-3">
                <Icon name="Globe" size={20} className="text-primary" />
                <h4 className="font-semibold text-text-primary">Social Media</h4>
              </div>
              <div className="flex items-center space-x-4">
                {alumnus?.socialLinks?.linkedin && (
                  <a
                    href={alumnus?.socialLinks?.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-primary hover:text-primary/80 transition-micro"
                  >
                    <Icon name="Linkedin" size={16} />
                    <span>LinkedIn</span>
                  </a>
                )}
                {alumnus?.socialLinks?.twitter && (
                  <a
                    href={alumnus?.socialLinks?.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-primary hover:text-primary/80 transition-micro"
                  >
                    <Icon name="Twitter" size={16} />
                    <span>Twitter</span>
                  </a>
                )}
                {alumnus?.socialLinks?.website && (
                  <a
                    href={alumnus?.socialLinks?.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-primary hover:text-primary/80 transition-micro"
                  >
                    <Icon name="ExternalLink" size={16} />
                    <span>Website</span>
                  </a>
                )}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-surface rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-3">
                <Icon name="Clock" size={20} className="text-primary" />
                <h4 className="font-semibold text-text-primary">Recent Activity</h4>
              </div>
              <div className="space-y-3">
                {alumnus?.recentActivity?.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <p className="text-sm text-text-primary">{activity?.description}</p>
                      <p className="text-xs text-text-secondary">{formatDate(activity?.date)}</p>
                    </div>
                  </div>
                )) || (
                  <p className="text-text-secondary">No recent activity recorded</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlumniDetailsModal;