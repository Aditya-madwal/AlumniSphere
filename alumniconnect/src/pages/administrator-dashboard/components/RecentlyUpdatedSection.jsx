import React, { useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import AlumniProfileCard from './AlumniProfileCard';

const RecentlyUpdatedSection = () => {
  const scrollContainerRef = useRef(null);

  const recentlyUpdatedAlumni = [
    {
      id: 1,
      name: "Sarah Johnson",
      position: "Senior Software Engineer",
      company: "Google",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      status: "Recently Updated",
      lastUpdated: "2 hours ago",
      graduationYear: "2019",
      location: "San Francisco, CA",
      eventsAttended: 12,
      isOnline: true
    },
    {
      id: 2,
      name: "Michael Chen",
      position: "Product Manager",
      company: "Microsoft",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      status: "New Registration",
      lastUpdated: "5 hours ago",
      graduationYear: "2020",
      location: "Seattle, WA",
      eventsAttended: 3,
      isOnline: false
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      position: "Marketing Director",
      company: "Adobe",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      status: "Profile Complete",
      lastUpdated: "1 day ago",
      graduationYear: "2018",
      location: "Austin, TX",
      eventsAttended: 18,
      isOnline: true
    },
    {
      id: 4,
      name: "David Park",
      position: "Data Scientist",
      company: "Netflix",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      status: "Recently Updated",
      lastUpdated: "2 days ago",
      graduationYear: "2021",
      location: "Los Angeles, CA",
      eventsAttended: 7,
      isOnline: false
    },
    {
      id: 5,
      name: "Jessica Williams",
      position: "UX Designer",
      company: "Airbnb",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
      status: "New Registration",
      lastUpdated: "3 days ago",
      graduationYear: "2022",
      location: "New York, NY",
      eventsAttended: 2,
      isOnline: true
    }
  ];

  const scrollLeft = () => {
    if (scrollContainerRef?.current) {
      scrollContainerRef?.current?.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef?.current) {
      scrollContainerRef?.current?.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">Recently Updated Alumni</h3>
          <p className="text-sm text-text-secondary">Latest profile updates and new registrations</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="icon"
            onClick={scrollLeft}
            className="w-8 h-8"
          >
            <Icon name="ChevronLeft" size={16} />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={scrollRight}
            className="w-8 h-8"
          >
            <Icon name="ChevronRight" size={16} />
          </Button>
        </div>
      </div>
      <div 
        ref={scrollContainerRef}
        className="flex space-x-4 overflow-x-auto scrollbar-hide pb-2"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {recentlyUpdatedAlumni?.map((alumni) => (
          <AlumniProfileCard key={alumni?.id} alumni={alumni} />
        ))}
      </div>
      <div className="flex justify-center mt-6">
        <Button variant="outline" size="sm">
          View All Alumni
          <Icon name="ArrowRight" size={16} className="ml-2" />
        </Button>
      </div>
    </div>
  );
};

export default RecentlyUpdatedSection;