import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const PersonalInfoForm = ({ initialData, onSave }) => {
  const [formData, setFormData] = useState({
    firstName: initialData?.firstName || "John",
    lastName: initialData?.lastName || "Smith",
    email: initialData?.email || "john.smith@email.com",
    phone: initialData?.phone || "+1 (555) 123-4567",
    dateOfBirth: initialData?.dateOfBirth || "1995-06-15",
    gender: initialData?.gender || "male",
    maritalStatus: initialData?.maritalStatus || "single",
    address: initialData?.address || "123 Main Street",
    city: initialData?.city || "San Francisco",
    state: initialData?.state || "CA",
    zipCode: initialData?.zipCode || "94102",
    country: initialData?.country || "US",
    linkedIn: initialData?.linkedIn || "https://linkedin.com/in/johnsmith",
    twitter: initialData?.twitter || "@johnsmith",
    facebook: initialData?.facebook || "facebook.com/johnsmith",
    instagram: initialData?.instagram || "@johnsmith_official",
    website: initialData?.website || "https://johnsmith.dev",
    bio: initialData?.bio || `Passionate software engineer with 5+ years of experience in full-stack development.\nSpecializing in React, Node.js, and cloud technologies.\n\nAlways eager to connect with fellow alumni and share knowledge about the tech industry.`
  });

  const [errors, setErrors] = useState({});
  const [isSaving, setIsSaving] = useState(false);

  const genderOptions = [
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' },
    { value: 'other', label: 'Other' },
    { value: 'prefer_not_to_say', label: 'Prefer not to say' }
  ];

  const maritalStatusOptions = [
    { value: 'single', label: 'Single' },
    { value: 'married', label: 'Married' },
    { value: 'divorced', label: 'Divorced' },
    { value: 'widowed', label: 'Widowed' },
    { value: 'prefer_not_to_say', label: 'Prefer not to say' }
  ];

  const countryOptions = [
    { value: 'US', label: 'United States' },
    { value: 'CA', label: 'Canada' },
    { value: 'UK', label: 'United Kingdom' },
    { value: 'AU', label: 'Australia' },
    { value: 'DE', label: 'Germany' },
    { value: 'FR', label: 'France' },
    { value: 'IN', label: 'India' },
    { value: 'JP', label: 'Japan' },
    { value: 'SG', label: 'Singapore' }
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

    if (!formData?.firstName?.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!formData?.lastName?.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (!formData?.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData?.phone?.trim()) {
      newErrors.phone = 'Phone number is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    setIsSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
      onSave(formData);
    } catch (error) {
      console.error('Error saving personal info:', error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Basic Information */}
      <div className="bg-card rounded-lg p-6 border border-border">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Basic Information</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="First Name"
            type="text"
            value={formData?.firstName}
            onChange={(e) => handleInputChange('firstName', e?.target?.value)}
            error={errors?.firstName}
            required
          />
          
          <Input
            label="Last Name"
            type="text"
            value={formData?.lastName}
            onChange={(e) => handleInputChange('lastName', e?.target?.value)}
            error={errors?.lastName}
            required
          />
          
          <Input
            label="Email Address"
            type="email"
            value={formData?.email}
            onChange={(e) => handleInputChange('email', e?.target?.value)}
            error={errors?.email}
            required
          />
          
          <Input
            label="Phone Number"
            type="tel"
            value={formData?.phone}
            onChange={(e) => handleInputChange('phone', e?.target?.value)}
            error={errors?.phone}
            required
          />
          
          <Input
            label="Date of Birth"
            type="date"
            value={formData?.dateOfBirth}
            onChange={(e) => handleInputChange('dateOfBirth', e?.target?.value)}
          />
          
          <Select
            label="Gender"
            options={genderOptions}
            value={formData?.gender}
            onChange={(value) => handleInputChange('gender', value)}
          />
          
          <Select
            label="Marital Status"
            options={maritalStatusOptions}
            value={formData?.maritalStatus}
            onChange={(value) => handleInputChange('maritalStatus', value)}
          />
        </div>
      </div>
      {/* Address Information */}
      <div className="bg-card rounded-lg p-6 border border-border">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Address Information</h3>
        
        <div className="grid grid-cols-1 gap-4">
          <Input
            label="Street Address"
            type="text"
            value={formData?.address}
            onChange={(e) => handleInputChange('address', e?.target?.value)}
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              label="City"
              type="text"
              value={formData?.city}
              onChange={(e) => handleInputChange('city', e?.target?.value)}
            />
            
            <Input
              label="State/Province"
              type="text"
              value={formData?.state}
              onChange={(e) => handleInputChange('state', e?.target?.value)}
            />
            
            <Input
              label="ZIP/Postal Code"
              type="text"
              value={formData?.zipCode}
              onChange={(e) => handleInputChange('zipCode', e?.target?.value)}
            />
          </div>
          
          <div className="md:w-1/3">
            <Select
              label="Country"
              options={countryOptions}
              value={formData?.country}
              onChange={(value) => handleInputChange('country', value)}
              searchable
            />
          </div>
        </div>
      </div>
      {/* Social Media Links */}
      <div className="bg-card rounded-lg p-6 border border-border">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Social Media & Web Presence</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="LinkedIn Profile"
            type="url"
            value={formData?.linkedIn}
            onChange={(e) => handleInputChange('linkedIn', e?.target?.value)}
            placeholder="https://linkedin.com/in/yourprofile"
          />
          
          <Input
            label="Twitter Handle"
            type="text"
            value={formData?.twitter}
            onChange={(e) => handleInputChange('twitter', e?.target?.value)}
            placeholder="@yourusername"
          />
          
          <Input
            label="Facebook Profile"
            type="url"
            value={formData?.facebook}
            onChange={(e) => handleInputChange('facebook', e?.target?.value)}
            placeholder="facebook.com/yourprofile"
          />
          
          <Input
            label="Instagram Handle"
            type="text"
            value={formData?.instagram}
            onChange={(e) => handleInputChange('instagram', e?.target?.value)}
            placeholder="@yourusername"
          />
          
          <div className="md:col-span-2">
            <Input
              label="Personal Website"
              type="url"
              value={formData?.website}
              onChange={(e) => handleInputChange('website', e?.target?.value)}
              placeholder="https://yourwebsite.com"
            />
          </div>
        </div>
      </div>
      {/* Bio Section */}
      <div className="bg-card rounded-lg p-6 border border-border">
        <h3 className="text-lg font-semibold text-text-primary mb-4">About Me</h3>
        
        <div className="space-y-2">
          <label className="block text-sm font-medium text-text-primary">
            Personal Bio
          </label>
          <textarea
            value={formData?.bio}
            onChange={(e) => handleInputChange('bio', e?.target?.value)}
            placeholder="Tell other alumni about yourself, your interests, and your professional journey..."
            rows={6}
            className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none bg-input text-text-primary placeholder-muted-foreground"
          />
          <p className="text-xs text-text-secondary">
            {formData?.bio?.length}/500 characters
          </p>
        </div>
      </div>
      {/* Save Button */}
      <div className="flex justify-end">
        <Button
          onClick={handleSave}
          loading={isSaving}
          iconName="Save"
          iconPosition="left"
        >
          Save Changes
        </Button>
      </div>
    </div>
  );
};

export default PersonalInfoForm;