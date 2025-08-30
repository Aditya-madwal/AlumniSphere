import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const ExportModal = ({ isOpen, onClose, onExport, selectedCount }) => {
  const [exportConfig, setExportConfig] = useState({
    format: 'csv',
    scope: 'selected',
    fields: {
      basicInfo: true,
      contactInfo: true,
      education: true,
      employment: true,
      engagement: false,
      socialMedia: false
    },
    filters: {
      graduationYear: '',
      department: '',
      engagement: ''
    }
  });
  const [isExporting, setIsExporting] = useState(false);

  const formatOptions = [
    { value: 'csv', label: 'CSV (Comma Separated Values)' },
    { value: 'xlsx', label: 'Excel Spreadsheet (.xlsx)' },
    { value: 'pdf', label: 'PDF Report' },
    { value: 'json', label: 'JSON Data' }
  ];

  const scopeOptions = [
    { value: 'selected', label: `Selected Alumni (${selectedCount})` },
    { value: 'all', label: 'All Alumni' },
    { value: 'filtered', label: 'Current Filtered Results' }
  ];

  const handleFieldChange = (field, checked) => {
    setExportConfig(prev => ({
      ...prev,
      fields: { ...prev?.fields, [field]: checked }
    }));
  };

  const handleExport = async () => {
    setIsExporting(true);
    try {
      await onExport(exportConfig);
      onClose();
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const getSelectedFieldsCount = () => {
    return Object.values(exportConfig?.fields)?.filter(Boolean)?.length;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 transition-modal">
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-lg bg-popover rounded-lg shadow-elevation-2 max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="Download" size={20} color="white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-text-primary">Export Alumni Data</h2>
                <p className="text-sm text-text-secondary">Choose format and fields to export</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
            >
              <Icon name="X" size={20} />
            </Button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Export Format */}
            <div>
              <Select
                label="Export Format"
                description="Choose the file format for your export"
                options={formatOptions}
                value={exportConfig?.format}
                onChange={(value) => setExportConfig(prev => ({ ...prev, format: value }))}
              />
            </div>

            {/* Export Scope */}
            <div>
              <Select
                label="Export Scope"
                description="Choose which alumni to include"
                options={scopeOptions}
                value={exportConfig?.scope}
                onChange={(value) => setExportConfig(prev => ({ ...prev, scope: value }))}
              />
            </div>

            {/* Data Fields */}
            <div>
              <h3 className="text-sm font-medium text-text-primary mb-3">
                Data Fields ({getSelectedFieldsCount()} selected)
              </h3>
              <div className="space-y-3 bg-surface rounded-lg p-4">
                <Checkbox
                  label="Basic Information"
                  description="Name, ID, registration date"
                  checked={exportConfig?.fields?.basicInfo}
                  onChange={(e) => handleFieldChange('basicInfo', e?.target?.checked)}
                />
                <Checkbox
                  label="Contact Information"
                  description="Email, phone, address"
                  checked={exportConfig?.fields?.contactInfo}
                  onChange={(e) => handleFieldChange('contactInfo', e?.target?.checked)}
                />
                <Checkbox
                  label="Education Details"
                  description="Graduation year, department, degree"
                  checked={exportConfig?.fields?.education}
                  onChange={(e) => handleFieldChange('education', e?.target?.checked)}
                />
                <Checkbox
                  label="Employment Information"
                  description="Current position, company, industry"
                  checked={exportConfig?.fields?.employment}
                  onChange={(e) => handleFieldChange('employment', e?.target?.checked)}
                />
                <Checkbox
                  label="Engagement Data"
                  description="Activity level, events attended, donations"
                  checked={exportConfig?.fields?.engagement}
                  onChange={(e) => handleFieldChange('engagement', e?.target?.checked)}
                />
                <Checkbox
                  label="Social Media Links"
                  description="LinkedIn, Twitter, personal websites"
                  checked={exportConfig?.fields?.socialMedia}
                  onChange={(e) => handleFieldChange('socialMedia', e?.target?.checked)}
                />
              </div>
            </div>

            {/* Export Preview */}
            <div className="bg-muted rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="FileText" size={16} className="text-primary" />
                <h4 className="font-medium text-text-primary">Export Preview</h4>
              </div>
              <div className="text-sm text-text-secondary space-y-1">
                <p>Format: {formatOptions?.find(f => f?.value === exportConfig?.format)?.label}</p>
                <p>Records: {exportConfig?.scope === 'selected' ? selectedCount : 'All matching'}</p>
                <p>Fields: {getSelectedFieldsCount()} data categories</p>
                <p>Estimated size: ~{Math.ceil((selectedCount || 100) * getSelectedFieldsCount() * 0.1)}KB</p>
              </div>
            </div>

            {/* Privacy Notice */}
            <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Icon name="Shield" size={16} className="text-warning mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-text-primary mb-1">
                    Privacy & Data Protection
                  </p>
                  <p className="text-xs text-text-secondary">
                    Exported data contains personal information. Please ensure compliance with 
                    privacy policies and data protection regulations when sharing or storing this data.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between p-6 border-t border-border">
            <Button
              variant="outline"
              onClick={onClose}
              disabled={isExporting}
            >
              Cancel
            </Button>
            <Button
              onClick={handleExport}
              loading={isExporting}
              disabled={getSelectedFieldsCount() === 0}
              iconName="Download"
              iconPosition="left"
            >
              Export Data
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportModal;