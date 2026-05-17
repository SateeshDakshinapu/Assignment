import React, { useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Download, Users, UserPlus, UserCheck, UserX, RefreshCw, AlertCircle } from 'lucide-react';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import Pagination from '../components/ui/Pagination';
import LeadTable from '../components/leads/LeadTable';
import LeadFilters from '../components/leads/LeadFilters';
import LeadForm from '../components/leads/LeadForm';
import useLeads from '../hooks/useLeads';
import useDebounce from '../hooks/useDebounce';
import { leadsApi } from '../api/leads.api';
import { exportToCSV } from '../utils/csv';
import { LeadStatus } from '../types/lead.types';
import type { Lead, LeadFilters as ILeadFilters, CreateLeadData, UpdateLeadData } from '../types/lead.types';
import toast from 'react-hot-toast';

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState('');
  const [filters, setFilters] = useState<ILeadFilters>({ status: '', source: '', sort: 'latest', page: 1, limit: 10 });
  const debouncedSearch = useDebounce(searchValue, 500);
  const activeFilters = useMemo(() => ({ ...filters, search: debouncedSearch || undefined }), [filters, debouncedSearch]);
  const { leads, pagination, isLoading, error, refetch } = useLeads(activeFilters);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const handleFilterChange = useCallback((key: keyof ILeadFilters, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value, page: key !== 'page' ? 1 : prev.page }));
  }, []);
  const handlePageChange = useCallback((page: number) => { setFilters((prev) => ({ ...prev, page })); }, []);

  const handleCreateLead = async (data: CreateLeadData | UpdateLeadData) => {
    setIsSubmitting(true);
    try { await leadsApi.create(data as CreateLeadData); toast.success('Lead created!'); setIsCreateModalOpen(false); refetch(); }
    catch (e) { const err = e as { response?: { data?: { message?: string } } }; toast.error(err.response?.data?.message || 'Failed'); }
    finally { setIsSubmitting(false); }
  };

  const handleEditLead = async (data: CreateLeadData | UpdateLeadData) => {
    if (!selectedLead) return;
    setIsSubmitting(true);
    try { await leadsApi.update(selectedLead._id, data as UpdateLeadData); toast.success('Lead updated!'); setIsEditModalOpen(false); setSelectedLead(null); refetch(); }
    catch (e) { const err = e as { response?: { data?: { message?: string } } }; toast.error(err.response?.data?.message || 'Failed'); }
    finally { setIsSubmitting(false); }
  };

  const handleDeleteLead = async () => {
    if (!selectedLead) return;
    setIsSubmitting(true);
    try { await leadsApi.delete(selectedLead._id); toast.success('Lead deleted!'); setIsDeleteModalOpen(false); setSelectedLead(null); refetch(); }
    catch (e) { const err = e as { response?: { data?: { message?: string } } }; toast.error(err.response?.data?.message || 'Failed'); }
    finally { setIsSubmitting(false); }
  };

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const response = await leadsApi.exportAll({ status: filters.status || undefined, source: filters.source || undefined, search: debouncedSearch || undefined, sort: filters.sort });
      if (response.success && response.data.length > 0) { exportToCSV(response.data); toast.success(`Exported ${response.data.length} leads`); }
      else { toast.error('No leads to export'); }
    } catch { toast.error('Export failed'); } finally { setIsExporting(false); }
  };

  const stats = useMemo(() => [
    { label: 'Total Leads', value: pagination?.total || 0, icon: Users, color: '#6366f1', bg: 'bg-primary-50 dark:bg-primary-500/10' },
    { label: 'New', value: leads.filter((l) => l.status === LeadStatus.NEW).length, icon: UserPlus, color: '#3b82f6', bg: 'bg-blue-50 dark:bg-blue-500/10' },
    { label: 'Qualified', value: leads.filter((l) => l.status === LeadStatus.QUALIFIED).length, icon: UserCheck, color: '#10b981', bg: 'bg-emerald-50 dark:bg-emerald-500/10' },
    { label: 'Lost', value: leads.filter((l) => l.status === LeadStatus.LOST).length, icon: UserX, color: '#f43f5e', bg: 'bg-rose-50 dark:bg-rose-500/10' },
  ], [leads, pagination]);

  return (
    <div className="animate-fade-in space-y-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="card flex items-center gap-4">
            <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${s.bg}`}>
              <s.icon className="h-6 w-6" style={{ color: s.color }} />
            </div>
            <div>
              <p className="text-2xl font-bold text-surface-900 dark:text-white">{s.value}</p>
              <p className="text-xs font-medium text-surface-500 dark:text-surface-400">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-surface-900 dark:text-white">Leads Management</h1>
          <p className="text-sm text-surface-500 dark:text-surface-400">{pagination ? `${pagination.total} leads total` : 'Loading...'}</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" size="sm" onClick={handleExport} isLoading={isExporting} icon={<Download className="h-4 w-4" />}>Export CSV</Button>
          <Button size="sm" onClick={() => setIsCreateModalOpen(true)} icon={<Plus className="h-4 w-4" />}>Add Lead</Button>
        </div>
      </div>

      <LeadFilters filters={filters} searchValue={searchValue} onSearchChange={setSearchValue} onFilterChange={handleFilterChange} />

      {error && (
        <div className="card flex items-center gap-4 border-red-200 bg-red-50 dark:border-red-500/20 dark:bg-red-500/10">
          <AlertCircle className="h-5 w-5 text-red-500" />
          <div className="flex-1"><p className="text-sm font-medium text-red-800 dark:text-red-400">Failed to load leads</p></div>
          <Button variant="secondary" size="sm" onClick={refetch} icon={<RefreshCw className="h-3.5 w-3.5" />}>Retry</Button>
        </div>
      )}

      <LeadTable leads={leads} isLoading={isLoading} onView={(l) => navigate(`/leads/${l._id}`)} onEdit={(l) => { setSelectedLead(l); setIsEditModalOpen(true); }} onDelete={(l) => { setSelectedLead(l); setIsDeleteModalOpen(true); }} />
      {pagination && <Pagination pagination={pagination} onPageChange={handlePageChange} />}

      <Modal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} title="Create New Lead">
        <LeadForm onSubmit={handleCreateLead} onCancel={() => setIsCreateModalOpen(false)} isLoading={isSubmitting} />
      </Modal>
      <Modal isOpen={isEditModalOpen} onClose={() => { setIsEditModalOpen(false); setSelectedLead(null); }} title="Edit Lead">
        <LeadForm lead={selectedLead} onSubmit={handleEditLead} onCancel={() => { setIsEditModalOpen(false); setSelectedLead(null); }} isLoading={isSubmitting} />
      </Modal>
      <Modal isOpen={isDeleteModalOpen} onClose={() => { setIsDeleteModalOpen(false); setSelectedLead(null); }} title="Delete Lead" maxWidth="max-w-md">
        <div className="space-y-4">
          <p className="text-sm text-surface-600 dark:text-surface-400">Are you sure you want to delete <span className="font-semibold text-surface-900 dark:text-white">{selectedLead?.name}</span>?</p>
          <div className="flex gap-3">
            <Button variant="danger" onClick={handleDeleteLead} isLoading={isSubmitting}>Delete</Button>
            <Button variant="secondary" onClick={() => { setIsDeleteModalOpen(false); setSelectedLead(null); }}>Cancel</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default DashboardPage;
