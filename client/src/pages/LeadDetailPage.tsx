import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Pencil, Trash2, Mail, Globe, Camera, UserCheck, Calendar } from 'lucide-react';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import Spinner from '../components/ui/Spinner';
import LeadForm from '../components/leads/LeadForm';
import LeadStatusBadge from '../components/leads/LeadStatusBadge';
import { leadsApi } from '../api/leads.api';
import { LeadSource } from '../types/lead.types';
import type { Lead, UpdateLeadData, CreateLeadData } from '../types/lead.types';
import { useAuth } from '../context/AuthContext';
import { formatDateTime } from '../utils/format';
import toast from 'react-hot-toast';

const sourceIcons: Record<string, React.ReactNode> = {
  [LeadSource.WEBSITE]: <Globe className="h-4 w-4" />,
  [LeadSource.INSTAGRAM]: <Camera className="h-4 w-4" />,
  [LeadSource.REFERRAL]: <UserCheck className="h-4 w-4" />,
};

const LeadDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const [lead, setLead] = useState<Lead | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchLead = async () => {
      if (!id) return;
      setIsLoading(true);
      try { const r = await leadsApi.getById(id); if (r.success) setLead(r.data); }
      catch { setError('Failed to load lead details'); }
      finally { setIsLoading(false); }
    };
    fetchLead();
  }, [id]);

  const handleEdit = async (data: CreateLeadData | UpdateLeadData) => {
    if (!lead) return;
    setIsSubmitting(true);
    try { const r = await leadsApi.update(lead._id, data as UpdateLeadData); if (r.success) { setLead(r.data); toast.success('Lead updated!'); setIsEditModalOpen(false); } }
    catch (e) { const err = e as { response?: { data?: { message?: string } } }; toast.error(err.response?.data?.message || 'Failed'); }
    finally { setIsSubmitting(false); }
  };

  const handleDelete = async () => {
    if (!lead) return;
    setIsSubmitting(true);
    try { await leadsApi.delete(lead._id); toast.success('Lead deleted!'); navigate('/dashboard'); }
    catch (e) { const err = e as { response?: { data?: { message?: string } } }; toast.error(err.response?.data?.message || 'Failed'); }
    finally { setIsSubmitting(false); }
  };

  if (isLoading) return <div className="flex justify-center py-20"><Spinner size="lg" /></div>;
  if (error || !lead) {
    return (
      <div className="card mx-auto max-w-lg text-center py-16">
        <p className="text-lg font-semibold text-surface-700 dark:text-surface-300">Lead not found</p>
        <Button variant="secondary" className="mt-4" onClick={() => navigate('/dashboard')}>Back to Dashboard</Button>
      </div>
    );
  }

  return (
    <div className="animate-fade-in mx-auto max-w-3xl space-y-6">
      <button onClick={() => navigate('/dashboard')} className="flex items-center gap-2 text-sm text-surface-500 hover:text-surface-700 transition-colors dark:text-surface-400 dark:hover:text-surface-200">
        <ArrowLeft className="h-4 w-4" /> Back to Dashboard
      </button>
      <div className="card">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 text-xl font-bold text-white shadow-lg shadow-primary-500/30">{lead.name.charAt(0).toUpperCase()}</div>
            <div><h1 className="text-2xl font-bold text-surface-900 dark:text-white">{lead.name}</h1><p className="text-sm text-surface-500 dark:text-surface-400">{lead.email}</p></div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm" onClick={() => setIsEditModalOpen(true)} icon={<Pencil className="h-4 w-4" />}>Edit</Button>
            {isAdmin && <Button variant="danger" size="sm" onClick={() => setIsDeleteModalOpen(true)} icon={<Trash2 className="h-4 w-4" />}>Delete</Button>}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-1"><p className="text-xs font-medium uppercase text-surface-400">Status</p><LeadStatusBadge status={lead.status} /></div>
          <div className="space-y-1"><p className="text-xs font-medium uppercase text-surface-400">Source</p><div className="flex items-center gap-2 text-sm text-surface-700 dark:text-surface-300">{sourceIcons[lead.source]} {lead.source}</div></div>
          <div className="space-y-1"><p className="text-xs font-medium uppercase text-surface-400">Email</p><div className="flex items-center gap-2 text-sm text-surface-700 dark:text-surface-300"><Mail className="h-4 w-4 text-surface-400" /> {lead.email}</div></div>
          <div className="space-y-1"><p className="text-xs font-medium uppercase text-surface-400">Created By</p><p className="text-sm text-surface-700 dark:text-surface-300">{lead.createdBy?.name || 'N/A'}</p></div>
          <div className="space-y-1"><p className="text-xs font-medium uppercase text-surface-400">Created At</p><div className="flex items-center gap-2 text-sm text-surface-700 dark:text-surface-300"><Calendar className="h-4 w-4 text-surface-400" /> {formatDateTime(lead.createdAt)}</div></div>
          <div className="space-y-1"><p className="text-xs font-medium uppercase text-surface-400">Last Updated</p><div className="flex items-center gap-2 text-sm text-surface-700 dark:text-surface-300"><Calendar className="h-4 w-4 text-surface-400" /> {formatDateTime(lead.updatedAt)}</div></div>
        </div>
      </div>
      <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Edit Lead">
        <LeadForm lead={lead} onSubmit={handleEdit} onCancel={() => setIsEditModalOpen(false)} isLoading={isSubmitting} />
      </Modal>
      <Modal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} title="Delete Lead" maxWidth="max-w-md">
        <div className="space-y-4">
          <p className="text-sm text-surface-600 dark:text-surface-400">Are you sure you want to delete <span className="font-semibold">{lead.name}</span>?</p>
          <div className="flex gap-3"><Button variant="danger" onClick={handleDelete} isLoading={isSubmitting}>Delete</Button><Button variant="secondary" onClick={() => setIsDeleteModalOpen(false)}>Cancel</Button></div>
        </div>
      </Modal>
    </div>
  );
};

export default LeadDetailPage;
