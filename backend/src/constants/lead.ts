export const roleValues = ["admin", "sales"] as const;
export const leadStatusValues = ["new", "contacted", "qualified", "lost"] as const;
export const leadSourceValues = ["website", "instagram", "referral"] as const;
export const leadSortFieldValues = ["createdAt", "name", "email", "status", "source"] as const;
export const sortOrderValues = ["asc", "desc"] as const;

export type UserRole = (typeof roleValues)[number];
export type LeadStatus = (typeof leadStatusValues)[number];
export type LeadSource = (typeof leadSourceValues)[number];
export type LeadSortField = (typeof leadSortFieldValues)[number];
export type SortOrder = (typeof sortOrderValues)[number];
