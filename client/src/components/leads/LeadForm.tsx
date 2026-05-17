import React, { useState, useEffect } from 'react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Select from '../ui/Select';
import { LeadStatus, LeadSource } from '../../types/lead.types';
import type { Lead, CreateLeadData, UpdateLeadData } from '../../types/lead.types';

interface LeadFormProps {
  lead?: Lead | null;
  onSubmit: (data: CreateLeadData | UpdateLeadData) => Promise<void>;
  onCancel: () => void;
  isLoading?: boolean;
}

const statusOptions = [
  { value: LeadStatus.NEW, label: 'New' },
  { value: LeadStatus.CONTACTED, label: 'Contacted' },
  { value: LeadStatus.QUALIFIED, label: 'Qualified' },
  { value: LeadStatus.LOST, label: 'Lost' },
];

const sourceOptions = [
  { value: LeadSource.WEBSITE, label: 'Website' },
  { value: LeadSource.INSTAGRAM, label: 'Instagram' },
  { value: LeadSource.REFERRAL, label: 'Referral' },
];

const LeadForm: React.FC<LeadFormProps> = ({ lead, onSubmit, onCancel, isLoading = false }) => {
  const [formData, setFormData] = useState({ name: '', email: '', status: LeadStatus.NEW as string, source: '' as string });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (lead) setFormData({ name: lead.name, email: lead.email, status: lead.status, source: lead.source });
  }, [lead]);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    else if (formData.name.trim().length < 2) newErrors.name = 'Name must be at least 2 characters';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(formData.email)) newErrors.email = 'Please enter a valid email';
    if (!formData.source) newErrors.source = 'Source is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    await onSubmit({ name: formData.name.trim(), email: formData.email.trim().toLowerCase(), status: formData.status as LeadStatus, source: formData.source as LeadSource });
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Input label="Full Name" placeholder="Enter lead name" value={formData.name} onChange={(e) => handleChange('name', e.target.value)} error={errors.name} required />
      <Input label="Email Address" type="email" placeholder="Enter email address" value={formData.email} onChange={(e) => handleChange('email', e.target.value)} error={errors.email} required />
      <Select label="Status" options={statusOptions} value={formData.status} onChange={(e) => handleChange('status', e.target.value)} placeholder="Select status" />
      <Select label="Source" options={sourceOptions} value={formData.source} onChange={(e) => handleChange('source', e.target.value)} error={errors.source} placeholder="Select source" />
      <div className="flex items-center gap-3 pt-2">
        <Button type="submit" isLoading={isLoading}>{lead ? 'Update Lead' : 'Create Lead'}</Button>
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
      </div>
    </form>
  );
};

export default LeadForm;
