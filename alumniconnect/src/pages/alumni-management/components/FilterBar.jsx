import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';

const FilterBar = ({ filters, onFilterChange, onClearFilters, activeFilters, onRemoveFilter }) => {
  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(false);

  const graduationYearOptions = [
    { value: '', label: 'All Years' },
    { value: '2024', label: '2024' },
    { value: '2023', label: '2023' },
    { value: '2022', label: '2022' },
    { value: '2021', label: '2021' },
    { value: '2020', label: '2020' },
    { value: '2019', label: '2019' },
    { value: '2018', label: '2018' },
    { value: '2017', label: '2017' },
    { value: '2016', label: '2016' },
    { value: '2015', label: '2015' },
    { value: 'before-2015', label: 'Before 2015' }
  ];

  const departmentOptions = [
    { value: '', label: 'All Departments' },
    { value: 'computer-science', label: 'Computer Science' },
    { value: 'engineering', label: 'Engineering' },
    { value: 'business', label: 'Business Administration' },
    { value: 'medicine', label: 'Medicine' },
    { value: 'law', label: 'Law' },
    { value: 'arts', label: 'Liberal Arts' },
    { value: 'sciences', label: 'Natural Sciences' },
    { value: 'education', label: 'Education' }
  ];

  const locationOptions = [
    { value: '', label: 'All Locations' },
    { value: 'north-america', label: 'North America' },
    { value: 'europe', label: 'Europe' },
    { value: 'asia', label: 'Asia' },
    { value: 'australia', label: 'Australia' },
    { value: 'south-america', label: 'South America' },
    { value: 'africa', label: 'Africa' }
  ];

  const engagementOptions = [
    { value: '', label: 'All Engagement Levels' },
    { value: 'high', label: 'High Engagement' },
    { value: 'medium', label: 'Medium Engagement' },
    { value: 'low', label: 'Low Engagement' },
    { value: 'new', label: 'New Alumni' }
  ];

  const handleFilterChange = (key, value) => {
    onFilterChange({ ...filters, [key]: value });
  };

  const getFilterLabel = (key, value) => {
    const optionMaps = {
      graduationYear: graduationYearOptions,
      department: departmentOptions,
      location: locationOptions,
      engagement: engagementOptions
    };
    
    const options = optionMaps?.[key];
    const option = options?.find(opt => opt?.value === value);
    return option?.label || value;
  };

  const FilterChip = ({ filterKey, value, label }) => (
    <div className="inline-flex items-center bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
      <span>{label}</span>
      <button
        onClick={() => onRemoveFilter(filterKey)}
        className="ml-2 hover:bg-primary/20 rounded-full p-0.5 transition-micro"
      >
        <Icon name="X" size={12} />
      </button>
    </div>
  );

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      {/* Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center gap-4 mb-4">
        <div className="flex-1">
          <Input
            type="search"
            placeholder="Search alumni by name, email, company, or position..."
            value={filters?.search || ''}
            onChange={(e) => handleFilterChange('search', e?.target?.value)}
            className="w-full"
          />
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            onClick={() => setIsFilterPanelOpen(!isFilterPanelOpen)}
            className="lg:hidden"
            iconName="Filter"
            iconPosition="left"
          >
            Filters
          </Button>
          <Button
            variant="outline"
            onClick={onClearFilters}
            iconName="X"
            iconPosition="left"
          >
            Clear All
          </Button>
        </div>
      </div>
      {/* Desktop Filters */}
      <div className="hidden lg:grid lg:grid-cols-4 gap-4 mb-4">
        <Select
          placeholder="Graduation Year"
          options={graduationYearOptions}
          value={filters?.graduationYear || ''}
          onChange={(value) => handleFilterChange('graduationYear', value)}
        />
        <Select
          placeholder="Department"
          options={departmentOptions}
          value={filters?.department || ''}
          onChange={(value) => handleFilterChange('department', value)}
        />
        <Select
          placeholder="Location"
          options={locationOptions}
          value={filters?.location || ''}
          onChange={(value) => handleFilterChange('location', value)}
        />
        <Select
          placeholder="Engagement Level"
          options={engagementOptions}
          value={filters?.engagement || ''}
          onChange={(value) => handleFilterChange('engagement', value)}
        />
      </div>
      {/* Mobile Filter Panel */}
      {isFilterPanelOpen && (
        <div className="lg:hidden space-y-4 mb-4 p-4 bg-muted rounded-lg">
          <Select
            label="Graduation Year"
            options={graduationYearOptions}
            value={filters?.graduationYear || ''}
            onChange={(value) => handleFilterChange('graduationYear', value)}
          />
          <Select
            label="Department"
            options={departmentOptions}
            value={filters?.department || ''}
            onChange={(value) => handleFilterChange('department', value)}
          />
          <Select
            label="Location"
            options={locationOptions}
            value={filters?.location || ''}
            onChange={(value) => handleFilterChange('location', value)}
          />
          <Select
            label="Engagement Level"
            options={engagementOptions}
            value={filters?.engagement || ''}
            onChange={(value) => handleFilterChange('engagement', value)}
          />
        </div>
      )}
      {/* Active Filters */}
      {activeFilters?.length > 0 && (
        <div className="flex flex-wrap gap-2">
          <span className="text-sm text-text-secondary mr-2">Active filters:</span>
          {activeFilters?.map(({ key, value }) => (
            <FilterChip
              key={key}
              filterKey={key}
              value={value}
              label={getFilterLabel(key, value)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default FilterBar;