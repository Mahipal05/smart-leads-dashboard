import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";

import { env } from "./config/env";
import { errorHandler } from "./middlewares/error.middleware";
import { apiRouter } from "./routes";
import { AppError } from "./utils/apiError";

export const app = express();

app.use(
  cors({
    origin: env.corsOrigins
  })
);
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan(env.NODE_ENV === "production" ? "combined" : "dev"));

app.get("/", (_request, response) => {
  response.status(200).json({
    success: true,
    message: "Smart Leads Dashboard API",
    data: {
      api: "/api",
      docs: "/docs",
      health: "/api/health"
    }
  });
});

app.get("/docs", (_request, response) => {
  response.status(200).type("html").send(`
    <!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Smart Leads Dashboard API Docs</title>
        <style>
          body {
            margin: 0;
            font-family: "Segoe UI", sans-serif;
            background: #f8f1e6;
            color: #102226;
          }
          main {
            max-width: 920px;
            margin: 0 auto;
            padding: 40px 20px 56px;
          }
          .card {
            background: #fffdf8;
            border: 1px solid #e7ddce;
            border-radius: 24px;
            padding: 24px;
            box-shadow: 0 16px 40px rgba(16, 34, 38, 0.08);
            margin-top: 20px;
          }
          h1, h2 { margin: 0 0 12px; }
          p { line-height: 1.6; }
          code {
            background: #f1ebe2;
            padding: 2px 8px;
            border-radius: 999px;
          }
          ul {
            padding-left: 20px;
            line-height: 1.8;
          }
          a {
            color: #0f766e;
            text-decoration: none;
          }
        </style>
      </head>
      <body>
        <main>
          <p>SMART LEADS DASHBOARD</p>
          <h1>API Documentation</h1>
          <p>This backend supports JWT authentication, role-based access, paginated lead management, combined filtering, and CSV export.</p>
          <div class="card">
            <h2>Core Routes</h2>
            <ul>
              <li><code>GET /api</code> API index</li>
              <li><code>GET /api/health</code> health check</li>
              <li><code>POST /api/auth/register</code> register sales user</li>
              <li><code>POST /api/auth/login</code> login user</li>
              <li><code>GET /api/auth/me</code> current user</li>
              <li><code>GET /api/leads</code> paginated leads with filters</li>
              <li><code>GET /api/leads/:id</code> single lead</li>
              <li><code>POST /api/leads</code> create lead</li>
              <li><code>PATCH /api/leads/:id</code> update lead</li>
              <li><code>DELETE /api/leads/:id</code> admin-only delete</li>
              <li><code>GET /api/leads/export/csv</code> export filtered leads</li>
            </ul>
          </div>
          <div class="card">
            <h2>Example Filter Query</h2>
            <p><code>/api/leads?page=1&limit=10&status=qualified&source=instagram&search=Rahul&sortBy=createdAt&sortOrder=desc</code></p>
          </div>
          <div class="card">
            <h2>Seeded Accounts</h2>
            <ul>
              <li><code>admin@smartleads.dev</code> / <code>Admin@123</code></li>
              <li><code>sales@smartleads.dev</code> / <code>Sales@123</code></li>
            </ul>
            <p>For the detailed markdown version, see the repository file at <code>docs/api.md</code>.</p>
          </div>
          <p><a href="/api">Open API index</a></p>
        </main>
      </body>
    </html>
  `);
});

app.use("/api", apiRouter);

app.use((_request, _response, next) => {
  next(new AppError("Route not found", 404));
});

app.use(errorHandler);
