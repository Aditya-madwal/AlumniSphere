import React, { useState } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const Header = ({ userRole = 'administrator', isCollapsed = false, onToggleSidebar }) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleSearchToggle = () => {
    setIsSearchOpen(!isSearchOpen);
  };

  const handleNotificationToggle = () => {
    setIsNotificationOpen(!isNotificationOpen);
  };

  const handleProfileToggle = () => {
    setIsProfileOpen(!isProfileOpen);
  };

  const Logo = () => (
    <div className="flex items-center space-x-3">
      <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L3 7L12 12L21 7L12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M3 17L12 22L21 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M3 12L12 17L21 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <span className="text-xl font-semibold text-text-primary hidden sm:block">AlumniConnect</span>
    </div>
  );

  const SearchBar = () => (
    <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
      <div className="relative w-full">
        <Icon 
          name="Search" 
          size={20} 
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
        />
        <input
          type="text"
          placeholder={userRole === 'administrator' ? 'Search alumni, events, or data...' : 'Search events, alumni, or resources...'}
          className="w-full pl-10 pr-4 py-2 bg-surface border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-micro"
        />
      </div>
    </div>
  );

  const MobileSearchButton = () => (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleSearchToggle}
      className="md:hidden"
    >
      <Icon name="Search" size={20} />
    </Button>
  );

  const NotificationButton = () => (
    <div className="relative">
      <Button
        variant="ghost"
        size="icon"
        onClick={handleNotificationToggle}
        className="relative"
      >
        <Icon name="Bell" size={20} />
        <span className="absolute -top-1 -right-1 w-5 h-5 bg-error text-error-foreground text-xs rounded-full flex items-center justify-center">
          3
        </span>
      </Button>
      
      {isNotificationOpen && (
        <div className="absolute right-0 top-full mt-2 w-80 bg-popover border border-border rounded-lg shadow-elevation-2 z-50">
          <div className="p-4 border-b border-border">
            <h3 className="font-medium text-text-primary">Notifications</h3>
          </div>
          <div className="max-h-96 overflow-y-auto">
            <div className="p-4 border-b border-border hover:bg-muted transition-micro cursor-pointer">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                <div className="flex-1">
                  <p className="text-sm text-text-primary font-medium">New alumni registration</p>
                  <p className="text-xs text-text-secondary mt-1">John Smith has joined the network</p>
                  <p className="text-xs text-text-secondary mt-1">2 minutes ago</p>
                </div>
              </div>
            </div>
            <div className="p-4 border-b border-border hover:bg-muted transition-micro cursor-pointer">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-warning rounded-full mt-2 flex-shrink-0"></div>
                <div className="flex-1">
                  <p className="text-sm text-text-primary font-medium">Event reminder</p>
                  <p className="text-xs text-text-secondary mt-1">Annual Gala is tomorrow at 7 PM</p>
                  <p className="text-xs text-text-secondary mt-1">1 hour ago</p>
                </div>
              </div>
            </div>
            <div className="p-4 hover:bg-muted transition-micro cursor-pointer">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-success rounded-full mt-2 flex-shrink-0"></div>
                <div className="flex-1">
                  <p className="text-sm text-text-primary font-medium">Message received</p>
                  <p className="text-xs text-text-secondary mt-1">Sarah Johnson sent you a message</p>
                  <p className="text-xs text-text-secondary mt-1">3 hours ago</p>
                </div>
              </div>
            </div>
          </div>
          <div className="p-4 border-t border-border">
            <Button variant="ghost" size="sm" className="w-full">
              View all notifications
            </Button>
          </div>
        </div>
      )}
    </div>
  );

  const ProfileDropdown = () => (
    <div className="relative">
      <Button
        variant="ghost"
        size="icon"
        onClick={handleProfileToggle}
        className="rounded-full"
      >
        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
          <Icon name="User" size={16} color="white" />
        </div>
      </Button>
      
      {isProfileOpen && (
        <div className="absolute right-0 top-full mt-2 w-64 bg-popover border border-border rounded-lg shadow-elevation-2 z-50">
          <div className="p-4 border-b border-border">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <Icon name="User" size={20} color="white" />
              </div>
              <div>
                <p className="font-medium text-text-primary">
                  {userRole === 'administrator' ? 'Admin User' : 'Alumni User'}
                </p>
                <p className="text-sm text-text-secondary">
                  {userRole === 'administrator' ? 'admin@university.edu' : 'alumni@email.com'}
                </p>
              </div>
            </div>
          </div>
          <div className="py-2">
            <button className="w-full px-4 py-2 text-left text-sm text-text-primary hover:bg-muted transition-micro flex items-center space-x-2">
              <Icon name="User" size={16} />
              <span>Profile</span>
            </button>
            <button className="w-full px-4 py-2 text-left text-sm text-text-primary hover:bg-muted transition-micro flex items-center space-x-2">
              <Icon name="Settings" size={16} />
              <span>Settings</span>
            </button>
            <button className="w-full px-4 py-2 text-left text-sm text-text-primary hover:bg-muted transition-micro flex items-center space-x-2">
              <Icon name="HelpCircle" size={16} />
              <span>Help</span>
            </button>
            <div className="border-t border-border my-2"></div>
            <button className="w-full px-4 py-2 text-left text-sm text-error hover:bg-muted transition-micro flex items-center space-x-2">
              <Icon name="LogOut" size={16} />
              <span>Sign out</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      <header className="fixed top-0 left-0 right-0 h-16 bg-background border-b border-border z-40">
        <div className="flex items-center justify-between h-full px-4">
          <div className="flex items-center">
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleSidebar}
              className="lg:hidden mr-2"
            >
              <Icon name="Menu" size={20} />
            </Button>
            <Logo />
          </div>

          <SearchBar />

          <div className="flex items-center space-x-2">
            <MobileSearchButton />
            <NotificationButton />
            <ProfileDropdown />
          </div>
        </div>
      </header>

      {isSearchOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 md:hidden">
          <div className="bg-background p-4">
            <div className="flex items-center space-x-2">
              <div className="relative flex-1">
                <Icon 
                  name="Search" 
                  size={20} 
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
                />
                <input
                  type="text"
                  placeholder={userRole === 'administrator' ? 'Search alumni, events, or data...' : 'Search events, alumni, or resources...'}
                  className="w-full pl-10 pr-4 py-3 bg-surface border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                  autoFocus
                />
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleSearchToggle}
              >
                <Icon name="X" size={20} />
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;