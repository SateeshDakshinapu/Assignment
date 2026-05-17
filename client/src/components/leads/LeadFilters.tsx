import React from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import Input from '../ui/Input';
import Select from '../ui/Select';
import { LeadStatus, LeadSource } from '../../types/lead.types';
import type { LeadFilters as ILeadFilters } from '../../types/lead.types';

interface LeadFiltersProps {
  filters: ILeadFilters;
  searchValue: string;
  onSearchChange: (value: string) => void;
  onFilterChange: (key: keyof ILeadFilters, value: string) => void;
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

const sortOptions = [
  { value: 'latest', label: 'Latest First' },
  { value: 'oldest', label: 'Oldest First' },
];

const LeadFiltersComponent: React.FC<LeadFiltersProps> = ({ filters, searchValue, onSearchChange, onFilterChange }) => {
  return (
    <div className="card mb-6">
      <div className="flex items-center gap-2 mb-4">
        <SlidersHorizontal className="h-4 w-4 text-surface-500" />
        <h3 className="text-sm font-semibold text-surface-700 dark:text-surface-300">Filters & Search</h3>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Input placeholder="Search by name or email..." value={searchValue} onChange={(e) => onSearchChange(e.target.value)} icon={<Search className="h-4 w-4" />} />
        <Select options={statusOptions} value={filters.status || ''} onChange={(e) => onFilterChange('status', e.target.value)} placeholder="All Statuses" />
        <Select options={sourceOptions} value={filters.source || ''} onChange={(e) => onFilterChange('source', e.target.value)} placeholder="All Sources" />
        <Select options={sortOptions} value={filters.sort || 'latest'} onChange={(e) => onFilterChange('sort', e.target.value)} placeholder="Sort By" />
      </div>
    </div>
  );
};

export default LeadFiltersComponent;
