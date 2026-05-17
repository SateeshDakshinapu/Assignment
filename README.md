# Smart Leads Dashboard

A full-stack Lead Management Dashboard built with the MERN stack (MongoDB, Express.js, React.js, Node.js) using TypeScript throughout.

## Tech Stack

### Frontend
- React.js 19 with TypeScript
- TailwindCSS v4
- React Router v6
- Axios (HTTP client)
- Lucide React (icons)
- React Hot Toast (notifications)

### Backend
- Node.js with Express.js
- TypeScript
- MongoDB with Mongoose ODM
- JWT Authentication (jsonwebtoken + bcryptjs)
- Zod (request validation)
- Helmet, CORS, Morgan (security & logging)

### DevOps
- Docker & Docker Compose
- Multi-stage Dockerfiles
- Nginx (production frontend serving)

## Features

### Core
- **JWT Authentication** — Register, Login, Protected Routes, Password Hashing
- **Lead CRUD** — Create, Read, Update, Delete leads
- **Advanced Filtering** — Filter by Status, Source; Search by Name/Email (combined filters)
- **Backend Pagination** — 10 records per page with metadata
- **Responsive UI** — Mobile-first with sidebar navigation

### Mandatory Additional
- **Debounced Search** — 500ms debounce on search input
- **CSV Export** — Export filtered leads as CSV file
- **Role-Based Access Control** — Admin (full CRUD) & Sales User (no delete)
- **Docker Setup** — Full containerized deployment

### Bonus
- **Dark Mode** — Toggle with localStorage persistence

## Project Structure

```
├── client/                    # React Frontend
│   └── src/
│       ├── api/               # Axios instance & API services
│       ├── components/        # Reusable UI, layout, lead, auth components
│       ├── context/           # Auth & Theme context providers
│       ├── hooks/             # Custom hooks (useDebounce, useLeads)
│       ├── pages/             # Route-level pages
│       ├── types/             # TypeScript interfaces
│       └── utils/             # CSV export, formatters
├── server/                    # Express Backend
│   └── src/
│       ├── config/            # Database connection
│       ├── controllers/       # Request handlers
│       ├── middleware/        # Auth, Role, Validation, Error
│       ├── models/            # Mongoose schemas
│       ├── routes/            # API route definitions
│       ├── services/          # Business logic layer
│       ├── types/             # TypeScript interfaces
│       └── utils/             # ApiError, ApiResponse, Validators
├── docker-compose.yml
├── Dockerfile.server
├── Dockerfile.client
└── .env.example
```

## Setup Instructions

### Prerequisites
- Node.js >= 18
- MongoDB (local or Atlas)
- npm or yarn

### Local Development

1. **Clone the repository**
```bash
git clone <repo-url>
cd Assignment
```

2. **Setup environment variables**
```bash
cp .env.example server/.env
```
Edit `server/.env` with your MongoDB URI and JWT secret.

3. **Install & run backend**
```bash
cd server
npm install
npm run dev
```
Server runs on `http://localhost:5000`

4. **Install & run frontend**
```bash
cd client
npm install
npm run dev
```
Client runs on `http://localhost:5173`

### Docker Deployment

```bash
docker-compose up --build
```
- Frontend: `http://localhost`
- Backend API: `http://localhost:5000`
- MongoDB: `localhost:27017`

## API Overview

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Register user | Public |
| POST | `/api/auth/login` | Login user | Public |
| GET | `/api/auth/me` | Get profile | Protected |
| GET | `/api/leads` | List leads (filtered) | Protected |
| POST | `/api/leads` | Create lead | Protected |
| GET | `/api/leads/:id` | Get lead | Protected |
| PUT | `/api/leads/:id` | Update lead | Protected |
| DELETE | `/api/leads/:id` | Delete lead | Admin only |
| GET | `/api/leads/export` | Export leads | Protected |

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for full details.

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `5000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/smart-leads` |
| `JWT_SECRET` | JWT signing secret | — |
| `JWT_EXPIRE` | Token expiry | `7d` |
| `NODE_ENV` | Environment | `development` |
| `CLIENT_URL` | Frontend URL (CORS) | `http://localhost:5173` |
| `VITE_API_URL` | API base URL (client) | `/api` |
