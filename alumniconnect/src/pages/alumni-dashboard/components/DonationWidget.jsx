import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DonationWidget = ({ campaigns, userDonations }) => {
  const navigate = useNavigate();
  const [selectedCampaign, setSelectedCampaign] = useState(0);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })?.format(amount);
  };

  const calculateProgress = (current, goal) => {
    return Math.min((current / goal) * 100, 100);
  };

  const totalUserDonations = userDonations?.reduce((sum, donation) => sum + donation?.amount, 0);

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-text-primary flex items-center space-x-2">
          <Icon name="Heart" size={20} className="text-red-500" />
          <span>Support Your Alma Mater</span>
        </h2>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('/alumni-dashboard')}
          className="text-primary hover:text-primary/80"
        >
          Donate
        </Button>
      </div>
      {/* Active Campaign */}
      {campaigns?.length > 0 && (
        <div className="mb-6">
          <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg p-4 border border-primary/20">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-medium text-text-primary">{campaigns?.[selectedCampaign]?.title}</h3>
              <span className="text-sm text-muted-foreground">
                {campaigns?.[selectedCampaign]?.daysLeft} days left
              </span>
            </div>
            
            <p className="text-sm text-text-secondary mb-4 line-clamp-2">
              {campaigns?.[selectedCampaign]?.description}
            </p>

            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-medium text-text-primary">
                  {formatCurrency(campaigns?.[selectedCampaign]?.raised)} of {formatCurrency(campaigns?.[selectedCampaign]?.goal)}
                </span>
              </div>
              
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary rounded-full transition-all duration-500"
                  style={{ width: `${calculateProgress(campaigns?.[selectedCampaign]?.raised, campaigns?.[selectedCampaign]?.goal)}%` }}
                />
              </div>
              
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{campaigns?.[selectedCampaign]?.donors} donors</span>
                <span>{Math.round(calculateProgress(campaigns?.[selectedCampaign]?.raised, campaigns?.[selectedCampaign]?.goal))}% complete</span>
              </div>
            </div>

            <Button
              variant="default"
              size="sm"
              className="w-full mt-4"
              onClick={() => console.log('Donate to campaign:', campaigns?.[selectedCampaign]?.id)}
            >
              <Icon name="Heart" size={16} className="mr-2" />
              Donate Now
            </Button>
          </div>

          {/* Campaign Navigation */}
          {campaigns?.length > 1 && (
            <div className="flex items-center justify-center space-x-2 mt-3">
              {campaigns?.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedCampaign(index)}
                  className={`w-2 h-2 rounded-full transition-micro ${
                    index === selectedCampaign ? 'bg-primary' : 'bg-muted'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      )}
      {/* User Donation History */}
      <div className="border-t border-border pt-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-medium text-text-primary">Your Impact</h3>
          <Button
            variant="ghost"
            size="sm"
            className="text-primary hover:text-primary/80"
          >
            View History
          </Button>
        </div>

        <div className="bg-muted/50 rounded-lg p-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary mb-1">
              {formatCurrency(totalUserDonations)}
            </div>
            <p className="text-sm text-muted-foreground mb-3">Total contributed</p>
            
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <div className="text-lg font-semibold text-text-primary">
                  {userDonations?.length}
                </div>
                <p className="text-xs text-muted-foreground">Donations</p>
              </div>
              <div>
                <div className="text-lg font-semibold text-text-primary">
                  {new Date()?.getFullYear() - Math.min(...userDonations?.map(d => new Date(d.date)?.getFullYear()))}
                </div>
                <p className="text-xs text-muted-foreground">Years giving</p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Donations */}
        {userDonations?.length > 0 && (
          <div className="mt-4">
            <h4 className="text-sm font-medium text-text-primary mb-2">Recent Donations</h4>
            <div className="space-y-2">
              {userDonations?.slice(0, 3)?.map((donation) => (
                <div key={donation?.id} className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-success rounded-full"></div>
                    <span className="text-text-secondary truncate">{donation?.campaign}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="font-medium text-text-primary">
                      {formatCurrency(donation?.amount)}
                    </span>
                    <span className="text-muted-foreground">
                      {new Date(donation.date)?.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DonationWidget;