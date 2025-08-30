import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import AlumniTable from './components/AlumniTable';
import FilterBar from './components/FilterBar';
import AlumniStats from './components/AlumniStats';
import BulkActions from './components/BulkActions';
import AlumniDetailsModal from './components/AlumniDetailsModal';
import InviteAlumniModal from './components/InviteAlumniModal';
import ExportModal from './components/ExportModal';
import RecentActivity from './components/RecentActivity';

const AlumniManagement = () => {
  const navigate = useNavigate();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [selectedAlumni, setSelectedAlumni] = useState([]);
  const [filters, setFilters] = useState({
    search: '',
    graduationYear: '',
    department: '',
    location: '',
    engagement: ''
  });
  const [sortConfig, setSortConfig] = useState({ column: 'name', direction: 'asc' });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [selectedAlumnus, setSelectedAlumnus] = useState(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

  // Mock data
  const mockAlumni = [
    {
      id: 1,
      name: "Sarah Johnson",
      email: "sarah.johnson@email.com",
      phone: "+1 (555) 123-4567",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      graduationYear: "2020",
      department: "Computer Science",
      degree: "Bachelor of Science",
      gpa: "3.8",
      currentPosition: "Senior Software Engineer",
      company: "Google",
      industry: "Technology",
      experience: 4,
      location: "San Francisco, CA",
      address: "123 Tech Street, San Francisco, CA 94105",
      timezone: "PST",
      engagement: "High",
      lastContact: "2024-08-25T10:30:00Z",
      eventsAttended: 8,
      totalDonations: 2500,
      referrals: 3,
      socialLinks: {
        linkedin: "https://linkedin.com/in/sarahjohnson",
        twitter: "https://twitter.com/sarahjohnson",
        website: "https://sarahjohnson.dev"
      },
      recentActivity: [
        {
          description: "Attended Tech Alumni Meetup",
          date: "2024-08-20T18:00:00Z"
        },
        {
          description: "Updated profile information",
          date: "2024-08-15T14:30:00Z"
        }
      ]
    },
    {
      id: 2,
      name: "Michael Chen",
      email: "michael.chen@email.com",
      phone: "+1 (555) 234-5678",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      graduationYear: "2019",
      department: "Business Administration",
      degree: "Master of Business Administration",
      gpa: "3.9",
      currentPosition: "Product Manager",
      company: "Microsoft",
      industry: "Technology",
      experience: 5,
      location: "Seattle, WA",
      address: "456 Business Ave, Seattle, WA 98101",
      timezone: "PST",
      engagement: "Medium",
      lastContact: "2024-08-20T15:45:00Z",
      eventsAttended: 5,
      totalDonations: 1000,
      referrals: 2,
      socialLinks: {
        linkedin: "https://linkedin.com/in/michaelchen"
      },
      recentActivity: [
        {
          description: "Donated to scholarship fund",
          date: "2024-08-18T12:00:00Z"
        }
      ]
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      email: "emily.rodriguez@email.com",
      phone: "+1 (555) 345-6789",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      graduationYear: "2021",
      department: "Engineering",
      degree: "Bachelor of Engineering",
      gpa: "3.7",
      currentPosition: "Design Engineer",
      company: "Tesla",
      industry: "Automotive",
      experience: 3,
      location: "Austin, TX",
      address: "789 Innovation Blvd, Austin, TX 78701",
      timezone: "CST",
      engagement: "High",
      lastContact: "2024-08-28T09:15:00Z",
      eventsAttended: 12,
      totalDonations: 5000,
      referrals: 5,
      socialLinks: {
        linkedin: "https://linkedin.com/in/emilyrodriguez",
        website: "https://emilyrodriguez.com"
      },
      recentActivity: [
        {
          description: "Registered for Annual Gala",
          date: "2024-08-27T16:20:00Z"
        }
      ]
    },
    {
      id: 4,
      name: "David Thompson",
      email: "david.thompson@email.com",
      phone: "+1 (555) 456-7890",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      graduationYear: "2018",
      department: "Medicine",
      degree: "Doctor of Medicine",
      gpa: "3.9",
      currentPosition: "Resident Physician",
      company: "Mayo Clinic",
      industry: "Healthcare",
      experience: 6,
      location: "Rochester, MN",
      address: "321 Medical Center Dr, Rochester, MN 55901",
      timezone: "CST",
      engagement: "Low",
      lastContact: "2024-07-15T11:30:00Z",
      eventsAttended: 2,
      totalDonations: 0,
      referrals: 0,
      socialLinks: {
        linkedin: "https://linkedin.com/in/davidthompson"
      },
      recentActivity: []
    },
    {
      id: 5,
      name: "Jessica Wang",
      email: "jessica.wang@email.com",
      phone: "+1 (555) 567-8901",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
      graduationYear: "2022",
      department: "Arts",
      degree: "Bachelor of Fine Arts",
      gpa: "3.6",
      currentPosition: "UX Designer",
      company: "Adobe",
      industry: "Design",
      experience: 2,
      location: "San Jose, CA",
      address: "654 Creative Way, San Jose, CA 95110",
      timezone: "PST",
      engagement: "New",
      lastContact: "2024-08-29T08:00:00Z",
      eventsAttended: 1,
      totalDonations: 250,
      referrals: 1,
      socialLinks: {
        linkedin: "https://linkedin.com/in/jessicawang",
        website: "https://jessicawang.design"
      },
      recentActivity: [
        {
          description: "Completed profile setup",
          date: "2024-08-29T08:00:00Z"
        }
      ]
    }
  ];

  const mockStats = {
    total: 1247,
    active: 892,
    recent: 156,
    engagementRate: 71.5
  };

  const mockRecentActivity = [
    {
      id: 1,
      type: 'registration',
      title: 'New Alumni Registration',
      description: 'Jessica Wang completed her profile setup',
      timestamp: '2024-08-29T08:00:00Z',
      user: {
        name: 'Jessica Wang',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face'
      }
    },
    {
      id: 2,
      type: 'event_attendance',
      title: 'Event Registration',
      description: 'Emily Rodriguez registered for Annual Gala',
      timestamp: '2024-08-27T16:20:00Z',
      user: {
        name: 'Emily Rodriguez',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
      }
    },
    {
      id: 3,
      type: 'donation',
      title: 'Donation Received',
      description: 'Michael Chen donated to scholarship fund',
      timestamp: '2024-08-18T12:00:00Z',
      user: {
        name: 'Michael Chen',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
      }
    }
  ];

  // Filter and sort alumni
  const getFilteredAlumni = () => {
    let filtered = [...mockAlumni];

    // Apply search filter
    if (filters?.search) {
      const searchTerm = filters?.search?.toLowerCase();
      filtered = filtered?.filter(alumnus =>
        alumnus?.name?.toLowerCase()?.includes(searchTerm) ||
        alumnus?.email?.toLowerCase()?.includes(searchTerm) ||
        alumnus?.company?.toLowerCase()?.includes(searchTerm) ||
        alumnus?.currentPosition?.toLowerCase()?.includes(searchTerm)
      );
    }

    // Apply other filters
    if (filters?.graduationYear) {
      filtered = filtered?.filter(alumnus => alumnus?.graduationYear === filters?.graduationYear);
    }
    if (filters?.department) {
      filtered = filtered?.filter(alumnus => 
        alumnus?.department?.toLowerCase()?.replace(/\s+/g, '-') === filters?.department
      );
    }
    if (filters?.engagement) {
      filtered = filtered?.filter(alumnus => 
        alumnus?.engagement?.toLowerCase() === filters?.engagement
      );
    }

    // Apply sorting
    filtered?.sort((a, b) => {
      let aValue = a?.[sortConfig?.column];
      let bValue = b?.[sortConfig?.column];

      if (sortConfig?.column === 'lastContact') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      }

      if (aValue < bValue) return sortConfig?.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig?.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  };

  const filteredAlumni = getFilteredAlumni();
  const totalPages = Math.ceil(filteredAlumni?.length / itemsPerPage);
  const paginatedAlumni = filteredAlumni?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Get active filters for display
  const getActiveFilters = () => {
    const active = [];
    Object.entries(filters)?.forEach(([key, value]) => {
      if (value && key !== 'search') {
        active?.push({ key, value });
      }
    });
    return active;
  };

  // Event handlers
  const handleSelectAlumni = (id) => {
    setSelectedAlumni(prev =>
      prev?.includes(id)
        ? prev?.filter(alumniId => alumniId !== id)
        : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    setSelectedAlumni(
      selectedAlumni?.length === paginatedAlumni?.length
        ? []
        : paginatedAlumni?.map(alumnus => alumnus?.id)
    );
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setFilters({
      search: '',
      graduationYear: '',
      department: '',
      location: '',
      engagement: ''
    });
    setCurrentPage(1);
  };

  const handleRemoveFilter = (filterKey) => {
    setFilters(prev => ({ ...prev, [filterKey]: '' }));
    setCurrentPage(1);
  };

  const handleSort = (config) => {
    setSortConfig(config);
  };

  const handleViewDetails = (alumnus) => {
    setSelectedAlumnus(alumnus);
    setIsDetailsModalOpen(true);
  };

  const handleSendMessage = (alumnus) => {
    navigate('/messaging-system', { state: { recipient: alumnus } });
  };

  const handleEditProfile = (alumnus) => {
    navigate('/alumni-profile-management', { state: { alumnus } });
  };

  const handleInviteAlumni = async (inviteData) => {
    console.log('Sending invitation:', inviteData);
    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 1000));
  };

  const handleBulkAction = async (action) => {
    console.log('Executing bulk action:', action, 'for alumni:', selectedAlumni);
    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setSelectedAlumni([]);
  };

  const handleExport = async (exportConfig) => {
    console.log('Exporting data:', exportConfig);
    // Mock export functionality
    await new Promise(resolve => setTimeout(resolve, 2000));
  };

  const handleClearSelection = () => {
    setSelectedAlumni([]);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header
        userRole="administrator"
        isCollapsed={isSidebarCollapsed}
        onToggleSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
      />
      <Sidebar
        userRole="administrator"
        isCollapsed={isSidebarCollapsed}
        isOpen={isMobileSidebarOpen}
        onClose={() => setIsMobileSidebarOpen(false)}
      />
      <main className={`
        pt-16 pb-20 lg:pb-6 transition-all duration-300 ease-in-out
        ${isSidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64'}
      `}>
        <div className="p-4 lg:p-6">
          {/* Page Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-text-primary mb-2">
                Alumni Management
              </h1>
              <p className="text-text-secondary">
                Manage your institution's alumni database and engagement
              </p>
            </div>
            <div className="flex items-center space-x-3 mt-4 lg:mt-0">
              <Button
                variant="outline"
                onClick={() => setIsExportModalOpen(true)}
                iconName="Download"
                iconPosition="left"
              >
                Export
              </Button>
              <Button
                onClick={() => setIsInviteModalOpen(true)}
                iconName="UserPlus"
                iconPosition="left"
              >
                Invite Alumni
              </Button>
            </div>
          </div>

          {/* Stats */}
          <AlumniStats stats={mockStats} />

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
            {/* Main Content */}
            <div className="xl:col-span-3 space-y-6">
              {/* Filters */}
              <FilterBar
                filters={filters}
                onFilterChange={handleFilterChange}
                onClearFilters={handleClearFilters}
                activeFilters={getActiveFilters()}
                onRemoveFilter={handleRemoveFilter}
              />

              {/* Results Summary */}
              <div className="flex items-center justify-between">
                <p className="text-sm text-text-secondary">
                  Showing {paginatedAlumni?.length} of {filteredAlumni?.length} alumni
                  {selectedAlumni?.length > 0 && (
                    <span className="ml-2 text-primary">
                      ({selectedAlumni?.length} selected)
                    </span>
                  )}
                </p>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                    className="hidden lg:flex"
                  >
                    <Icon name={isSidebarCollapsed ? "PanelLeftOpen" : "PanelLeftClose"} size={20} />
                  </Button>
                </div>
              </div>

              {/* Alumni Table */}
              <AlumniTable
                alumni={paginatedAlumni}
                selectedAlumni={selectedAlumni}
                onSelectAlumni={handleSelectAlumni}
                onSelectAll={handleSelectAll}
                onSort={handleSort}
                sortConfig={sortConfig}
                onViewDetails={handleViewDetails}
                onSendMessage={handleSendMessage}
                onEditProfile={handleEditProfile}
              />

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between">
                  <p className="text-sm text-text-secondary">
                    Page {currentPage} of {totalPages}
                  </p>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                      disabled={currentPage === 1}
                      iconName="ChevronLeft"
                      iconPosition="left"
                    >
                      Previous
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                      disabled={currentPage === totalPages}
                      iconName="ChevronRight"
                      iconPosition="right"
                    >
                      Next
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="xl:col-span-1">
              <RecentActivity activities={mockRecentActivity} />
            </div>
          </div>
        </div>
      </main>
      {/* Bulk Actions */}
      <BulkActions
        selectedCount={selectedAlumni?.length}
        onBulkAction={handleBulkAction}
        onClearSelection={handleClearSelection}
      />
      {/* Modals */}
      <AlumniDetailsModal
        alumnus={selectedAlumnus}
        isOpen={isDetailsModalOpen}
        onClose={() => setIsDetailsModalOpen(false)}
        onSendMessage={handleSendMessage}
        onEditProfile={handleEditProfile}
      />
      <InviteAlumniModal
        isOpen={isInviteModalOpen}
        onClose={() => setIsInviteModalOpen(false)}
        onInvite={handleInviteAlumni}
      />
      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        onExport={handleExport}
        selectedCount={selectedAlumni?.length}
      />
    </div>
  );
};

export default AlumniManagement;