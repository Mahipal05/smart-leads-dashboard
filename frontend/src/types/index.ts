export type UserRole = "admin" | "sales";
export type LeadStatus = "new" | "contacted" | "qualified" | "lost";
export type LeadSource = "website" | "instagram" | "referral";
export type LeadSortField = "createdAt" | "name" | "email" | "status" | "source";
export type SortOrder = "asc" | "desc";

export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
};

export type AuthPayload = {
  token: string;
  user: User;
};

export type Lead = {
  id: string;
  name: string;
  email: string;
  status: LeadStatus;
  source: LeadSource;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
};

export type PaginationMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  statusBreakdown: Record<LeadStatus, number>;
};

export type ApiEnvelope<T> = {
  success: boolean;
  message: string;
  data: T;
  meta: PaginationMeta | null;
};

export type ApiErrorPayload = {
  success: false;
  message: string;
  errors?: Array<{
    field?: string;
    message: string;
  }>;
};

export type LeadFilters = {
  page: number;
  limit: number;
  search: string;
  status: LeadStatus | "all";
  source: LeadSource | "all";
  sortBy: LeadSortField;
  sortOrder: SortOrder;
};

export type LeadFormValues = {
  name: string;
  email: string;
  status: LeadStatus;
  source: LeadSource;
};

export type LoginFormValues = {
  email: string;
  password: string;
};

export type RegisterFormValues = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};
