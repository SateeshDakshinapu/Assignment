import React from 'react';
import { Eye, Pencil, Trash2, Globe, Camera, UserCheck } from 'lucide-react';
import { LeadSource } from '../../types/lead.types';
import type { Lead } from '../../types/lead.types';
import LeadStatusBadge from './LeadStatusBadge';
import { formatDate } from '../../utils/format';
import { useAuth } from '../../context/AuthContext';

interface LeadTableProps {
  leads: Lead[];
  onView: (lead: Lead) => void;
  onEdit: (lead: Lead) => void;
  onDelete: (lead: Lead) => void;
  isLoading?: boolean;
}

const sourceIcons: Record<string, React.ReactNode> = {
  [LeadSource.WEBSITE]: <Globe className="h-3.5 w-3.5" />,
  [LeadSource.INSTAGRAM]: <Camera className="h-3.5 w-3.5" />,
  [LeadSource.REFERRAL]: <UserCheck className="h-3.5 w-3.5" />,
};

const LeadTable: React.FC<LeadTableProps> = ({ leads, onView, onEdit, onDelete, isLoading }) => {
  const { isAdmin } = useAuth();

  if (isLoading) {
    return (
      <div className="card overflow-hidden">
        <div className="space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="skeleton h-10 w-10 rounded-full" />
              <div className="flex-1 space-y-2"><div className="skeleton h-4 w-1/3" /><div className="skeleton h-3 w-1/4" /></div>
              <div className="skeleton h-6 w-20 rounded-full" />
              <div className="skeleton h-8 w-24 rounded-lg" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (leads.length === 0) {
    return (
      <div className="card flex flex-col items-center justify-center py-16">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-surface-100 dark:bg-surface-800">
          <UserCheck className="h-8 w-8 text-surface-400" />
        </div>
        <h3 className="text-lg font-semibold text-surface-700 dark:text-surface-300">No leads found</h3>
        <p className="mt-1 text-sm text-surface-500 dark:text-surface-400">Try adjusting your filters or create a new lead.</p>
      </div>
    );
  }

  return (
    <div className="card overflow-hidden p-0">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-surface-200/60 bg-surface-50/50 dark:border-surface-700/60 dark:bg-surface-800/50">
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-surface-500 dark:text-surface-400">Lead</th>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-surface-500 dark:text-surface-400">Status</th>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-surface-500 dark:text-surface-400">Source</th>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-surface-500 dark:text-surface-400">Created</th>
              <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-surface-500 dark:text-surface-400">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-100 dark:divide-surface-800">
            {leads.map((lead) => (
              <tr key={lead._id} className="transition-colors hover:bg-surface-50/80 dark:hover:bg-surface-800/50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary-400 to-primary-600 text-sm font-bold text-white shadow-sm">
                      {lead.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-surface-900 dark:text-white">{lead.name}</p>
                      <p className="text-xs text-surface-500 dark:text-surface-400">{lead.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4"><LeadStatusBadge status={lead.status} /></td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1.5 text-sm text-surface-600 dark:text-surface-400">{sourceIcons[lead.source]} {lead.source}</div>
                </td>
                <td className="px-6 py-4"><span className="text-sm text-surface-500 dark:text-surface-400">{formatDate(lead.createdAt)}</span></td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-1">
                    <button onClick={() => onView(lead)} className="rounded-lg p-2 text-surface-400 transition-colors hover:bg-primary-50 hover:text-primary-600 dark:hover:bg-primary-500/10 dark:hover:text-primary-400" title="View"><Eye className="h-4 w-4" /></button>
                    <button onClick={() => onEdit(lead)} className="rounded-lg p-2 text-surface-400 transition-colors hover:bg-amber-50 hover:text-amber-600 dark:hover:bg-amber-500/10 dark:hover:text-amber-400" title="Edit"><Pencil className="h-4 w-4" /></button>
                    {isAdmin && <button onClick={() => onDelete(lead)} className="rounded-lg p-2 text-surface-400 transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-500/10 dark:hover:text-red-400" title="Delete"><Trash2 className="h-4 w-4" /></button>}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LeadTable;
