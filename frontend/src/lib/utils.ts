import axios from "axios";

import type { ApiErrorPayload, LeadStatus } from "../types";

export const cn = (...values: Array<string | false | null | undefined>) =>
  values.filter(Boolean).join(" ");

export const formatDate = (value: string) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(new Date(value));

export const getErrorMessage = (error: unknown) => {
  if (axios.isAxiosError<ApiErrorPayload>(error)) {
    return error.response?.data?.message ?? error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong";
};

export const statusLabel = (status: LeadStatus) =>
  ({
    new: "New",
    contacted: "Contacted",
    qualified: "Qualified",
    lost: "Lost"
  })[status];
