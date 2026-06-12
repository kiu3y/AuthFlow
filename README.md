# AuthFlow 🔐

![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-Auth-black)

A full-stack authentication system with a space-themed UI. Users can register, log in, access a protected home page, and log out using JWT-based authentication backed by MongoDB.

---

## Project Overview

AuthFlow is a monorepo-style project composed of:

- **Frontend** — React + TypeScript SPA built with Vite and Tailwind CSS
- **Backend** — Node.js REST API using Express, Mongoose, bcrypt, and JSON Web Tokens

The application enforces input validation on both client and server, hashes passwords before storage, and protects private routes using JWT middleware.

---

## Authentication Features

| Feature | Status | Description |
|---------|--------|-------------|
| User Registration | ✅ | Create account with username, email, and password |
| User Login | ✅ | Authenticate with username and password |
| JWT Issuance | ✅ | Token returned on successful register/login |
| Protected Routes | ✅ | `/home` requires valid JWT |
| Session Verification | ✅ | `GET /api/auth/me` validates token server-side |
| Logout | ✅ | Client-side token removal (no server endpoint) |
| Email Verification | ❌ | Not implemented |
| Password Reset | ❌ | Not implemented |
| Refresh Tokens | ❌ | Not implemented |
| Role-Based Access | ❌ | Not implemented |

---

## Security Features

| Security Control | Implementation |
|------------------|----------------|
| Password Hashing | bcrypt (salt rounds: 10) via Mongoose pre-save hook |
| JWT Signing | `jsonwebtoken` with `JWT_SECRET` from environment |
| Token Expiration | 24 hours |
| Server-Side Validation | Username, email, and password rules enforced on register/login |
| Rate Limiting | 20 requests per 15 minutes on `/api/auth/*` |
| Security Headers | `helmet` middleware |
| CORS Restriction | Configurable via `CORS_ORIGIN` |
| Request Body Limit | 10 KB JSON payload limit |
| Env Validation | Server refuses to start with missing/weak `JWT_SECRET` |
| Password Exclusion | `/me` endpoint excludes password field |

---

## JWT Authentication Flow

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend (React)
    participant B as Backend (Express)
    participant DB as MongoDB

    U->>F: Submit login/register form
    F->>B: POST /api/auth/login or /register
    B->>DB: Find or create user
    B->>B: Validate credentials / hash password
    B->>B: Sign JWT (userId, 24h)
    B-->>F: { token }
    F->>F: Store token in localStorage
    F->>B: GET /api/auth/me (Authorization: Bearer token)
    B->>B: Verify JWT via middleware
    B->>DB: Fetch user by ID
    B-->>F: User profile (no password)
    F-->>U: Render protected /home page
```

---

## Input Validation System

### Username
- Minimum 6 characters
- Must be unique
- Validated on frontend (register) and backend

### Email
- Must end with `@gmail.com` or `@outlook.com`
- Must be unique
- Validated on frontend and backend (Mongoose schema + route validation)

### Password
- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one digit
- At least one special character (`!@#$%^&*(),.?":{}|<>`)
- Validated on frontend (register) and backend (register route)

---

## Password Policy

Passwords are validated before registration on both tiers:

```
^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$
```

Stored passwords are never persisted in plain text. The Mongoose `pre('save')` hook hashes passwords with bcrypt before writing to MongoDB.

---

## Route Protection

### Frontend
- `ProtectedRoute` component wraps `/home`
- Redirects unauthenticated users to `/login`
- Verifies token against `GET /api/auth/me` before rendering

### Backend
- `auth` middleware on `GET /api/auth/me`
- Reads `Authorization: Bearer <token>` header
- Verifies JWT signature and expiration
- Attaches decoded `userId` to `req.user`

---

## Authorization System

**Not implemented.** The project provides authentication only. There are no roles, permissions, or resource-level authorization checks beyond "valid JWT required" for `/me`.

---

## Technologies Used

### Frontend
- React 18.3
- TypeScript 5.5
- Vite 5.4
- React Router DOM 6.22
- Axios 1.6
- Tailwind CSS 3.4
- React Hot Toast 2.4

### Backend
- Node.js (ES Modules)
- Express 4.18
- Mongoose 8.2
- bcryptjs 2.4
- jsonwebtoken 9.0
- dotenv 16.4
- helmet 8.0
- express-rate-limit 7.5
- cors 2.8

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend (Vite/React)                 │
│  Pages: Login, Register, Home                             │
│  Components: AuthLayout, Input, ProtectedRoute          │
│  Lib: api.ts (Axios client), errors.ts                    │
└──────────────────────────┬──────────────────────────────┘
                           │ HTTP (JSON)
                           ▼
┌─────────────────────────────────────────────────────────┐
│                 Backend (Express API)                    │
│  Routes: /api/auth (register, login, me)                │
│  Middleware: auth, rateLimiter, helmet, cors              │
│  Models: User (Mongoose)                                  │
│  Utils: validation.js, config/env.js                      │
└──────────────────────────┬──────────────────────────────┘
                           │ Mongoose ODM
                           ▼
