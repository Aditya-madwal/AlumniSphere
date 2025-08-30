import React from 'react';
import QuickActionCard from './QuickActionCard';

const QuickActionsPanel = () => {
  const quickActions = [
    {
      title: "Invite Alumni",
      description: "Send invitation links to new alumni to join the network",
      icon: "UserPlus",
      color: "primary",
      buttonText: "Send Invites",
      onClick: () => console.log('Navigate to invite alumni')
    },
    {
      title: "Create Event",
      description: "Organize networking events, reunions, and workshops",
      icon: "CalendarPlus",
      color: "success",
      buttonText: "New Event",
      onClick: () => console.log('Navigate to create event')
    },
    {
      title: "Poll Availability",
      description: "Survey alumni for event planning and feedback collection",
      icon: "BarChart3",
      color: "accent",
      buttonText: "Create Poll",
      onClick: () => console.log('Navigate to create poll')
    }
  ];

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold text-text-primary mb-2">Quick Actions</h3>
        <p className="text-sm text-text-secondary">Streamline your alumni management tasks</p>
      </div>
      <div className="space-y-4">
        {quickActions?.map((action, index) => (
          <QuickActionCard
            key={index}
            title={action?.title}
            description={action?.description}
            icon={action?.icon}
            color={action?.color}
            buttonText={action?.buttonText}
            onClick={action?.onClick}
          />
        ))}
      </div>
    </div>
  );
};

export default QuickActionsPanel;