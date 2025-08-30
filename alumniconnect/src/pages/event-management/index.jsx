import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import EventCard from './components/EventCard';
import EventFilters from './components/EventFilters';
import EventCalendar from './components/EventCalendar';
import CreateEventModal from './components/CreateEventModal';
import EventDetailsModal from './components/EventDetailsModal';

const EventManagement = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [filters, setFilters] = useState({
    search: '',
    status: 'all',
    type: 'all',
    dateFrom: '',
    dateTo: '',
    sortBy: 'date-asc'
  });

  const [events, setEvents] = useState([
    {
      id: 1,
      title: 'Annual Alumni Gala 2024',
      description: 'Join us for an elegant evening celebrating our alumni achievements and fostering new connections. This prestigious event features dinner, awards ceremony, and networking opportunities.',
      date: '2024-12-15T19:00:00Z',
      location: 'Grand Ballroom, University Hotel',
      type: 'reunion',
      status: 'upcoming',
      maxAttendees: 200,
      rsvpCount: 150,
      messageCount: 12,
      viewCount: 450,
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      title: 'Tech Industry Networking Meetup',
      description: 'Connect with fellow alumni working in technology. Share experiences, discuss industry trends, and explore collaboration opportunities in the tech sector.',
      date: '2024-11-20T18:30:00Z',
      location: 'Innovation Hub, Downtown Campus',
      type: 'networking',
      status: 'upcoming',
      maxAttendees: 80,
      rsvpCount: 65,
      messageCount: 8,
      viewCount: 320,
      image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=400&h=300&fit=crop'
    },
    {
      id: 3,
      title: 'Career Development Workshop',
      description: 'Professional development session focusing on leadership skills, career advancement strategies, and personal branding for alumni at all career stages.',
      date: '2024-11-10T14:00:00Z',
      location: 'Conference Center, Main Campus',
      type: 'workshop',
      status: 'upcoming',
      maxAttendees: 50,
      rsvpCount: 42,
      messageCount: 5,
      viewCount: 180,
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop'
    },
    {
      id: 4,
      title: 'Class of 2019 Reunion',
      description: 'Five-year reunion celebration for the Class of 2019. Reconnect with classmates, share memories, and celebrate achievements since graduation.',
      date: '2024-10-15T17:00:00Z',
      location: 'Alumni Center Courtyard',
      type: 'reunion',
      status: 'past',
      maxAttendees: 120,
      rsvpCount: 95,
      messageCount: 25,
      viewCount: 280,
      image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=400&h=300&fit=crop'
    },
    {
      id: 5,
      title: 'Entrepreneurship Seminar',
      description: 'Learn from successful alumni entrepreneurs about starting and scaling businesses. Includes panel discussions and Q&A sessions.',
      date: '2024-12-05T10:00:00Z',
      location: 'Business School Auditorium',
      type: 'seminar',
      status: 'draft',
      maxAttendees: 100,
      rsvpCount: 0,
      messageCount: 0,
      viewCount: 45,
      image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&h=300&fit=crop'
    },
    {
      id: 6,
      title: 'Holiday Social Gathering',
      description: 'Casual holiday celebration for alumni and their families. Features refreshments, entertainment, and a relaxed atmosphere for socializing.',
      date: '2024-12-20T16:00:00Z',
      location: 'Student Union Building',
      type: 'social',
      status: 'upcoming',
      maxAttendees: 150,
      rsvpCount: 78,
      messageCount: 15,
      viewCount: 220,
      image: 'https://images.unsplash.com/photo-1482575832494-771f74bf6857?w=400&h=300&fit=crop'
    }
  ]);

  const handleToggleSidebar = () => {
    if (window.innerWidth >= 1024) {
      setSidebarCollapsed(!sidebarCollapsed);
    } else {
      setSidebarOpen(!sidebarOpen);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleClearFilters = () => {
    setFilters({
      search: '',
      status: 'all',
      type: 'all',
      dateFrom: '',
      dateTo: '',
      sortBy: 'date-asc'
    });
  };

  const handleCreateEvent = (newEvent) => {
    setEvents(prev => [newEvent, ...prev]);
  };

  const handleEditEvent = (event) => {
    setSelectedEvent(event);
    setShowCreateModal(true);
  };

  const handleViewAttendees = (event) => {
    setSelectedEvent(event);
    setShowDetailsModal(true);
  };

  const handleDeleteEvent = (event) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      setEvents(prev => prev?.filter(e => e?.id !== event?.id));
    }
  };

  const handleEventClick = (event) => {
    setSelectedEvent(event);
    setShowDetailsModal(true);
  };

  const getFilteredEvents = () => {
    let filtered = [...events];

    // Search filter
    if (filters?.search) {
      const searchTerm = filters?.search?.toLowerCase();
      filtered = filtered?.filter(event =>
        event?.title?.toLowerCase()?.includes(searchTerm) ||
        event?.description?.toLowerCase()?.includes(searchTerm) ||
        event?.location?.toLowerCase()?.includes(searchTerm)
      );
    }

    // Status filter
    if (filters?.status !== 'all') {
      filtered = filtered?.filter(event => event?.status === filters?.status);
    }

    // Type filter
    if (filters?.type !== 'all') {
      filtered = filtered?.filter(event => event?.type === filters?.type);
    }

    // Date range filter
    if (filters?.dateFrom) {
      filtered = filtered?.filter(event => new Date(event.date) >= new Date(filters.dateFrom));
    }
    if (filters?.dateTo) {
      filtered = filtered?.filter(event => new Date(event.date) <= new Date(filters.dateTo));
    }

    // Sort
    filtered?.sort((a, b) => {
      switch (filters?.sortBy) {
        case 'date-asc':
          return new Date(a.date) - new Date(b.date);
        case 'date-desc':
          return new Date(b.date) - new Date(a.date);
        case 'title-asc':
          return a?.title?.localeCompare(b?.title);
        case 'title-desc':
          return b?.title?.localeCompare(a?.title);
        case 'rsvp-desc':
          return b?.rsvpCount - a?.rsvpCount;
        case 'rsvp-asc':
          return a?.rsvpCount - b?.rsvpCount;
        default:
          return 0;
      }
    });

    return filtered;
  };

  const filteredEvents = getFilteredEvents();

  const getEventStats = () => {
    const total = events?.length;
    const upcoming = events?.filter(e => e?.status === 'upcoming')?.length;
    const past = events?.filter(e => e?.status === 'past')?.length;
    const draft = events?.filter(e => e?.status === 'draft')?.length;
    const totalRSVPs = events?.reduce((sum, e) => sum + e?.rsvpCount, 0);

    return { total, upcoming, past, draft, totalRSVPs };
  };

  const stats = getEventStats();

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setSidebarOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header
        userRole="administrator"
        isCollapsed={sidebarCollapsed}
        onToggleSidebar={handleToggleSidebar}
      />
      <Sidebar
        userRole="administrator"
        isCollapsed={sidebarCollapsed}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <main className={`pt-16 pb-20 lg:pb-8 transition-all duration-300 ${
        sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64'
      }`}>
        <div className="p-4 lg:p-8">
          {/* Page Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-text-primary mb-2">Event Management</h1>
              <p className="text-text-secondary">
                Create, manage, and track alumni events with comprehensive RSVP and communication tools
              </p>
            </div>
            
            <div className="flex items-center space-x-3 mt-4 lg:mt-0">
              <Button
                variant="outline"
                iconName="Download"
                iconPosition="left"
              >
                Export Events
              </Button>
              <Button
                onClick={() => setShowCreateModal(true)}
                iconName="Plus"
                iconPosition="left"
              >
                Create New Event
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
            <div className="bg-card border border-border rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-secondary">Total Events</p>
                  <p className="text-2xl font-bold text-text-primary">{stats?.total}</p>
                </div>
                <Icon name="Calendar" size={24} className="text-primary" />
              </div>
            </div>
            
            <div className="bg-card border border-border rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-secondary">Upcoming</p>
                  <p className="text-2xl font-bold text-success">{stats?.upcoming}</p>
                </div>
                <Icon name="Clock" size={24} className="text-success" />
              </div>
            </div>
            
            <div className="bg-card border border-border rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-secondary">Past Events</p>
                  <p className="text-2xl font-bold text-muted-foreground">{stats?.past}</p>
                </div>
                <Icon name="CheckCircle" size={24} className="text-muted-foreground" />
              </div>
            </div>
            
            <div className="bg-card border border-border rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-secondary">Drafts</p>
                  <p className="text-2xl font-bold text-warning">{stats?.draft}</p>
                </div>
                <Icon name="FileText" size={24} className="text-warning" />
              </div>
            </div>
            
            <div className="bg-card border border-border rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-secondary">Total RSVPs</p>
                  <p className="text-2xl font-bold text-accent">{stats?.totalRSVPs}</p>
                </div>
                <Icon name="Users" size={24} className="text-accent" />
              </div>
            </div>
          </div>

          {/* Filters */}
          <EventFilters
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
          />

          {/* Content */}
          {viewMode === 'grid' ? (
            <div>
              {filteredEvents?.length === 0 ? (
                <div className="bg-card border border-border rounded-lg p-12 text-center">
                  <Icon name="Calendar" size={48} className="text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-text-primary mb-2">No events found</h3>
                  <p className="text-text-secondary mb-6">
                    {filters?.search || filters?.status !== 'all' || filters?.type !== 'all' ?'Try adjusting your filters to see more events' :'Get started by creating your first event'
                    }
                  </p>
                  <Button
                    onClick={() => setShowCreateModal(true)}
                    iconName="Plus"
                    iconPosition="left"
                  >
                    Create New Event
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredEvents?.map((event) => (
                    <EventCard
                      key={event?.id}
                      event={event}
                      onEdit={handleEditEvent}
                      onViewAttendees={handleViewAttendees}
                      onDelete={handleDeleteEvent}
                    />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <EventCalendar
              events={filteredEvents}
              onEventClick={handleEventClick}
              onCreateEvent={(day) => setShowCreateModal(true)}
            />
          )}
        </div>
      </main>
      {/* Modals */}
      <CreateEventModal
        isOpen={showCreateModal}
        onClose={() => {
          setShowCreateModal(false);
          setSelectedEvent(null);
        }}
        onCreateEvent={handleCreateEvent}
      />
      <EventDetailsModal
        isOpen={showDetailsModal}
        onClose={() => {
          setShowDetailsModal(false);
          setSelectedEvent(null);
        }}
        event={selectedEvent}
        onEdit={handleEditEvent}
        onDelete={handleDeleteEvent}
      />
    </div>
  );
};

export default EventManagement;