import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const InviteAlumniModal = ({ isOpen, onClose, onInvite }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    graduationYear: '',
    department: '',
    personalMessage: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const departmentOptions = [
    { value: '', label: 'Select Department' },
    { value: 'computer-science', label: 'Computer Science' },
    { value: 'engineering', label: 'Engineering' },
    { value: 'business', label: 'Business Administration' },
    { value: 'medicine', label: 'Medicine' },
    { value: 'law', label: 'Law' },
    { value: 'arts', label: 'Liberal Arts' },
    { value: 'sciences', label: 'Natural Sciences' },
    { value: 'education', label: 'Education' }
  ];

  const graduationYearOptions = [
    { value: '', label: 'Select Year' },
    ...Array.from({ length: 50 }, (_, i) => {
      const year = new Date()?.getFullYear() - i;
      return { value: year?.toString(), label: year?.toString() };
    })
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.name?.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData?.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData?.graduationYear) {
      newErrors.graduationYear = 'Graduation year is required';
    }
    
    if (!formData?.department) {
      newErrors.department = 'Department is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    try {
      await onInvite(formData);
      setFormData({
        name: '',
        email: '',
        graduationYear: '',
        department: '',
        personalMessage: ''
      });
      onClose();
    } catch (error) {
      console.error('Failed to send invitation:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setFormData({
      name: '',
      email: '',
      graduationYear: '',
      department: '',
      personalMessage: ''
    });
    setErrors({});
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 transition-modal">
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-md bg-popover rounded-lg shadow-elevation-2">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="UserPlus" size={20} color="white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-text-primary">Invite Alumni</h2>
                <p className="text-sm text-text-secondary">Send an invitation to join the network</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleClose}
            >
              <Icon name="X" size={20} />
            </Button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <Input
              label="Full Name"
              type="text"
              placeholder="Enter alumni's full name"
              value={formData?.name}
              onChange={(e) => handleInputChange('name', e?.target?.value)}
              error={errors?.name}
              required
            />

            <Input
              label="Email Address"
              type="email"
              placeholder="Enter email address"
              value={formData?.email}
              onChange={(e) => handleInputChange('email', e?.target?.value)}
              error={errors?.email}
              required
            />

            <Select
              label="Graduation Year"
              options={graduationYearOptions}
              value={formData?.graduationYear}
              onChange={(value) => handleInputChange('graduationYear', value)}
              error={errors?.graduationYear}
              required
            />

            <Select
              label="Department"
              options={departmentOptions}
              value={formData?.department}
              onChange={(value) => handleInputChange('department', value)}
              error={errors?.department}
              required
            />

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Personal Message (Optional)
              </label>
              <textarea
                placeholder="Add a personal message to the invitation..."
                value={formData?.personalMessage}
                onChange={(e) => handleInputChange('personalMessage', e?.target?.value)}
                rows={4}
                className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end space-x-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={handleClose}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                loading={isSubmitting}
                iconName="Send"
                iconPosition="left"
              >
                Send Invitation
              </Button>
            </div>
          </form>

          {/* Info */}
          <div className="px-6 pb-6">
            <div className="bg-muted rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Icon name="Info" size={16} className="text-accent mt-0.5" />
                <div>
                  <p className="text-sm text-text-primary font-medium mb-1">
                    How invitations work
                  </p>
                  <p className="text-xs text-text-secondary">
                    The alumni will receive an email with a unique registration link. 
                    They can use this link to create their profile and join the network.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InviteAlumniModal;