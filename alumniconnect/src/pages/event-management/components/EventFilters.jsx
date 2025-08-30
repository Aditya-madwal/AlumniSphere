import React from 'react';

import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';

const EventFilters = ({ 
  filters, 
  onFilterChange, 
  onClearFilters, 
  viewMode, 
  onViewModeChange 
}) => {
  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'upcoming', label: 'Upcoming' },
    { value: 'ongoing', label: 'Ongoing' },
    { value: 'past', label: 'Past' },
    { value: 'draft', label: 'Draft' }
  ];

  const typeOptions = [
    { value: 'all', label: 'All Types' },
    { value: 'networking', label: 'Networking' },
    { value: 'reunion', label: 'Reunion' },
    { value: 'workshop', label: 'Workshop' },
    { value: 'seminar', label: 'Seminar' },
    { value: 'social', label: 'Social' },
    { value: 'fundraising', label: 'Fundraising' }
  ];

  const sortOptions = [
    { value: 'date-asc', label: 'Date (Earliest First)' },
    { value: 'date-desc', label: 'Date (Latest First)' },
    { value: 'title-asc', label: 'Title (A-Z)' },
    { value: 'title-desc', label: 'Title (Z-A)' },
    { value: 'rsvp-desc', label: 'Most RSVPs' },
    { value: 'rsvp-asc', label: 'Least RSVPs' }
  ];

  const hasActiveFilters = filters?.status !== 'all' || 
                          filters?.type !== 'all' || 
                          filters?.search !== '' ||
                          filters?.dateFrom !== '' ||
                          filters?.dateTo !== '';

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4 flex-1">
          <div className="flex-1 min-w-0">
            <Input
              type="search"
              placeholder="Search events by title, location, or description..."
              value={filters?.search}
              onChange={(e) => onFilterChange('search', e?.target?.value)}
              className="w-full"
            />
          </div>
          
          <div className="flex gap-2">
            <Select
              options={statusOptions}
              value={filters?.status}
              onChange={(value) => onFilterChange('status', value)}
              placeholder="Status"
              className="min-w-32"
            />
            
            <Select
              options={typeOptions}
              value={filters?.type}
              onChange={(value) => onFilterChange('type', value)}
              placeholder="Type"
              className="min-w-32"
            />
          </div>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center gap-2">
          <div className="flex bg-muted rounded-lg p-1">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onViewModeChange('grid')}
              iconName="Grid3X3"
              className="px-3"
            >
              Grid
            </Button>
            <Button
              variant={viewMode === 'calendar' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onViewModeChange('calendar')}
              iconName="Calendar"
              className="px-3"
            >
              Calendar
            </Button>
          </div>
        </div>
      </div>
      {/* Advanced Filters Row */}
      <div className="flex flex-col sm:flex-row gap-4 mt-4 pt-4 border-t border-border">
        <div className="flex flex-col sm:flex-row gap-4 flex-1">
          <Input
            type="date"
            label="From Date"
            value={filters?.dateFrom}
            onChange={(e) => onFilterChange('dateFrom', e?.target?.value)}
            className="flex-1"
          />
          
          <Input
            type="date"
            label="To Date"
            value={filters?.dateTo}
            onChange={(e) => onFilterChange('dateTo', e?.target?.value)}
            className="flex-1"
          />
          
          <Select
            label="Sort By"
            options={sortOptions}
            value={filters?.sortBy}
            onChange={(value) => onFilterChange('sortBy', value)}
            className="flex-1"
          />
        </div>

        {hasActiveFilters && (
          <div className="flex items-end">
            <Button
              variant="outline"
              size="sm"
              onClick={onClearFilters}
              iconName="X"
              iconPosition="left"
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default EventFilters;