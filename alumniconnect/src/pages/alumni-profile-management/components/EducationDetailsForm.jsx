import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const EducationDetailsForm = ({ initialData, onSave }) => {
  const [educationEntries, setEducationEntries] = useState(initialData || [
    {
      id: 1,
      institution: "Stanford University",
      degree: "Master of Science",
      fieldOfStudy: "Computer Science",
      startYear: "2016",
      endYear: "2018",
      gpa: "3.8",
      activities: `Member of Computer Science Graduate Student Association\nTutor for undergraduate algorithms course\nParticipated in hackathons and coding competitions`,
      honors: "Dean's List, Outstanding Graduate Student Award"
    },
    {
      id: 2,
      institution: "University of California, Berkeley",
      degree: "Bachelor of Science",
      fieldOfStudy: "Electrical Engineering and Computer Sciences",
      startYear: "2012",
      endYear: "2016",
      gpa: "3.6",
      activities: `President of IEEE Student Branch\nVolunteer tutor for underrepresented students\nMember of Eta Kappa Nu honor society`,
      honors: "Magna Cum Laude, Outstanding Senior Project Award"
    }
  ]);

  const [editingId, setEditingId] = useState(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [errors, setErrors] = useState({});

  const degreeOptions = [
    { value: 'high-school', label: 'High School Diploma' },
    { value: 'associate', label: 'Associate Degree' },
    { value: 'bachelor', label: 'Bachelor of Science' },
    { value: 'bachelor-arts', label: 'Bachelor of Arts' },
    { value: 'master', label: 'Master of Science' },
    { value: 'master-arts', label: 'Master of Arts' },
    { value: 'mba', label: 'Master of Business Administration' },
    { value: 'phd', label: 'Doctor of Philosophy' },
    { value: 'jd', label: 'Juris Doctor' },
    { value: 'md', label: 'Doctor of Medicine' },
    { value: 'other', label: 'Other' }
  ];

  const currentYear = new Date()?.getFullYear();
  const yearOptions = Array.from({ length: 50 }, (_, i) => {
    const year = currentYear - i;
    return { value: year?.toString(), label: year?.toString() };
  });

  const newEducationTemplate = {
    id: Date.now(),
    institution: "",
    degree: "",
    fieldOfStudy: "",
    startYear: "",
    endYear: "",
    gpa: "",
    activities: "",
    honors: ""
  };

  const handleAddNew = () => {
    setIsAddingNew(true);
    setEditingId(Date.now());
    setEducationEntries(prev => [newEducationTemplate, ...prev]);
  };

  const handleEdit = (id) => {
    setEditingId(id);
  };

  const handleCancel = (id) => {
    if (isAddingNew) {
      setEducationEntries(prev => prev?.filter(entry => entry?.id !== id));
      setIsAddingNew(false);
    }
    setEditingId(null);
    setErrors({});
  };

  const handleSave = (id) => {
    const entry = educationEntries?.find(edu => edu?.id === id);
    const newErrors = {};

    if (!entry?.institution?.trim()) {
      newErrors.institution = 'Institution name is required';
    }
    if (!entry?.degree?.trim()) {
      newErrors.degree = 'Degree is required';
    }
    if (!entry?.fieldOfStudy?.trim()) {
      newErrors.fieldOfStudy = 'Field of study is required';
    }
    if (!entry?.startYear) {
      newErrors.startYear = 'Start year is required';
    }
    if (!entry?.endYear) {
      newErrors.endYear = 'End year is required';
    }
    if (entry?.startYear && entry?.endYear && parseInt(entry?.startYear) > parseInt(entry?.endYear)) {
      newErrors.endYear = 'End year must be after start year';
    }

    if (Object.keys(newErrors)?.length > 0) {
      setErrors(newErrors);
      return;
    }

    setEditingId(null);
    setIsAddingNew(false);
    setErrors({});
    onSave(educationEntries);
  };

  const handleDelete = (id) => {
    setEducationEntries(prev => prev?.filter(entry => entry?.id !== id));
    onSave(educationEntries?.filter(entry => entry?.id !== id));
  };

  const handleInputChange = (id, field, value) => {
    setEducationEntries(prev => prev?.map(entry => 
      entry?.id === id ? { ...entry, [field]: value } : entry
    ));

    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const EducationCard = ({ entry, isEditing }) => {
    if (isEditing) {
      return (
        <div className="bg-card rounded-lg p-6 border border-border">
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Institution Name"
                type="text"
                value={entry?.institution}
                onChange={(e) => handleInputChange(entry?.id, 'institution', e?.target?.value)}
                error={errors?.institution}
                required
              />
              
              <Select
                label="Degree"
                options={degreeOptions}
                value={entry?.degree}
                onChange={(value) => handleInputChange(entry?.id, 'degree', value)}
                error={errors?.degree}
                required
                searchable
              />
              
              <div className="md:col-span-2">
                <Input
                  label="Field of Study"
                  type="text"
                  value={entry?.fieldOfStudy}
                  onChange={(e) => handleInputChange(entry?.id, 'fieldOfStudy', e?.target?.value)}
                  error={errors?.fieldOfStudy}
                  placeholder="e.g., Computer Science, Business Administration"
                  required
                />
              </div>
              
              <Select
                label="Start Year"
                options={yearOptions}
                value={entry?.startYear}
                onChange={(value) => handleInputChange(entry?.id, 'startYear', value)}
                error={errors?.startYear}
                required
                searchable
              />
              
              <Select
                label="End Year"
                options={yearOptions}
                value={entry?.endYear}
                onChange={(value) => handleInputChange(entry?.id, 'endYear', value)}
                error={errors?.endYear}
                required
                searchable
              />
              
              <Input
                label="GPA (Optional)"
                type="text"
                value={entry?.gpa}
                onChange={(e) => handleInputChange(entry?.id, 'gpa', e?.target?.value)}
                placeholder="e.g., 3.8"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Activities & Societies
              </label>
              <textarea
                value={entry?.activities}
                onChange={(e) => handleInputChange(entry?.id, 'activities', e?.target?.value)}
                placeholder="List your extracurricular activities, clubs, organizations..."
                rows={3}
                className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none bg-input text-text-primary placeholder-muted-foreground"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Honors & Awards
              </label>
              <textarea
                value={entry?.honors}
                onChange={(e) => handleInputChange(entry?.id, 'honors', e?.target?.value)}
                placeholder="List any academic honors, awards, or recognitions..."
                rows={2}
                className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none bg-input text-text-primary placeholder-muted-foreground"
              />
            </div>
            
            <div className="flex justify-end space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleCancel(entry?.id)}
              >
                Cancel
              </Button>
              <Button
                size="sm"
                onClick={() => handleSave(entry?.id)}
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
            <h4 className="text-lg font-semibold text-text-primary">{entry?.degree}</h4>
            <p className="text-primary font-medium">{entry?.institution}</p>
            <p className="text-sm text-text-secondary">{entry?.fieldOfStudy}</p>
            <p className="text-sm text-text-secondary mt-1">
              {entry?.startYear} - {entry?.endYear}
              {entry?.gpa && ` • GPA: ${entry?.gpa}`}
            </p>
          </div>
          
          <div className="flex space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleEdit(entry?.id)}
            >
              <Icon name="Edit2" size={16} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleDelete(entry?.id)}
            >
              <Icon name="Trash2" size={16} />
            </Button>
          </div>
        </div>
        {entry?.activities && (
          <div className="mb-3">
            <h5 className="text-sm font-medium text-text-primary mb-1">Activities & Societies</h5>
            <p className="text-sm text-text-secondary whitespace-pre-line">{entry?.activities}</p>
          </div>
        )}
        {entry?.honors && (
          <div>
            <h5 className="text-sm font-medium text-text-primary mb-1">Honors & Awards</h5>
            <p className="text-sm text-text-secondary">{entry?.honors}</p>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-text-primary">Education Details</h3>
        <Button
          onClick={handleAddNew}
          disabled={isAddingNew}
          iconName="Plus"
          iconPosition="left"
        >
          Add Education
        </Button>
      </div>
      <div className="space-y-4">
        {educationEntries?.map((entry) => (
          <EducationCard
            key={entry?.id}
            entry={entry}
            isEditing={editingId === entry?.id}
          />
        ))}
        
        {educationEntries?.length === 0 && (
          <div className="text-center py-12 bg-card rounded-lg border border-border">
            <Icon name="GraduationCap" size={48} className="text-muted-foreground mx-auto mb-4" />
            <h4 className="text-lg font-medium text-text-primary mb-2">No education details added</h4>
            <p className="text-text-secondary mb-4">
              Add your educational background to complete your profile
            </p>
            <Button
              onClick={handleAddNew}
              iconName="Plus"
              iconPosition="left"
            >
              Add Your Education
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default EducationDetailsForm;