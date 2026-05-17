import type { Lead } from '../types/lead.types';

export const exportToCSV = (leads: Lead[], filename?: string): void => {
  if (leads.length === 0) return;
  const headers = ['Name', 'Email', 'Status', 'Source', 'Created By', 'Created At'];
  const rows = leads.map((lead) => [
    escapeCsvField(lead.name), escapeCsvField(lead.email), lead.status, lead.source,
    escapeCsvField(lead.createdBy?.name || 'N/A'), new Date(lead.createdAt).toLocaleDateString(),
  ]);
  const csvContent = [headers.join(','), ...rows.map((row) => row.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  const date = new Date().toISOString().split('T')[0];
  link.setAttribute('href', url);
  link.setAttribute('download', filename || `leads_export_${date}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

function escapeCsvField(field: string): string {
  if (field.includes(',') || field.includes('"') || field.includes('\n')) {
    return `"${field.replace(/"/g, '""')}"`;
  }
  return field;
}
