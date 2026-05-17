import { Router } from "express";

import { addLead, editLead, exportLeads, getLead, listLeads, removeLead } from "../controllers/lead.controller";
import { requireAuth } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/role.middleware";
import { validate } from "../middlewares/validate.middleware";
import { catchAsync } from "../utils/catchAsync";
import {
  createLeadSchema,
  leadParamsSchema,
  leadQuerySchema,
  updateLeadSchema
} from "../validations/lead.validation";

export const leadRouter = Router();

leadRouter.use(requireAuth);

leadRouter.get("/", validate(leadQuerySchema, "query"), catchAsync(listLeads));
leadRouter.get("/export/csv", validate(leadQuerySchema, "query"), catchAsync(exportLeads));
leadRouter.get("/:id", validate(leadParamsSchema, "params"), catchAsync(getLead));
leadRouter.post("/", validate(createLeadSchema), catchAsync(addLead));
leadRouter.patch("/:id", validate(leadParamsSchema, "params"), validate(updateLeadSchema), catchAsync(editLead));
leadRouter.delete("/:id", authorize("admin"), validate(leadParamsSchema, "params"), catchAsync(removeLead));
