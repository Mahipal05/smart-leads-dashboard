import { Router } from "express";

import { authRouter } from "./auth.routes";
import { leadRouter } from "./lead.routes";

export const apiRouter = Router();

apiRouter.get("/", (_request, response) => {
  response.status(200).json({
    success: true,
    message: "Smart Leads Dashboard API index",
    data: {
      health: "/api/health",
      auth: {
        register: "POST /api/auth/register",
        login: "POST /api/auth/login",
        currentUser: "GET /api/auth/me"
      },
      leads: {
        list: "GET /api/leads",
        details: "GET /api/leads/:id",
        create: "POST /api/leads",
        update: "PATCH /api/leads/:id",
        delete: "DELETE /api/leads/:id",
        exportCsv: "GET /api/leads/export/csv"
      },
      docs: "/docs"
    }
  });
});

apiRouter.get("/health", (_request, response) => {
  response.status(200).json({
    success: true,
    message: "Service is healthy",
    data: {
      uptime: process.uptime()
    }
  });
});

apiRouter.use("/auth", authRouter);
apiRouter.use("/leads", leadRouter);
