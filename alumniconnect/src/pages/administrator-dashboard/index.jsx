import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import MetricCard from './components/MetricCard';
import RecentlyUpdatedSection from './components/RecentlyUpdatedSection';
import QuickActionsPanel from './components/QuickActionsPanel';
import UpcomingEventsSection from './components/UpcomingEventsSection';
import RecentMessagesSection from './components/RecentMessagesSection';

const AdministratorDashboard = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const handleToggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const handleMobileSidebarToggle = () => {
    setIsMobileSidebarOpen(!isMobileSidebarOpen);
  };

  const handleMobileSidebarClose = () => {
    setIsMobileSidebarOpen(false);
  };

  const keyMetrics = [
    {
      title: "Total Alumni",
      value: "1,247",
      change: "+12%",
      changeType: "increase",
      icon: "Users",
      color: "primary"
    },
    {
      title: "Recent Registrations",
      value: "23",
      change: "+8%",
      changeType: "increase",
      icon: "UserPlus",
      color: "success"
    },
    {
      title: "Upcoming Events",
      value: "12",
      change: "+3",
      changeType: "increase",
      icon: "Calendar",
      color: "accent"
    },
    {
      title: "Engagement Rate",
      value: "78%",
      change: "+5%",
      changeType: "increase",
      icon: "TrendingUp",
      color: "warning"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Administrator Dashboard - AlumniConnect</title>
        <meta name="description" content="Comprehensive overview of alumni engagement metrics and management tools for college administrators" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header 
          userRole="administrator"
          isCollapsed={isSidebarCollapsed}
          onToggleSidebar={handleMobileSidebarToggle}
        />
        
        <Sidebar 
          userRole="administrator"
          isCollapsed={isSidebarCollapsed}
          isOpen={isMobileSidebarOpen}
          onClose={handleMobileSidebarClose}
        />

        <main className={`
          pt-16 pb-20 lg:pb-8 transition-all duration-300 ease-in-out
          ${isSidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64'}
        `}>
          <div className="p-4 lg:p-8 max-w-7xl mx-auto">
            {/* Page Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-text-primary mb-2">Administrator Dashboard</h1>
              <p className="text-text-secondary">
                Welcome back! Here's an overview of your alumni network activity.
              </p>
            </div>

            {/* Key Performance Indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {keyMetrics?.map((metric, index) => (
                <MetricCard
                  key={index}
                  title={metric?.title}
                  value={metric?.value}
                  change={metric?.change}
                  changeType={metric?.changeType}
                  icon={metric?.icon}
                  color={metric?.color}
                />
              ))}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
              {/* Recently Updated Alumni - Takes 2 columns on large screens */}
              <div className="lg:col-span-2">
                <RecentlyUpdatedSection />
              </div>

              {/* Quick Actions Panel - Takes 1 column on large screens */}
              <div className="lg:col-span-1">
                <QuickActionsPanel />
              </div>
            </div>

            {/* Bottom Section */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              {/* Upcoming Events */}
              <div>
                <UpcomingEventsSection />
              </div>

              {/* Recent Messages */}
              <div>
                <RecentMessagesSection />
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default AdministratorDashboard;