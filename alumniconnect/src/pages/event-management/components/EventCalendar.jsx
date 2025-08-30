import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EventCalendar = ({ events, onEventClick, onCreateEvent }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0)?.getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1)?.getDay();
  };

  const getMonthName = (date) => {
    return date?.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  const navigateMonth = (direction) => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate?.setMonth(prev?.getMonth() + direction);
      return newDate;
    });
  };

  const getEventsForDate = (day) => {
    const dateStr = `${currentDate?.getFullYear()}-${String(currentDate?.getMonth() + 1)?.padStart(2, '0')}-${String(day)?.padStart(2, '0')}`;
    return events?.filter(event => {
      const eventDate = new Date(event.date);
      const eventDateStr = `${eventDate?.getFullYear()}-${String(eventDate?.getMonth() + 1)?.padStart(2, '0')}-${String(eventDate?.getDate())?.padStart(2, '0')}`;
      return eventDateStr === dateStr;
    });
  };

  const isToday = (day) => {
    const today = new Date();
    return today?.getDate() === day &&
           today?.getMonth() === currentDate?.getMonth() &&
           today?.getFullYear() === currentDate?.getFullYear();
  };

  const renderCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentDate);
    const firstDay = getFirstDayOfMonth(currentDate);
    const days = [];

    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days?.push(
        <div key={`empty-${i}`} className="h-24 bg-muted/30 border border-border"></div>
      );
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dayEvents = getEventsForDate(day);
      const isCurrentDay = isToday(day);

      days?.push(
        <div
          key={day}
          className={`h-24 border border-border bg-background hover:bg-muted/50 transition-micro cursor-pointer relative ${
            isCurrentDay ? 'bg-primary/10 border-primary' : ''
          }`}
          onClick={() => onCreateEvent && onCreateEvent(day)}
        >
          <div className={`p-1 text-sm font-medium ${
            isCurrentDay ? 'text-primary' : 'text-text-primary'
          }`}>
            {day}
          </div>
          
          <div className="px-1 space-y-1 overflow-hidden">
            {dayEvents?.slice(0, 2)?.map((event, index) => (
              <div
                key={event?.id}
                onClick={(e) => {
                  e?.stopPropagation();
                  onEventClick(event);
                }}
                className={`text-xs px-1 py-0.5 rounded truncate cursor-pointer hover:opacity-80 ${
                  event?.status === 'upcoming' ? 'bg-success/20 text-success' :
                  event?.status === 'ongoing' ? 'bg-warning/20 text-warning' :
                  event?.status === 'past' ? 'bg-muted text-muted-foreground' :
                  'bg-secondary/20 text-secondary'
                }`}
                title={event?.title}
              >
                {event?.title}
              </div>
            ))}
            
            {dayEvents?.length > 2 && (
              <div className="text-xs text-text-secondary px-1">
                +{dayEvents?.length - 2} more
              </div>
            )}
          </div>
        </div>
      );
    }

    return days;
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Calendar Header */}
      <div className="flex items-center justify-between p-4 border-b border-border bg-surface">
        <h2 className="text-lg font-semibold text-text-primary">
          {getMonthName(currentDate)}
        </h2>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigateMonth(-1)}
          >
            <Icon name="ChevronLeft" size={16} />
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentDate(new Date())}
          >
            Today
          </Button>
          
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigateMonth(1)}
          >
            <Icon name="ChevronRight" size={16} />
          </Button>
        </div>
      </div>
      {/* Days of Week Header */}
      <div className="grid grid-cols-7 bg-surface border-b border-border">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']?.map(day => (
          <div key={day} className="p-2 text-center text-sm font-medium text-text-secondary border-r border-border last:border-r-0">
            {day}
          </div>
        ))}
      </div>
      {/* Calendar Grid */}
      <div className="grid grid-cols-7">
        {renderCalendarDays()}
      </div>
      {/* Calendar Legend */}
      <div className="p-4 border-t border-border bg-surface">
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-success/20 rounded"></div>
            <span className="text-text-secondary">Upcoming</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-warning/20 rounded"></div>
            <span className="text-text-secondary">Ongoing</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-muted rounded"></div>
            <span className="text-text-secondary">Past</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-secondary/20 rounded"></div>
            <span className="text-text-secondary">Draft</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventCalendar;