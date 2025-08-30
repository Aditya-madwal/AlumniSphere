import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActionCard = ({ title, description, icon, color = 'primary', onClick, buttonText }) => {
  const getColorClasses = (colorType) => {
    const colors = {
      primary: 'bg-primary/5 border-primary/20',
      success: 'bg-success/5 border-success/20',
      warning: 'bg-warning/5 border-warning/20',
      accent: 'bg-accent/5 border-accent/20'
    };
    return colors?.[colorType] || colors?.primary;
  };

  const getIconColor = (colorType) => {
    const colors = {
      primary: 'text-primary',
      success: 'text-success',
      warning: 'text-warning',
      accent: 'text-accent'
    };
    return colors?.[colorType] || colors?.primary;
  };

  return (
    <div className={`border rounded-lg p-6 hover:shadow-elevation-1 transition-micro ${getColorClasses(color)}`}>
      <div className="flex items-start space-x-4">
        <div className={`w-12 h-12 rounded-lg bg-background flex items-center justify-center ${getIconColor(color)}`}>
          <Icon name={icon} size={24} />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-text-primary mb-2">{title}</h3>
          <p className="text-sm text-text-secondary mb-4">{description}</p>
          <Button
            variant="default"
            size="sm"
            onClick={onClick}
            iconName="Plus"
            iconPosition="left"
            className="w-full"
          >
            {buttonText}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default QuickActionCard;