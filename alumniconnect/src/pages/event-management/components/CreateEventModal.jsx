import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const CreateEventModal = ({ isOpen, onClose, onCreateEvent }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    type: 'networking',
    maxAttendees: '',
    image: '',
    isPublic: true,
    requiresApproval: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const eventTypes = [
    { value: 'networking', label: 'Networking Event' },
    { value: 'reunion', label: 'Alumni Reunion' },
    { value: 'workshop', label: 'Workshop' },
    { value: 'seminar', label: 'Seminar' },
    { value: 'social', label: 'Social Gathering' },
    { value: 'fundraising', label: 'Fundraising Event' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.title?.trim()) {
      newErrors.title = 'Event title is required';
    }

    if (!formData?.description?.trim()) {
      newErrors.description = 'Event description is required';
    }

    if (!formData?.date) {
      newErrors.date = 'Event date is required';
    }

    if (!formData?.time) {
      newErrors.time = 'Event time is required';
    }

    if (!formData?.location?.trim()) {
      newErrors.location = 'Event location is required';
    }

    if (!formData?.maxAttendees || formData?.maxAttendees < 1) {
      newErrors.maxAttendees = 'Maximum attendees must be at least 1';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      const newEvent = {
        id: Date.now(),
        ...formData,
        date: `${formData?.date}T${formData?.time}`,
        status: 'upcoming',
        rsvpCount: 0,
        messageCount: 0,
        viewCount: 0,
        createdAt: new Date()?.toISOString(),
        image: formData?.image || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop'
      };

      onCreateEvent(newEvent);
      onClose();
      
      // Reset form
      setFormData({
        title: '',
        description: '',
        date: '',
        time: '',
        location: '',
        type: 'networking',
        maxAttendees: '',
        image: '',
        isPublic: true,
        requiresApproval: false
      });
    } catch (error) {
      console.error('Error creating event:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-popover rounded-lg shadow-elevation-2 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-text-primary">Create New Event</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
          >
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <Input
                label="Event Title"
                type="text"
                placeholder="Enter event title"
                value={formData?.title}
                onChange={(e) => handleInputChange('title', e?.target?.value)}
                error={errors?.title}
                required
              />
            </div>

            <div className="md:col-span-2">
              <Input
                label="Description"
                type="text"
                placeholder="Describe your event"
                value={formData?.description}
                onChange={(e) => handleInputChange('description', e?.target?.value)}
                error={errors?.description}
                required
              />
            </div>

            <Input
              label="Event Date"
              type="date"
              value={formData?.date}
              onChange={(e) => handleInputChange('date', e?.target?.value)}
              error={errors?.date}
              required
            />

            <Input
              label="Event Time"
              type="time"
              value={formData?.time}
              onChange={(e) => handleInputChange('time', e?.target?.value)}
              error={errors?.time}
              required
            />

            <div className="md:col-span-2">
              <Input
                label="Location"
                type="text"
                placeholder="Enter event location"
                value={formData?.location}
                onChange={(e) => handleInputChange('location', e?.target?.value)}
                error={errors?.location}
                required
              />
            </div>

            <Select
              label="Event Type"
              options={eventTypes}
              value={formData?.type}
              onChange={(value) => handleInputChange('type', value)}
              required
            />

            <Input
              label="Maximum Attendees"
              type="number"
              placeholder="Enter max attendees"
              value={formData?.maxAttendees}
              onChange={(e) => handleInputChange('maxAttendees', e?.target?.value)}
              error={errors?.maxAttendees}
              min="1"
              required
            />

            <div className="md:col-span-2">
              <Input
                label="Event Image URL (Optional)"
                type="url"
                placeholder="https://example.com/image.jpg"
                value={formData?.image}
                onChange={(e) => handleInputChange('image', e?.target?.value)}
              />
            </div>
          </div>

          {/* Additional Options */}
          <div className="space-y-4 pt-4 border-t border-border">
            <h3 className="font-medium text-text-primary">Event Settings</h3>
            
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="isPublic"
                checked={formData?.isPublic}
                onChange={(e) => handleInputChange('isPublic', e?.target?.checked)}
                className="rounded border-border"
              />
              <label htmlFor="isPublic" className="text-sm text-text-primary">
                Make this event public (visible to all alumni)
              </label>
            </div>

            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="requiresApproval"
                checked={formData?.requiresApproval}
                onChange={(e) => handleInputChange('requiresApproval', e?.target?.checked)}
                className="rounded border-border"
              />
              <label htmlFor="requiresApproval" className="text-sm text-text-primary">
                Require approval for RSVPs
              </label>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end space-x-3 pt-6 border-t border-border">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              loading={isSubmitting}
              iconName="Plus"
              iconPosition="left"
            >
              Create Event
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateEventModal;