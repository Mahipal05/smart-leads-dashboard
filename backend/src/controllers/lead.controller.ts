import type { Request, Response } from "express";

import { getLeadsForExport, getLeadById, getLeads, createLead, updateLead, deleteLead } from "../services/lead.service";
import { sendSuccess } from "../utils/apiResponse";
import { toCsv } from "../utils/csv";
import { AppError } from "../utils/apiError";

const getViewer = (request: Request) => {
  if (!request.user) {
    throw new AppError("Authentication is required", 401);
  }

  return {
    id: request.user.id,
    role: request.user.role
  };
};

export const listLeads = async (request: Request, response: Response) => {
  const result = await getLeads(request.query as never, getViewer(request));

  sendSuccess(response, {
    message: "Leads fetched successfully",
    data: result.leads,
    meta: result.meta
  });
};

export const getLead = async (request: Request, response: Response) => {
  const lead = await getLeadById(String(request.params.id), getViewer(request));

  sendSuccess(response, {
    message: "Lead fetched successfully",
    data: lead
  });
};

export const addLead = async (request: Request, response: Response) => {
  const lead = await createLead(request.body, getViewer(request));

  sendSuccess(response, {
    statusCode: 201,
    message: "Lead created successfully",
    data: lead
  });
};

export const editLead = async (request: Request, response: Response) => {
  const lead = await updateLead(String(request.params.id), request.body, getViewer(request));

  sendSuccess(response, {
    message: "Lead updated successfully",
    data: lead
  });
};

export const removeLead = async (request: Request, response: Response) => {
  await deleteLead(String(request.params.id), getViewer(request));

  sendSuccess(response, {
    message: "Lead deleted successfully"
  });
};

export const exportLeads = async (request: Request, response: Response) => {
  const leads = await getLeadsForExport(request.query as never, getViewer(request));
  const csv = toCsv(
    ["name", "email", "status", "source", "createdAt"],
    leads.map((lead) => ({
      name: lead.name,
      email: lead.email,
      status: lead.status,
      source: lead.source,
      createdAt: lead.createdAt.toISOString()
    }))
  );

  response.setHeader("Content-Type", "text/csv");
  response.setHeader("Content-Disposition", `attachment; filename="leads-export.csv"`);
  response.status(200).send(csv);
};
