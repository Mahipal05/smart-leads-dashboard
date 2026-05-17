import axios from "axios";

import { clearStoredSession, getStoredSession } from "./storage";
import type {
  ApiEnvelope,
  AuthPayload,
  Lead,
  LeadFilters,
  LeadFormValues,
  LoginFormValues,
  PaginationMeta,
  RegisterFormValues,
  User
} from "../types";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json"
  }
});

api.interceptors.request.use((config) => {
  const session = getStoredSession();

  if (session?.token) {
    config.headers.Authorization = `Bearer ${session.token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      clearStoredSession();
    }

    return Promise.reject(error);
  }
);

const buildLeadParams = (filters: LeadFilters) => ({
  page: filters.page,
  limit: filters.limit,
  search: filters.search || undefined,
  status: filters.status === "all" ? undefined : filters.status,
  source: filters.source === "all" ? undefined : filters.source,
  sortBy: filters.sortBy,
  sortOrder: filters.sortOrder
});

export const authApi = {
  async register(values: RegisterFormValues) {
    const payload = {
      name: values.name,
      email: values.email,
      password: values.password
    };

    const response = await api.post<ApiEnvelope<AuthPayload>>("/auth/register", payload);
    return response.data.data;
  },
  async login(values: LoginFormValues) {
    const response = await api.post<ApiEnvelope<AuthPayload>>("/auth/login", values);
    return response.data.data;
  },
  async getCurrentUser() {
    const response = await api.get<ApiEnvelope<User>>("/auth/me");
    return response.data.data;
  }
};

export const leadApi = {
  async list(filters: LeadFilters) {
    const response = await api.get<ApiEnvelope<Lead[]>>("/leads", {
      params: buildLeadParams(filters)
    });

    return {
      leads: response.data.data,
      meta: response.data.meta as PaginationMeta
    };
  },
  async getById(id: string) {
    const response = await api.get<ApiEnvelope<Lead>>(`/leads/${id}`);
    return response.data.data;
  },
  async create(values: LeadFormValues) {
    const response = await api.post<ApiEnvelope<Lead>>("/leads", values);
    return response.data.data;
  },
  async update(id: string, values: LeadFormValues) {
    const response = await api.patch<ApiEnvelope<Lead>>(`/leads/${id}`, values);
    return response.data.data;
  },
  async remove(id: string) {
    await api.delete(`/leads/${id}`);
  },
  async exportCsv(filters: LeadFilters) {
    const response = await api.get("/leads/export/csv", {
      params: buildLeadParams(filters),
      responseType: "blob"
    });

    return response.data as Blob;
  }
};
