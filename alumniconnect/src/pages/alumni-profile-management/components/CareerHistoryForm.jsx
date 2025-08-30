import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const CareerHistoryForm = ({ initialData, onSave }) => {
  const [positions, setPositions] = useState(initialData || [
    {
      id: 1,
      company: "Google Inc.",
      designation: "Senior Software Engineer",
      startDate: "2022-03",
      endDate: "",
      isCurrent: true,
      location: "Mountain View, CA",
      employmentType: "full-time",
      description: `Leading a team of 5 engineers in developing scalable web applications using React and Node.js.\nImplemented microservices architecture that improved system performance by 40%.\nMentoring junior developers and conducting technical interviews.`
    },
    {
      id: 2,
      company: "Microsoft Corporation",
      designation: "Software Engineer II",
      startDate: "2020-01",
      endDate: "2022-02",
      isCurrent: false,
      location: "Seattle, WA",
      employmentType: "full-time",
      description: `Developed and maintained Azure cloud services using C# and .NET framework.\nCollaborated with cross-functional teams to deliver high-quality software solutions.\nParticipated in code reviews and contributed to technical documentation.`
    },
    {
      id: 3,
      company: "Startup Inc.",
      designation: "Junior Software Developer",
      startDate: "2018-06",
      endDate: "2019-12",
      isCurrent: false,
      location: "San Francisco, CA",
      employmentType: "full-time",
      description: `Built responsive web applications using modern JavaScript frameworks.\nWorked closely with designers to implement pixel-perfect UI components.\nGained experience in agile development methodologies and version control systems.`
    }
  ]);

  const [editingId, setEditingId] = useState(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [errors, setErrors] = useState({});

  const employmentTypeOptions = [
    { value: 'full-time', label: 'Full-time' },
    { value: 'part-time', label: 'Part-time' },
    { value: 'contract', label: 'Contract' },
    { value: 'freelance', label: 'Freelance' },
    { value: 'internship', label: 'Internship' }
  ];

  const newPositionTemplate = {
    id: Date.now(),
    company: "",
    designation: "",
    startDate: "",
    endDate: "",
    isCurrent: false,
    location: "",
    employmentType: "full-time",
    description: ""
  };

  const handleAddNew = () => {
    setIsAddingNew(true);
    setEditingId(Date.now());
    setPositions(prev => [newPositionTemplate, ...prev]);
  };

  const handleEdit = (id) => {
    setEditingId(id);
  };

  const handleCancel = (id) => {
    if (isAddingNew) {
      setPositions(prev => prev?.filter(pos => pos?.id !== id));
      setIsAddingNew(false);
    }
    setEditingId(null);
    setErrors({});
  };

  const handleSave = (id) => {
    const position = positions?.find(pos => pos?.id === id);
    const newErrors = {};

    if (!position?.company?.trim()) {
      newErrors.company = 'Company name is required';
    }
    if (!position?.designation?.trim()) {
      newErrors.designation = 'Job title is required';
    }
    if (!position?.startDate) {
      newErrors.startDate = 'Start date is required';
    }
    if (!position?.isCurrent && !position?.endDate) {
      newErrors.endDate = 'End date is required for past positions';
    }

    if (Object.keys(newErrors)?.length > 0) {
      setErrors(newErrors);
      return;
    }

    setEditingId(null);
    setIsAddingNew(false);
    setErrors({});
    onSave(positions);
  };

  const handleDelete = (id) => {
    setPositions(prev => prev?.filter(pos => pos?.id !== id));
    onSave(positions?.filter(pos => pos?.id !== id));
  };

  const handleInputChange = (id, field, value) => {
    setPositions(prev => prev?.map(pos => 
      pos?.id === id 
        ? { 
            ...pos, 
            [field]: value,
            ...(field === 'isCurrent' && value ? { endDate: '' } : {})
          }
        : pos
    ));

    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Present';
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
  };

  const PositionCard = ({ position, isEditing }) => {
    if (isEditing) {
      return (
        <div className="bg-card rounded-lg p-6 border border-border">
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Company Name"
                type="text"
                value={position?.company}
                onChange={(e) => handleInputChange(position?.id, 'company', e?.target?.value)}
                error={errors?.company}
                required
              />
              
              <Input
                label="Job Title"
                type="text"
                value={position?.designation}
                onChange={(e) => handleInputChange(position?.id, 'designation', e?.target?.value)}
                error={errors?.designation}
                required
              />
              
              <Input
                label="Location"
                type="text"
                value={position?.location}
                onChange={(e) => handleInputChange(position?.id, 'location', e?.target?.value)}
                placeholder="City, State/Country"
              />
              
              <Select
                label="Employment Type"
                options={employmentTypeOptions}
                value={position?.employmentType}
                onChange={(value) => handleInputChange(position?.id, 'employmentType', value)}
              />
              
              <Input
                label="Start Date"
                type="month"
                value={position?.startDate}
                onChange={(e) => handleInputChange(position?.id, 'startDate', e?.target?.value)}
                error={errors?.startDate}
                required
              />
              
              {!position?.isCurrent && (
                <Input
                  label="End Date"
                  type="month"
                  value={position?.endDate}
                  onChange={(e) => handleInputChange(position?.id, 'endDate', e?.target?.value)}
                  error={errors?.endDate}
                />
              )}
            </div>
            
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id={`current-${position?.id}`}
                checked={position?.isCurrent}
                onChange={(e) => handleInputChange(position?.id, 'isCurrent', e?.target?.checked)}
                className="w-4 h-4 text-primary bg-input border-border rounded focus:ring-ring focus:ring-2"
              />
              <label htmlFor={`current-${position?.id}`} className="text-sm text-text-primary">
                This is my current position
              </label>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Job Description
              </label>
              <textarea
                value={position?.description}
                onChange={(e) => handleInputChange(position?.id, 'description', e?.target?.value)}
                placeholder="Describe your responsibilities, achievements, and key projects..."
                rows={4}
                className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none bg-input text-text-primary placeholder-muted-foreground"
              />
            </div>
            
            <div className="flex justify-end space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleCancel(position?.id)}
              >
                Cancel
              </Button>
              <Button
                size="sm"
                onClick={() => handleSave(position?.id)}
                iconName="Save"
                iconPosition="left"
              >
                Save
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="bg-card rounded-lg p-6 border border-border hover:shadow-elevation-1 transition-micro">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <h4 className="text-lg font-semibold text-text-primary">{position?.designation}</h4>
            <p className="text-primary font-medium">{position?.company}</p>
            <p className="text-sm text-text-secondary">
              {position?.location} • {position?.employmentType?.charAt(0)?.toUpperCase() + position?.employmentType?.slice(1)}
            </p>
            <p className="text-sm text-text-secondary mt-1">
              {formatDate(position?.startDate)} - {position?.isCurrent ? 'Present' : formatDate(position?.endDate)}
            </p>
          </div>
          
          <div className="flex space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleEdit(position?.id)}
            >
              <Icon name="Edit2" size={16} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleDelete(position?.id)}
            >
              <Icon name="Trash2" size={16} />
            </Button>
          </div>
        </div>
        {position?.description && (
          <div className="text-sm text-text-secondary whitespace-pre-line">
            {position?.description}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-text-primary">Career History</h3>
        <Button
          onClick={handleAddNew}
          disabled={isAddingNew}
          iconName="Plus"
          iconPosition="left"
        >
          Add Position
        </Button>
      </div>
      <div className="space-y-4">
        {positions?.map((position) => (
          <PositionCard
            key={position?.id}
            position={position}
            isEditing={editingId === position?.id}
          />
        ))}
        
        {positions?.length === 0 && (
          <div className="text-center py-12 bg-card rounded-lg border border-border">
            <Icon name="Briefcase" size={48} className="text-muted-foreground mx-auto mb-4" />
            <h4 className="text-lg font-medium text-text-primary mb-2">No career history added</h4>
            <p className="text-text-secondary mb-4">
              Add your work experience to help other alumni connect with you
            </p>
            <Button
              onClick={handleAddNew}
              iconName="Plus"
              iconPosition="left"
            >
              Add Your First Position
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CareerHistoryForm;