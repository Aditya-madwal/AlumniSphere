import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Sidebar = ({ userRole = 'administrator', isCollapsed = false, isOpen = false, onClose }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const administratorNavItems = [
    {
      label: 'Dashboard',
      path: '/administrator-dashboard',
      icon: 'LayoutDashboard',
      badge: null,
      tooltip: 'Overview and analytics'
    },
    {
      label: 'Alumni',
      path: '/alumni-management',
      icon: 'Users',
      badge: '1,247',
      tooltip: 'Manage alumni database'
    },
    {
      label: 'Events',
      path: '/event-management',
      icon: 'Calendar',
      badge: '12',
      tooltip: 'Event planning and management'
    },
    {
      label: 'Messages',
      path: '/messaging-system',
      icon: 'MessageSquare',
      badge: '5',
      tooltip: 'Communication hub'
    }
  ];

  const alumniNavItems = [
    {
      label: 'Dashboard',
      path: '/alumni-dashboard',
      icon: 'Home',
      badge: null,
      tooltip: 'Your personal hub'
    },
    {
      label: 'Profile',
      path: '/alumni-profile-management',
      icon: 'User',
      badge: null,
      tooltip: 'Manage your profile'
    },
    {
      label: 'Events',
      path: '/event-management',
      icon: 'Calendar',
      badge: '3',
      tooltip: 'Discover and join events'
    },
    {
      label: 'Messages',
      path: '/messaging-system',
      icon: 'MessageSquare',
      badge: '2',
      tooltip: 'Connect with alumni'
    }
  ];

  const navItems = userRole === 'administrator' ? administratorNavItems : alumniNavItems;

  const handleNavigation = (path) => {
    navigate(path);
    if (onClose) onClose();
  };

  const NavItem = ({ item, isActive }) => (
    <button
      onClick={() => handleNavigation(item?.path)}
      className={`
        w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-micro group
        ${isActive 
          ? 'bg-primary text-primary-foreground shadow-sm' 
          : 'text-text-secondary hover:text-text-primary hover:bg-muted'
        }
        ${isCollapsed ? 'justify-center' : 'justify-start'}
      `}
      title={isCollapsed ? item?.tooltip : ''}
    >
      <Icon 
        name={item?.icon} 
        size={20} 
        className={`flex-shrink-0 ${isActive ? 'text-primary-foreground' : ''}`}
      />
      {!isCollapsed && (
        <>
          <span className="font-medium flex-1 text-left">{item?.label}</span>
          {item?.badge && (
            <span className={`
              px-2 py-0.5 text-xs rounded-full font-medium
              ${isActive 
                ? 'bg-primary-foreground/20 text-primary-foreground' 
                : 'bg-muted text-text-secondary'
              }
            `}>
              {item?.badge}
            </span>
          )}
        </>
      )}
    </button>
  );

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="flex-1 px-4 py-6">
        <nav className="space-y-2">
          {navItems?.map((item) => (
            <NavItem
              key={item?.path}
              item={item}
              isActive={location?.pathname === item?.path}
            />
          ))}
        </nav>
      </div>

      <div className="px-4 py-4 border-t border-border">
        <div className={`flex items-center space-x-3 ${isCollapsed ? 'justify-center' : ''}`}>
          <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
            <Icon name="User" size={16} className="text-text-secondary" />
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-text-primary truncate">
                {userRole === 'administrator' ? 'Admin User' : 'Alumni User'}
              </p>
              <p className="text-xs text-text-secondary truncate">
                {userRole === 'administrator' ? 'Administrator' : 'Class of 2020'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className={`
        hidden lg:flex lg:fixed lg:inset-y-0 lg:left-0 lg:z-30
        ${isCollapsed ? 'lg:w-16' : 'lg:w-64'}
        bg-card border-r border-border transition-all duration-300 ease-in-out
      `}>
        <SidebarContent />
      </aside>
      {/* Mobile Sidebar Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div 
            className="fixed inset-0 bg-black/50 transition-opacity"
            onClick={onClose}
          />
          <aside className="fixed inset-y-0 left-0 w-64 bg-card border-r border-border">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L3 7L12 12L21 7L12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M3 17L12 22L21 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M3 12L12 17L21 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className="text-xl font-semibold text-text-primary">AlumniConnect</span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
              >
                <Icon name="X" size={20} />
              </Button>
            </div>
            <SidebarContent />
          </aside>
        </div>
      )}
      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-30 lg:hidden">
        <div className="flex items-center justify-around py-2">
          {navItems?.slice(0, 4)?.map((item) => {
            const isActive = location?.pathname === item?.path;
            return (
              <button
                key={item?.path}
                onClick={() => handleNavigation(item?.path)}
                className={`
                  flex flex-col items-center space-y-1 px-3 py-2 rounded-lg transition-micro
                  ${isActive 
                    ? 'text-primary' :'text-text-secondary'
                  }
                `}
              >
                <div className="relative">
                  <Icon 
                    name={item?.icon} 
                    size={20} 
                    className={isActive ? 'text-primary' : 'text-text-secondary'}
                  />
                  {item?.badge && (
                    <span className="absolute -top-2 -right-2 w-4 h-4 bg-error text-error-foreground text-xs rounded-full flex items-center justify-center">
                      {item?.badge?.length > 2 ? '9+' : item?.badge}
                    </span>
                  )}
                </div>
                <span className="text-xs font-medium">{item?.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};

export default Sidebar;