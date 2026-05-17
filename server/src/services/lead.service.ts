import { FilterQuery, SortOrder } from 'mongoose';
import Lead, { ILeadDocument } from '../models/Lead.model';
import ApiError from '../utils/ApiError';
import {
  CreateLeadInput,
  UpdateLeadInput,
  LeadQueryParams,
  PaginationMeta,
} from '../types/lead.types';

interface PaginatedLeads {
  leads: ILeadDocument[];
  pagination: PaginationMeta;
}

class LeadService {
  async create(input: CreateLeadInput, userId: string): Promise<ILeadDocument> {
    const lead = await Lead.create({
      ...input,
      createdBy: userId,
    });
    return lead;
  }

  async getAll(params: LeadQueryParams): Promise<PaginatedLeads> {
    const {
      status,
      source,
      search,
      sort = 'latest',
      page = 1,
      limit = 10,
    } = params;

    // Build filter query
    const filter: FilterQuery<ILeadDocument> = {};

    if (status) {
      filter.status = status;
    }

    if (source) {
      filter.source = source;
    }

    if (search) {
      const searchRegex = new RegExp(search, 'i');
      filter.$or = [
        { name: { $regex: searchRegex } },
        { email: { $regex: searchRegex } },
      ];
    }

    // Build sort
    const sortOrder: Record<string, SortOrder> =
      sort === 'oldest' ? { createdAt: 1 } : { createdAt: -1 };

    // Execute query with pagination
    const skip = (page - 1) * limit;

    const [leads, total] = await Promise.all([
      Lead.find(filter)
        .sort(sortOrder)
        .skip(skip)
        .limit(limit)
        .populate('createdBy', 'name email')
        .lean(),
      Lead.countDocuments(filter),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      leads: leads as unknown as ILeadDocument[],
      pagination: {
        page,
        limit,
        total,
        totalPages,
      },
    };
  }

  async getById(id: string): Promise<ILeadDocument> {
    const lead = await Lead.findById(id).populate('createdBy', 'name email');
    if (!lead) {
      throw ApiError.notFound('Lead not found');
    }
    return lead;
  }

  async update(id: string, input: UpdateLeadInput): Promise<ILeadDocument> {
    const lead = await Lead.findByIdAndUpdate(id, input, {
      new: true,
      runValidators: true,
    }).populate('createdBy', 'name email');

    if (!lead) {
      throw ApiError.notFound('Lead not found');
    }
    return lead;
  }

  async delete(id: string): Promise<void> {
    const lead = await Lead.findByIdAndDelete(id);
    if (!lead) {
      throw ApiError.notFound('Lead not found');
    }
  }

  async getAllForExport(params: Omit<LeadQueryParams, 'page' | 'limit'>): Promise<ILeadDocument[]> {
    const { status, source, search, sort = 'latest' } = params;

    const filter: FilterQuery<ILeadDocument> = {};

    if (status) filter.status = status;
    if (source) filter.source = source;

    if (search) {
      const searchRegex = new RegExp(search, 'i');
      filter.$or = [
        { name: { $regex: searchRegex } },
        { email: { $regex: searchRegex } },
      ];
    }

    const sortOrder: Record<string, SortOrder> =
      sort === 'oldest' ? { createdAt: 1 } : { createdAt: -1 };

    const leads = await Lead.find(filter)
      .sort(sortOrder)
      .populate('createdBy', 'name email')
      .lean();

    return leads as unknown as ILeadDocument[];
  }
}

export default new LeadService();
