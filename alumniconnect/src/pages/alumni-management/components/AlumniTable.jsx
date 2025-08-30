import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const AlumniTable = ({ alumni, selectedAlumni, onSelectAlumni, onSelectAll, onSort, sortConfig, onViewDetails, onSendMessage, onEditProfile }) => {
  const [hoveredRow, setHoveredRow] = useState(null);

  const handleSort = (column) => {
    const direction = sortConfig?.column === column && sortConfig?.direction === 'asc' ? 'desc' : 'asc';
    onSort({ column, direction });
  };

  const getSortIcon = (column) => {
    if (sortConfig?.column !== column) return 'ArrowUpDown';
    return sortConfig?.direction === 'asc' ? 'ArrowUp' : 'ArrowDown';
  };

  const getEngagementBadge = (status) => {
    const badges = {
      'High': { color: 'bg-success text-success-foreground', icon: 'TrendingUp' },
      'Medium': { color: 'bg-warning text-warning-foreground', icon: 'Minus' },
      'Low': { color: 'bg-error text-error-foreground', icon: 'TrendingDown' },
      'New': { color: 'bg-accent text-accent-foreground', icon: 'Star' }
    };
    const badge = badges?.[status] || badges?.['Low'];
    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${badge?.color}`}>
        <Icon name={badge?.icon} size={12} className="mr-1" />
        {status}
      </span>
    );
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden">
      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted border-b border-border">
            <tr>
              <th className="w-12 px-4 py-3">
                <input
                  type="checkbox"
                  checked={selectedAlumni?.length === alumni?.length && alumni?.length > 0}
                  onChange={onSelectAll}
                  className="rounded border-border focus:ring-ring"
                />
              </th>
              <th className="text-left px-4 py-3 font-medium text-text-primary">
                <button
                  onClick={() => handleSort('name')}
                  className="flex items-center space-x-1 hover:text-primary transition-micro"
                >
                  <span>Name</span>
                  <Icon name={getSortIcon('name')} size={14} />
                </button>
              </th>
              <th className="text-left px-4 py-3 font-medium text-text-primary">
                <button
                  onClick={() => handleSort('graduationYear')}
                  className="flex items-center space-x-1 hover:text-primary transition-micro"
                >
                  <span>Graduation</span>
                  <Icon name={getSortIcon('graduationYear')} size={14} />
                </button>
              </th>
              <th className="text-left px-4 py-3 font-medium text-text-primary">Current Position</th>
              <th className="text-left px-4 py-3 font-medium text-text-primary">Location</th>
              <th className="text-left px-4 py-3 font-medium text-text-primary">
                <button
                  onClick={() => handleSort('engagement')}
                  className="flex items-center space-x-1 hover:text-primary transition-micro"
                >
                  <span>Engagement</span>
                  <Icon name={getSortIcon('engagement')} size={14} />
                </button>
              </th>
              <th className="text-left px-4 py-3 font-medium text-text-primary">
                <button
                  onClick={() => handleSort('lastContact')}
                  className="flex items-center space-x-1 hover:text-primary transition-micro"
                >
                  <span>Last Contact</span>
                  <Icon name={getSortIcon('lastContact')} size={14} />
                </button>
              </th>
              <th className="w-20 px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {alumni?.map((alumnus) => (
              <tr
                key={alumnus?.id}
                className="border-b border-border hover:bg-muted/50 transition-micro"
                onMouseEnter={() => setHoveredRow(alumnus?.id)}
                onMouseLeave={() => setHoveredRow(null)}
              >
                <td className="px-4 py-3">
                  <input
                    type="checkbox"
                    checked={selectedAlumni?.includes(alumnus?.id)}
                    onChange={() => onSelectAlumni(alumnus?.id)}
                    className="rounded border-border focus:ring-ring"
                  />
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center space-x-3">
                    <Image
                      src={alumnus?.avatar}
                      alt={alumnus?.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-medium text-text-primary">{alumnus?.name}</p>
                      <p className="text-sm text-text-secondary">{alumnus?.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div>
                    <p className="font-medium text-text-primary">{alumnus?.graduationYear}</p>
                    <p className="text-sm text-text-secondary">{alumnus?.department}</p>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div>
                    <p className="font-medium text-text-primary">{alumnus?.currentPosition}</p>
                    <p className="text-sm text-text-secondary">{alumnus?.company}</p>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center space-x-1">
                    <Icon name="MapPin" size={14} className="text-text-secondary" />
                    <span className="text-text-primary">{alumnus?.location}</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  {getEngagementBadge(alumnus?.engagement)}
                </td>
                <td className="px-4 py-3">
                  <span className="text-text-secondary">{formatDate(alumnus?.lastContact)}</span>
                </td>
                <td className="px-4 py-3">
                  {hoveredRow === alumnus?.id && (
                    <div className="flex items-center space-x-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onViewDetails(alumnus)}
                        className="h-8 w-8"
                      >
                        <Icon name="Eye" size={14} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onSendMessage(alumnus)}
                        className="h-8 w-8"
                      >
                        <Icon name="MessageSquare" size={14} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onEditProfile(alumnus)}
                        className="h-8 w-8"
                      >
                        <Icon name="Edit" size={14} />
                      </Button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Mobile Cards */}
      <div className="lg:hidden space-y-4 p-4">
        {alumni?.map((alumnus) => (
          <div key={alumnus?.id} className="bg-surface rounded-lg border border-border p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={selectedAlumni?.includes(alumnus?.id)}
                  onChange={() => onSelectAlumni(alumnus?.id)}
                  className="rounded border-border focus:ring-ring"
                />
                <Image
                  src={alumnus?.avatar}
                  alt={alumnus?.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="font-medium text-text-primary">{alumnus?.name}</h3>
                  <p className="text-sm text-text-secondary">{alumnus?.email}</p>
                </div>
              </div>
              {getEngagementBadge(alumnus?.engagement)}
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-xs text-text-secondary mb-1">Graduation</p>
                <p className="text-sm font-medium text-text-primary">{alumnus?.graduationYear}</p>
                <p className="text-xs text-text-secondary">{alumnus?.department}</p>
              </div>
              <div>
                <p className="text-xs text-text-secondary mb-1">Position</p>
                <p className="text-sm font-medium text-text-primary">{alumnus?.currentPosition}</p>
                <p className="text-xs text-text-secondary">{alumnus?.company}</p>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <Icon name="MapPin" size={12} className="text-text-secondary" />
                  <span className="text-xs text-text-secondary">{alumnus?.location}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Clock" size={12} className="text-text-secondary" />
                  <span className="text-xs text-text-secondary">{formatDate(alumnus?.lastContact)}</span>
                </div>
              </div>
              <div className="flex items-center space-x-1">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onViewDetails(alumnus)}
                  className="h-8 w-8"
                >
                  <Icon name="Eye" size={14} />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onSendMessage(alumnus)}
                  className="h-8 w-8"
                >
                  <Icon name="MessageSquare" size={14} />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onEditProfile(alumnus)}
                  className="h-8 w-8"
                >
                  <Icon name="Edit" size={14} />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AlumniTable;