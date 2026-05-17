import { useState, useEffect, useCallback } from 'react';
import type { Lead, LeadFilters } from '../types/lead.types';
import type { PaginationMeta } from '../types/api.types';
import { leadsApi } from '../api/leads.api';

interface UseLeadsReturn {
  leads: Lead[];
  pagination: PaginationMeta | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

function useLeads(filters: LeadFilters): UseLeadsReturn {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const fetchLeads = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await leadsApi.getAll(filters);
      if (response.success) { setLeads(response.data); setPagination(response.pagination || null); }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch leads');
      setLeads([]);
      setPagination(null);
    } finally { setIsLoading(false); }
  }, [filters.status, filters.source, filters.search, filters.sort, filters.page, filters.limit, refreshKey]);

  useEffect(() => { fetchLeads(); }, [fetchLeads]);

  const refetch = useCallback(() => { setRefreshKey((prev) => prev + 1); }, []);

  return { leads, pagination, isLoading, error, refetch };
}

export default useLeads;
