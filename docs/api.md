# API Documentation

Base URL: `http://localhost:5000/api`

## Response Shape

Successful responses:

```json
{
  "success": true,
  "message": "Human readable status",
  "data": {},
  "meta": null
}
```

Validation or runtime errors:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Enter a valid email address"
    }
  ]
}
```

## Authentication

### `POST /auth/register`

Registers a new `sales` user and returns a JWT session.

Request:

```json
{
  "name": "Rahul Verma",
  "email": "rahul@example.com",
  "password": "Rahul@123"
}
```

### `POST /auth/login`

Authenticates an existing user.

Request:

```json
{
  "email": "admin@smartleads.dev",
  "password": "Admin@123"
}
```

### `GET /auth/me`

Returns the currently authenticated user.

Header:

```http
Authorization: Bearer <token>
```

## Leads

All lead routes require the `Authorization: Bearer <token>` header.

### `GET /leads`

Returns paginated leads with combined filtering, search, sorting, and metadata.

Query parameters:

- `page`
- `limit`
- `status`
- `source`
- `search`
- `sortBy`
- `sortOrder`

Example:

`GET /leads?page=1&limit=10&status=qualified&source=instagram&search=rahul&sortBy=createdAt&sortOrder=desc`

Response metadata example:

```json
{
  "page": 1,
  "limit": 10,
  "total": 14,
  "totalPages": 2,
  "hasNextPage": true,
  "hasPreviousPage": false,
  "statusBreakdown": {
    "new": 2,
    "contacted": 4,
    "qualified": 6,
    "lost": 2
  }
}
```

### `GET /leads/:id`

Returns one lead for detail view.

### `POST /leads`

Creates a lead.

Request:

```json
{
  "name": "Ananya Shah",
  "email": "ananya@example.com",
  "status": "new",
  "source": "website"
}
```

### `PATCH /leads/:id`

Updates one or more lead fields.

Request:

```json
{
  "status": "qualified",
  "source": "referral"
}
```

### `DELETE /leads/:id`

Deletes a lead. This route is admin-only.

### `GET /leads/export/csv`

Exports the currently filtered dataset as CSV.

Supports the same query parameters as `GET /leads`.

## Roles

- `admin`: full access, including delete.
- `sales`: can register, login, and manage only their own leads.

## Health

### `GET /health`

Returns API health and uptime.
