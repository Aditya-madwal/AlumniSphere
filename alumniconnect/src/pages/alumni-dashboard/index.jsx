import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import WelcomeSection from './components/WelcomeSection';
import UpcomingEvents from './components/UpcomingEvents';
import AnnouncementsList from './components/AnnouncementsList';
import ActivityFeed from './components/ActivityFeed';
import QuickActions from './components/QuickActions';
import DonationWidget from './components/DonationWidget';
import EventRSVPs from './components/EventRSVPs';
import AchievementBadges from './components/AchievementBadges';

const AlumniDashboard = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Mock user profile data
  const userProfile = {
    id: 1,
    firstName: "Sarah",
    name: "Sarah Johnson",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    graduationYear: 2019,
    location: "San Francisco, CA",
    profileCompletion: 85,
    major: "Computer Science",
    currentPosition: "Senior Software Engineer at Google"
  };

  // Mock upcoming events data
  const upcomingEvents = [
    {
      id: 1,
      title: "Tech Alumni Networking Mixer",
      description: "Connect with fellow tech professionals from our alumni network. Enjoy drinks, appetizers, and meaningful conversations.",
      date: "2024-01-20T19:00:00",
      location: "San Francisco, CA",
      type: "networking",
      attendees: 45,
      isRegistered: false
    },
    {
      id: 2,
      title: "Annual Alumni Gala 2024",
      description: "Join us for an elegant evening celebrating our alumni achievements and supporting student scholarships.",
      date: "2024-02-15T18:30:00",
      location: "University Campus",
      type: "reunion",
      attendees: 200,
      isRegistered: true
    },
    {
      id: 3,
      title: "Career Development Workshop",
      description: "Learn advanced strategies for career growth and professional development from industry leaders.",
      date: "2024-01-25T14:00:00",
      location: "Virtual Event",
      type: "workshop",
      attendees: 75,
      isRegistered: false
    }
  ];

  // Mock announcements data
  const announcements = [
    {
      id: 1,
      title: "New Alumni Directory Feature Launched",
      content: `We're excited to announce the launch of our enhanced alumni directory! You can now search for fellow graduates by industry, location, graduation year, and more. The new directory includes advanced filtering options and direct messaging capabilities.\n\nTo access the directory, simply click on the 'Alumni Network' tab in your dashboard. Update your profile to ensure you're discoverable by your fellow alumni.`,
      author: "Alumni Relations Team",
      date: "2024-01-15T10:00:00",
      type: "news",
      category: "Platform Update"
    },
    {
      id: 2,
      title: "Scholarship Fund Reaches $2M Milestone",
      content: `Thanks to the generous contributions of our alumni community, the University Scholarship Fund has reached an incredible $2 million milestone! This achievement will directly impact over 500 students in the coming academic year.\n\nYour continued support makes dreams possible for the next generation of graduates. Thank you for being part of this amazing journey.`,
      author: "Development Office",
      date: "2024-01-12T14:30:00",
      type: "achievement",
      category: "Fundraising"
    },
    {
      id: 3,
      title: "Class of 2024 Graduation Ceremony Details",
      content: `The Class of 2024 graduation ceremony will take place on May 18th at the University Stadium. Alumni are invited to attend and celebrate with our newest graduates.\n\nRegistration for alumni attendees opens February 1st. Limited seating available, so register early to secure your spot.`,
      author: "Events Committee",
      date: "2024-01-10T09:15:00",
      type: "event",
      category: "Graduation"
    }
  ];

  // Mock activity feed data
  const activities = [
    {
      id: 1,
      user: {
        name: "Michael Chen",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        graduationYear: "2018"
      },
      type: "job_change",
      content: "Excited to announce that I\'ve joined Tesla as a Senior AI Engineer! Looking forward to working on autonomous vehicle technology.",
      timestamp: "2024-01-15T16:30:00",
      likes: 24,
      comments: [
        {
          id: 1,
          user: {
            name: "Lisa Wang",
            avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
          },
          content: "Congratulations Michael! Well deserved!",
          timestamp: "2024-01-15T17:00:00"
        }
      ]
    },
    {
      id: 2,
      user: {
        name: "Emily Rodriguez",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
        graduationYear: "2020"
      },
      type: "achievement",
      content: "Just completed my MBA at Stanford! Grateful for the journey and excited for what\'s next. Special thanks to all the alumni who provided mentorship along the way.",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=300&fit=crop",
      timestamp: "2024-01-14T12:15:00",
      likes: 42,
      comments: [
        {
          id: 1,
          user: {
            name: "David Kim",
            avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
          },
          content: "Amazing achievement Emily! Congratulations!",
          timestamp: "2024-01-14T13:00:00"
        },
        {
          id: 2,
          user: {
            name: "Sarah Johnson",
            avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
          },
          content: "So proud of you! Let\'s celebrate soon!",
          timestamp: "2024-01-14T14:30:00"
        }
      ]
    },
    {
      id: 3,
      user: {
        name: "James Wilson",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
        graduationYear: "2017"
      },
      type: "event_attendance",
      content: "Had an amazing time at the Tech Alumni Mixer last night! Great to reconnect with old friends and make new connections. Thanks to everyone who organized it.",
      timestamp: "2024-01-13T09:45:00",
      likes: 18,
      comments: []
    }
  ];

  // Mock donation campaigns data
  const donationCampaigns = [
    {
      id: 1,
      title: "Student Emergency Fund",
      description: "Help students facing unexpected financial hardships continue their education without interruption.",
      goal: 50000,
      raised: 32500,
      donors: 145,
      daysLeft: 23
    },
    {
      id: 2,
      title: "New Library Technology Center",
      description: "Support the construction of a state-of-the-art technology center in our main library.",
      goal: 250000,
      raised: 180000,
      donors: 89,
      daysLeft: 45
    }
  ];

  // Mock user donations data
  const userDonations = [
    {
      id: 1,
      campaign: "Student Emergency Fund",
      amount: 250,
      date: "2023-12-15T10:00:00"
    },
    {
      id: 2,
      campaign: "Alumni Scholarship Program",
      amount: 500,
      date: "2023-09-20T14:30:00"
    },
    {
      id: 3,
      campaign: "Campus Beautification",
      amount: 100,
      date: "2023-06-10T16:45:00"
    }
  ];

  // Mock RSVP events data
  const rsvpEvents = [
    {
      id: 1,
      title: "Annual Alumni Gala 2024",
      date: "2024-02-15T18:30:00",
      location: "University Campus",
      rsvpStatus: "confirmed",
      attendees: 200,
      notes: "Black tie optional. Dinner will be served at 7:30 PM."
    },
    {
      id: 2,
      title: "Regional Alumni Meetup",
      date: "2024-01-28T12:00:00",
      location: "Downtown Restaurant",
      rsvpStatus: "pending",
      attendees: 25
    },
    {
      id: 3,
      title: "Career Fair Volunteer Opportunity",
      date: "2024-03-05T09:00:00",
      location: "Student Center",
      rsvpStatus: "waitlist",
      attendees: 50,
      notes: "Volunteers needed to help with registration and booth setup."
    }
  ];

  // Mock achievements data
  const achievements = [
    {
      id: 1,
      title: "Networking Champion",
      description: "Connected with 15+ alumni",
      type: "networking",
      level: "silver",
      earnedDate: "2023-11-15T00:00:00"
    },
    {
      id: 2,
      title: "Event Enthusiast",
      description: "Attended 5+ events",
      type: "events",
      level: "bronze",
      earnedDate: "2023-10-20T00:00:00"
    },
    {
      id: 3,
      title: "Generous Supporter",
      description: "Made first donation",
      type: "donations",
      level: "bronze",
      earnedDate: "2023-09-10T00:00:00"
    }
  ];

  // Mock user stats for achievements
  const userStats = {
    connections: 18,
    eventsAttended: 7,
    donationCount: 3,
    totalPoints: 450
  };

  useEffect(() => {
    document.title = "Alumni Dashboard - AlumniConnect";
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header 
        userRole="alumni" 
        isCollapsed={sidebarCollapsed}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />
      <Sidebar 
        userRole="alumni"
        isCollapsed={sidebarCollapsed}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <main className={`
        pt-16 pb-20 lg:pb-8 transition-all duration-300
        ${sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64'}
      `}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Welcome Section */}
          <WelcomeSection userProfile={userProfile} />

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column - Events and Announcements */}
            <div className="lg:col-span-4 space-y-6">
              <UpcomingEvents events={upcomingEvents} />
              <AnnouncementsList announcements={announcements} />
            </div>

            {/* Center Column - Activity Feed */}
            <div className="lg:col-span-5">
              <ActivityFeed activities={activities} />
            </div>

            {/* Right Column - Quick Actions and Widgets */}
            <div className="lg:col-span-3 space-y-6">
              <QuickActions profileCompletion={userProfile?.profileCompletion} />
              <DonationWidget 
                campaigns={donationCampaigns} 
                userDonations={userDonations} 
              />
              <EventRSVPs rsvpEvents={rsvpEvents} />
              <AchievementBadges 
                achievements={achievements} 
                userStats={userStats} 
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AlumniDashboard;