┌─────────────────────────────────────────────────────────┐
│                      MongoDB                             │
└─────────────────────────────────────────────────────────┘
```

**Pattern:** Layered architecture — routes → middleware → models, with validation utilities separated from route handlers.

---

## Project Structure

```
AuthFlow/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── env.js              # Environment validation
│   │   ├── middleware/
│   │   │   ├── auth.js             # JWT verification
│   │   │   └── rateLimiter.js      # Auth rate limiting
│   │   ├── models/
│   │   │   └── User.js             # User schema + bcrypt hook
│   │   ├── routes/
│   │   │   └── auth.js             # Register, login, me endpoints
│   │   ├── utils/
│   │   │   └── validation.js       # Server-side input validation
│   │   └── index.js                # Express app entry point
│   ├── .env.example
│   └── package.json
├── src/
│   ├── components/
│   │   ├── AuthLayout.tsx
│   │   ├── Input.tsx
│   │   └── ProtectedRoute.tsx
│   ├── lib/
│   │   ├── api.ts                  # Centralized Axios client
│   │   └── errors.ts
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Login.tsx
│   │   └── Register.tsx
│   ├── types/
│   │   └── auth.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## Installation Guide

### Prerequisites

- **Node.js** 18+ (recommended)
- **npm** 9+
- **MongoDB** running locally or a remote MongoDB URI

### 1. Clone the repository

```bash
git clone <repository-url>
cd AuthFlow
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Install backend dependencies

```bash
cd backend
npm install
cd ..
```

### 4. Configure environment variables

**Backend** — copy and edit:

```bash
cp backend/.env.example backend/.env
```

**Frontend** — copy and edit:

```bash
cp .env.example .env
```

---

## Environment Variables

### Backend (`backend/.env`)

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `MONGODB_URI` | Yes | — | MongoDB connection string |
| `JWT_SECRET` | Yes | — | JWT signing secret (min. 32 chars) |
| `PORT` | No | `5000` | API server port |
| `CORS_ORIGIN` | No | `http://localhost:5173` | Allowed frontend origin(s), comma-separated |

### Frontend (`.env`)

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `VITE_API_URL` | No | `http://localhost:5000` | Backend base URL |

Generate a secure JWT secret:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

---

## Configuration

- **CORS:** Set `CORS_ORIGIN` to your frontend URL in production
- **JWT:** Use a cryptographically random secret of at least 32 characters
- **MongoDB:** Ensure the database is reachable before starting the backend

---

## Running the Project

### Start MongoDB

```bash
# Example with local MongoDB
mongod
```

### Start the backend

```bash
cd backend
npm run dev    # development with nodemon
# or
npm start      # production
```

### Start the frontend

```bash
# From project root
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000`

---

## Usage Examples

### Register a new user

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "astro_user",
    "email": "astro@gmail.com",
    "password": "SecureP@ss1"
  }'
```

**Response:**

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "astro_user",
    "password": "SecureP@ss1"
  }'
```

### Access protected endpoint

```bash
curl http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer <your-jwt-token>"
```

**Response:**

```json
{
  "_id": "...",
  "username": "astro_user",
  "email": "astro@gmail.com",
  "createdAt": "...",
  "updatedAt": "..."
}
```

### Logout (client-side)

```javascript
localStorage.removeItem('token');
```

---

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/api/auth/register` | No | Register a new user, returns JWT |
| `POST` | `/api/auth/login` | No | Authenticate user, returns JWT |
| `GET` | `/api/auth/me` | Yes | Get current user profile |

### Error Responses

| Status | Scenario |
|--------|----------|
| `400` | Validation error, duplicate username/email |
| `401` | Invalid credentials, missing/invalid token |
| `404` | User not found on `/me` |
| `429` | Rate limit exceeded |
| `500` | Internal server error |

---

## Authentication Workflow

1. User opens `/login` or `/register`
2. Frontend validates input (register only for email/password rules)
3. Frontend sends credentials to backend API
4. Backend validates input, checks/creates user in MongoDB
5. Backend signs JWT containing `userId` (24h expiration)
6. Frontend stores token in `localStorage`
7. User navigates to `/home`
8. `ProtectedRoute` calls `/api/auth/me` to verify token
9. On logout, token is removed from `localStorage`

---

## Security Considerations

### Known Limitations

- **localStorage token storage** — Vulnerable to XSS; `httpOnly` cookies would be more secure
- **No refresh tokens** — Users must re-login after 24 hours
- **No server-side logout** — Tokens remain valid until expiration
- **No email verification** — Email ownership is not confirmed
- **No account lockout** — Only rate limiting protects against brute force
- **No RBAC** — All authenticated users have the same access level

### Recommendations for Production

- Use HTTPS everywhere
- Store JWT in `httpOnly`, `Secure`, `SameSite` cookies
- Implement refresh token rotation
- Add email verification and password reset flows
- Enable MongoDB authentication and network isolation
- Add structured logging and monitoring
- Run `npm audit` and keep dependencies updated

---

## Best Practices Implemented

- ✅ Password hashing with bcrypt
- ✅ Environment-based secret management
- ✅ Server-side input validation (defense in depth)
- ✅ JWT expiration
- ✅ Rate limiting on auth endpoints
- ✅ Security headers via Helmet
- ✅ Restricted CORS configuration
- ✅ Centralized API client on frontend
- ✅ Protected route component
- ✅ Generic error messages on login (no user enumeration by message)
- ✅ `.env.example` files and `.gitignore` for secrets

---

## Future Improvements

- [ ] Migrate token storage to `httpOnly` cookies
- [ ] Add refresh token mechanism
- [ ] Implement email verification
- [ ] Add password reset flow
- [ ] Introduce role-based authorization
- [ ] Add server-side token revocation (logout)
- [ ] Add unit and integration tests
- [ ] Set up CI/CD pipeline
- [ ] Remove unused `lucide-react` dependency
- [ ] Add API documentation (OpenAPI/Swagger)

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/my-feature`)
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

---

## License

No license file is present in this repository. All rights reserved unless a license is added.

---

## Author

**NKO's Group** — as referenced in the application UI (`AuthLayout` component).

---

<p align="center">
  Built with React, Express, MongoDB, and JWT 🔐
</p>
