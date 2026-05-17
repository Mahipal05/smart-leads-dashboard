# Smart Leads Dashboard

Production-style MERN assignment implementation for the "Full Stack Internship Assignment" PDF. This project is intentionally built as more than a CRUD demo: it includes typed authentication, lead management, combined filtering/search/sort, backend pagination, RBAC, CSV export, Docker setup, validation, and reviewer-friendly UI states.

## Assignment Coverage

### Mandatory tech stack

- Frontend: React + TypeScript + Tailwind CSS
- Backend: Node.js + Express + TypeScript
- Database: MongoDB + Mongoose

### Required features implemented

- JWT authentication with protected routes
- Password hashing with bcrypt
- Leads CRUD
- Filter by status and source
- Search by name or email
- Sorting
- Combined filter logic
- Pagination with `skip` + `limit`
- Pagination metadata in API responses
- Debounced frontend search
- CSV export
- Role-based access control
- Docker setup
- Responsive dashboard UI
- Loading states, empty states, and error states
- Frontend and backend validation
- Centralized backend error handling

## Architecture

```text
smart-leads-dashboard/
├── backend/     Express + TypeScript + Mongoose API
├── frontend/    React + TypeScript + Tailwind dashboard
├── docs/        API documentation
└── docker-compose.yml
```

### Backend notes

- Uses `zod` for request validation.
- Uses JWT auth middleware for protected routes.
- Uses role-aware access checks for admin vs sales users.
- Sales users can only access their own leads.
- Admin users can delete any lead.
- Filtering, search, sorting, pagination, and CSV export all reuse the same query contract.

### Frontend notes

- Uses React Router for auth-aware navigation.
- Uses React Query for server state and mutation refreshes.
- Uses debounced search to avoid firing a request on every keystroke.
- Uses reusable form, modal, pagination, and state components.

## Local Setup

### 1. Backend

```bash
cd backend
copy .env.example .env
npm install
npm run seed
npm run dev
```

Backend runs on `http://localhost:5000`.

### 2. Frontend

```bash
cd frontend
copy .env.example .env
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`.

## Seeded Accounts

- Admin: `admin@smartleads.dev` / `Admin@123`
- Sales: `sales@smartleads.dev` / `Sales@123`

## Docker Setup

```bash
cd C:\Users\ASUS\OneDrive\Documents\Playground\smart-leads-dashboard
copy backend\.env.example backend\.env
docker compose up --build
```

Docker services:

- Frontend: `http://localhost:4173`
- Backend: `http://localhost:5000`
- MongoDB: `mongodb://localhost:27017`

## API Documentation

See [docs/api.md](/C:/Users/ASUS/OneDrive/Documents/Playground/smart-leads-dashboard/docs/api.md).

## Submission Checklist

- GitHub repository
- Updated `README.md`
- `docs/api.md`
- `.env.example`
- Docker setup
- Deployment link after hosting

## Reviewer Walkthrough

1. Login as `admin@smartleads.dev`.
2. Create a lead and confirm it appears in the paginated list.
3. Combine search + status + source filters.
4. Edit a lead and inspect the single-lead view.
5. Export the filtered result as CSV.
6. Delete a lead as admin.
7. Login as `sales@smartleads.dev` and verify delete is not available.
