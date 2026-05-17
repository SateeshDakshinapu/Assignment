import axiosInstance from './axios';
import type { ApiResponse } from '../types/api.types';
import type { Lead, CreateLeadData, UpdateLeadData, LeadFilters } from '../types/lead.types';

export const leadsApi = {
  getAll: async (filters: LeadFilters): Promise<ApiResponse<Lead[]>> => {
    const params = new URLSearchParams();
    if (filters.status) params.append('status', filters.status);
    if (filters.source) params.append('source', filters.source);
    if (filters.search) params.append('search', filters.search);
    if (filters.sort) params.append('sort', filters.sort);
    if (filters.page) params.append('page', filters.page.toString());
    if (filters.limit) params.append('limit', filters.limit.toString());
    const response = await axiosInstance.get<ApiResponse<Lead[]>>(`/leads?${params.toString()}`);
    return response.data;
  },

  getById: async (id: string): Promise<ApiResponse<Lead>> => {
    const response = await axiosInstance.get<ApiResponse<Lead>>(`/leads/${id}`);
    return response.data;
  },

  create: async (data: CreateLeadData): Promise<ApiResponse<Lead>> => {
    const response = await axiosInstance.post<ApiResponse<Lead>>('/leads', data);
    return response.data;
  },

  update: async (id: string, data: UpdateLeadData): Promise<ApiResponse<Lead>> => {
    const response = await axiosInstance.put<ApiResponse<Lead>>(`/leads/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<ApiResponse<null>> => {
    const response = await axiosInstance.delete<ApiResponse<null>>(`/leads/${id}`);
    return response.data;
  },

  exportAll: async (filters: Omit<LeadFilters, 'page' | 'limit'>): Promise<ApiResponse<Lead[]>> => {
    const params = new URLSearchParams();
    if (filters.status) params.append('status', filters.status);
    if (filters.source) params.append('source', filters.source);
    if (filters.search) params.append('search', filters.search);
    if (filters.sort) params.append('sort', filters.sort);
    const response = await axiosInstance.get<ApiResponse<Lead[]>>(`/leads/export?${params.toString()}`);
    return response.data;
  },
};
