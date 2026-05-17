import mongoose, { type FilterQuery } from "mongoose";

import { leadStatusValues } from "../constants/lead";
import type { LeadSource, LeadSortField, LeadStatus, SortOrder, UserRole } from "../constants/lead";
import { LeadModel, type ILead } from "../models/lead.model";
import { AppError } from "../utils/apiError";

type LeadListQuery = {
  page: number;
  limit: number;
  status?: LeadStatus;
  source?: LeadSource;
  search?: string;
  sortBy: LeadSortField;
  sortOrder: SortOrder;
};

type Viewer = {
  id: string;
  role: UserRole;
};

const escapeRegex = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const buildLeadFilter = (query: LeadListQuery, viewer: Viewer): FilterQuery<ILead> => {
  const filter: FilterQuery<ILead> = {};

  if (viewer.role === "sales") {
    filter.createdBy = new mongoose.Types.ObjectId(viewer.id);
  }

  if (query.status) {
    filter.status = query.status;
  }

  if (query.source) {
    filter.source = query.source;
  }

  if (query.search) {
    const searchRegex = new RegExp(escapeRegex(query.search.trim()), "i");
    filter.$or = [{ name: searchRegex }, { email: searchRegex }];
  }

  return filter;
};

const normalizeLead = (lead: ILead) => ({
  id: lead.id,
  name: lead.name,
  email: lead.email,
  status: lead.status,
  source: lead.source,
  createdBy: String(lead.createdBy),
  createdAt: lead.createdAt,
  updatedAt: lead.updatedAt
});

const emptyBreakdown = leadStatusValues.reduce<Record<LeadStatus, number>>((accumulator, status) => {
  accumulator[status] = 0;
  return accumulator;
}, {} as Record<LeadStatus, number>);

const getStatusBreakdown = async (filter: FilterQuery<ILead>) => {
  const counts = await LeadModel.aggregate<{ _id: LeadStatus; count: number }>([
    { $match: filter },
    { $group: { _id: "$status", count: { $sum: 1 } } }
  ]);

  return counts.reduce<Record<LeadStatus, number>>((accumulator, item) => {
    accumulator[item._id] = item.count;
    return accumulator;
  }, { ...emptyBreakdown });
};

const ensureLeadAccess = (lead: ILead, viewer: Viewer) => {
  if (viewer.role === "admin") {
    return;
  }

  if (String(lead.createdBy) !== viewer.id) {
    throw new AppError("You do not have access to this lead", 403);
  }
};

export const getLeads = async (query: LeadListQuery, viewer: Viewer) => {
  const filter = buildLeadFilter(query, viewer);
  const skip = (query.page - 1) * query.limit;
  const sortDirection = query.sortOrder === "asc" ? 1 : -1;

  const [leads, total, statusBreakdown] = await Promise.all([
    LeadModel.find(filter)
      .sort({ [query.sortBy]: sortDirection })
      .skip(skip)
      .limit(query.limit),
    LeadModel.countDocuments(filter),
    getStatusBreakdown(filter)
  ]);

  return {
    leads: leads.map(normalizeLead),
    meta: {
      page: query.page,
      limit: query.limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / query.limit)),
      hasNextPage: skip + leads.length < total,
      hasPreviousPage: query.page > 1,
      statusBreakdown
    }
  };
};

export const getLeadById = async (leadId: string, viewer: Viewer) => {
  const lead = await LeadModel.findById(leadId);

  if (!lead) {
    throw new AppError("Lead not found", 404);
  }

  ensureLeadAccess(lead, viewer);
  return normalizeLead(lead);
};

export const createLead = async (
  payload: {
    name: string;
    email: string;
    status: LeadStatus;
    source: LeadSource;
  },
  viewer: Viewer
) => {
  const lead = await LeadModel.create({
    ...payload,
    email: payload.email.toLowerCase(),
    createdBy: viewer.id
  });

  return normalizeLead(lead);
};

export const updateLead = async (
  leadId: string,
  payload: Partial<{
    name: string;
    email: string;
    status: LeadStatus;
    source: LeadSource;
  }>,
  viewer: Viewer
) => {
  const lead = await LeadModel.findById(leadId);

  if (!lead) {
    throw new AppError("Lead not found", 404);
  }

  ensureLeadAccess(lead, viewer);

  if (payload.name !== undefined) {
    lead.name = payload.name;
  }

  if (payload.email !== undefined) {
    lead.email = payload.email.toLowerCase();
  }

  if (payload.status !== undefined) {
    lead.status = payload.status;
  }

  if (payload.source !== undefined) {
    lead.source = payload.source;
  }

  await lead.save();
  return normalizeLead(lead);
};

export const deleteLead = async (leadId: string, viewer: Viewer) => {
  const lead = await LeadModel.findById(leadId);

  if (!lead) {
    throw new AppError("Lead not found", 404);
  }

  ensureLeadAccess(lead, viewer);
  await lead.deleteOne();
};

export const getLeadsForExport = async (query: LeadListQuery, viewer: Viewer) => {
  const filter = buildLeadFilter(query, viewer);
  const sortDirection = query.sortOrder === "asc" ? 1 : -1;

  const leads = await LeadModel.find(filter).sort({ [query.sortBy]: sortDirection });
  return leads.map(normalizeLead);
};
