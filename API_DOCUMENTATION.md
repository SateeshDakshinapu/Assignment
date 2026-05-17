# API Documentation — Smart Leads Dashboard

Base URL: `http://localhost:5000/api`

## Authentication

All protected endpoints require a JWT token in the `Authorization` header:
```
Authorization: Bearer <token>
```

---

## Auth Endpoints

### POST /auth/register
Register a new user.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "sales"
}
```
- `role` is optional, defaults to `"sales"`. Options: `"admin"`, `"sales"`

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
      "id": "664abc...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "sales"
    }
  }
}
```

### POST /auth/login
Login an existing user.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
      "id": "664abc...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "sales"
    }
  }
}
```

### GET /auth/me
Get current user profile. **Protected.**

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "664abc...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "sales"
  }
}
```

---

## Leads Endpoints

### GET /leads
List leads with filtering, searching, sorting, and pagination. **Protected.**

**Query Parameters:**
| Parameter | Type | Description | Default |
|-----------|------|-------------|---------|
| `status` | string | Filter by status: `New`, `Contacted`, `Qualified`, `Lost` | — |
| `source` | string | Filter by source: `Website`, `Instagram`, `Referral` | — |
| `search` | string | Search in name or email (case-insensitive) | — |
| `sort` | string | `latest` or `oldest` | `latest` |
| `page` | number | Page number | `1` |
| `limit` | number | Items per page (max 100) | `10` |

**Example:** `GET /leads?status=Qualified&source=Instagram&search=Rahul&sort=latest&page=1`

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "664def...",
      "name": "Rahul Kumar",
      "email": "rahul@example.com",
      "status": "Qualified",
      "source": "Instagram",
      "createdBy": { "_id": "664abc...", "name": "John Doe", "email": "john@example.com" },
      "createdAt": "2024-05-20T10:00:00.000Z",
      "updatedAt": "2024-05-20T10:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "totalPages": 1
  }
}
```

### POST /leads
Create a new lead. **Protected.**

**Request Body:**
```json
{
  "name": "Rahul Kumar",
  "email": "rahul@example.com",
  "status": "New",
  "source": "Instagram"
}
```
- `status` is optional, defaults to `"New"`

**Response (201):**
```json
{
  "success": true,
  "message": "Lead created successfully",
  "data": { ... }
}
```

### GET /leads/:id
Get a single lead by ID. **Protected.**

**Response (200):**
```json
{
  "success": true,
  "data": { ... }
}
```

### PUT /leads/:id
Update a lead. **Protected.** All fields are optional.

**Request Body:**
```json
{
  "status": "Contacted"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Lead updated successfully",
  "data": { ... }
}
```

### DELETE /leads/:id
Delete a lead. **Admin only.**

**Response (200):**
```json
{
  "success": true,
  "message": "Lead deleted successfully",
  "data": null
}
```

### GET /leads/export
Export all leads matching current filters (no pagination). **Protected.**

Same query parameters as `GET /leads` except `page` and `limit`.

---

## Error Responses

All errors follow this format:
```json
{
  "success": false,
  "message": "Error description",
  "data": [
    { "field": "email", "message": "Please provide a valid email" }
  ]
}
```

**Status Codes:**
| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request / Validation Error |
| 401 | Unauthorized |
| 403 | Forbidden (insufficient role) |
| 404 | Not Found |
| 500 | Internal Server Error |
