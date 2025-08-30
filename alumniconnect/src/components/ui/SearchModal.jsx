import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const SearchModal = ({ isOpen, onClose, userRole = 'administrator' }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');

  const administratorCategories = [
    { id: 'all', label: 'All', icon: 'Search' },
    { id: 'alumni', label: 'Alumni', icon: 'Users' },
    { id: 'events', label: 'Events', icon: 'Calendar' },
    { id: 'data', label: 'Data', icon: 'BarChart3' },
    { id: 'messages', label: 'Messages', icon: 'MessageSquare' }
  ];

  const alumniCategories = [
    { id: 'all', label: 'All', icon: 'Search' },
    { id: 'events', label: 'Events', icon: 'Calendar' },
    { id: 'alumni', label: 'Alumni', icon: 'Users' },
    { id: 'resources', label: 'Resources', icon: 'BookOpen' },
    { id: 'messages', label: 'Messages', icon: 'MessageSquare' }
  ];

  const categories = userRole === 'administrator' ? administratorCategories : alumniCategories;

  const mockAdminResults = [
    {
      id: 1,
      type: 'alumni',
      title: 'John Smith',
      subtitle: 'Class of 2018 • Software Engineer at Google',
      icon: 'User',
      path: '/alumni-management'
    },
    {
      id: 2,
      type: 'event',
      title: 'Annual Alumni Gala 2024',
      subtitle: 'December 15, 2024 • 150 attendees',
      icon: 'Calendar',
      path: '/event-management'
    },
    {
      id: 3,
      type: 'data',
      title: 'Graduation Statistics',
      subtitle: 'Class of 2023 employment data',
      icon: 'BarChart3',
      path: '/administrator-dashboard'
    }
  ];

  const mockAlumniResults = [
    {
      id: 1,
      type: 'event',
      title: 'Tech Networking Meetup',
      subtitle: 'January 20, 2024 • San Francisco',
      icon: 'Calendar',
      path: '/event-management'
    },
    {
      id: 2,
      type: 'alumni',
      title: 'Sarah Johnson',
      subtitle: 'Class of 2019 • Product Manager',
      icon: 'User',
      path: '/alumni-dashboard'
    },
    {
      id: 3,
      type: 'resource',
      title: 'Career Development Guide',
      subtitle: 'Professional growth resources',
      icon: 'BookOpen',
      path: '/alumni-dashboard'
    }
  ];

  const mockResults = userRole === 'administrator' ? mockAdminResults : mockAlumniResults;

  useEffect(() => {
    if (searchQuery?.length > 0) {
      setIsLoading(true);
      const timer = setTimeout(() => {
        const filtered = mockResults?.filter(result =>
          result?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
          result?.subtitle?.toLowerCase()?.includes(searchQuery?.toLowerCase())
        );
        setSearchResults(filtered);
        setIsLoading(false);
      }, 300);

      return () => clearTimeout(timer);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery, userRole]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      setSearchQuery('');
      setSearchResults([]);
      setActiveCategory('all');
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleResultClick = (result) => {
    console.log('Navigate to:', result?.path);
    onClose();
  };

  const handleKeyDown = (e) => {
    if (e?.key === 'Escape') {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 transition-modal">
      <div className="flex items-start justify-center min-h-screen pt-16 px-4">
        <div className="w-full max-w-2xl bg-popover rounded-lg shadow-elevation-2 transition-modal">
          {/* Search Header */}
          <div className="flex items-center p-4 border-b border-border">
            <Icon name="Search" size={20} className="text-muted-foreground mr-3" />
            <input
              type="text"
              placeholder={userRole === 'administrator' ? 'Search alumni, events, data...' : 'Search events, alumni, resources...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e?.target?.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent border-none outline-none text-text-primary placeholder-muted-foreground"
              autoFocus
            />
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="ml-2"
            >
              <Icon name="X" size={20} />
            </Button>
          </div>

          {/* Categories */}
          <div className="flex items-center space-x-2 p-4 border-b border-border overflow-x-auto">
            {categories?.map((category) => (
              <button
                key={category?.id}
                onClick={() => setActiveCategory(category?.id)}
                className={`
                  flex items-center space-x-2 px-3 py-1.5 rounded-full text-sm font-medium transition-micro whitespace-nowrap
                  ${activeCategory === category?.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-text-secondary hover:bg-muted/80'
                  }
                `}
              >
                <Icon name={category?.icon} size={16} />
                <span>{category?.label}</span>
              </button>
            ))}
          </div>

          {/* Search Results */}
          <div className="max-h-96 overflow-y-auto">
            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                <span className="ml-2 text-text-secondary">Searching...</span>
              </div>
            ) : searchQuery?.length === 0 ? (
              <div className="p-8 text-center">
                <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-text-primary mb-2">
                  {userRole === 'administrator' ? 'Search Alumni Database' : 'Discover & Connect'}
                </h3>
                <p className="text-text-secondary">
                  {userRole === 'administrator' ?'Find alumni, events, data, and more across your institution' :'Search for events, fellow alumni, and resources'
                  }
                </p>
              </div>
            ) : searchResults?.length === 0 ? (
              <div className="p-8 text-center">
                <Icon name="SearchX" size={48} className="text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-text-primary mb-2">No results found</h3>
                <p className="text-text-secondary">
                  Try adjusting your search terms or browse different categories
                </p>
              </div>
            ) : (
              <div className="py-2">
                {searchResults?.map((result) => (
                  <button
                    key={result?.id}
                    onClick={() => handleResultClick(result)}
                    className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-muted transition-micro text-left"
                  >
                    <div className="w-10 h-10 bg-surface rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon name={result?.icon} size={20} className="text-text-secondary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-text-primary truncate">{result?.title}</p>
                      <p className="text-sm text-text-secondary truncate">{result?.subtitle}</p>
                    </div>
                    <Icon name="ArrowRight" size={16} className="text-muted-foreground" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Quick Actions */}
          {searchQuery?.length === 0 && (
            <div className="p-4 border-t border-border">
              <h4 className="text-sm font-medium text-text-primary mb-3">Quick Actions</h4>
              <div className="grid grid-cols-2 gap-2">
                {userRole === 'administrator' ? (
                  <>
                    <button className="flex items-center space-x-2 p-2 rounded-lg hover:bg-muted transition-micro text-left">
                      <Icon name="UserPlus" size={16} className="text-text-secondary" />
                      <span className="text-sm text-text-secondary">Add Alumni</span>
                    </button>
                    <button className="flex items-center space-x-2 p-2 rounded-lg hover:bg-muted transition-micro text-left">
                      <Icon name="CalendarPlus" size={16} className="text-text-secondary" />
                      <span className="text-sm text-text-secondary">Create Event</span>
                    </button>
                  </>
                ) : (
                  <>
                    <button className="flex items-center space-x-2 p-2 rounded-lg hover:bg-muted transition-micro text-left">
                      <Icon name="Calendar" size={16} className="text-text-secondary" />
                      <span className="text-sm text-text-secondary">Browse Events</span>
                    </button>
                    <button className="flex items-center space-x-2 p-2 rounded-lg hover:bg-muted transition-micro text-left">
                      <Icon name="Users" size={16} className="text-text-secondary" />
                      <span className="text-sm text-text-secondary">Find Alumni</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchModal;