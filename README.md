# Women Support and Awareness Portal

A MERN-stack directory for browsing and managing women's rights, government schemes, helplines and support-organisation resources.

## Project structure

- `client/` — React + Vite frontend
- `server/` — Express + MongoDB backend

## Requirements

- Node.js (LTS recommended)
- MongoDB Community Server running locally, or a MongoDB Atlas connection string
- VS Code

## 1. Configure the backend

Open a terminal in the `server` folder and install packages:

```bash
npm install
```

Copy `.env.example` to `.env` and update the values. On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Set `MONGO_URI`, a long private `JWT_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD`. The admin password must be at least 8 characters. Never commit `.env` to GitHub.

Create the first admin account:

```bash
npm run create-admin
```

Start the backend:

```bash
npm run dev
```

The API runs at `http://localhost:5000`. Check `http://localhost:5000/api/health`.

## 2. Configure the frontend

Open a second terminal in the `client` folder:

```bash
npm install
```

Copy `.env.example` to `.env`:

```powershell
Copy-Item .env.example .env
```

Start React:

```bash
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## 3. Admin sign in

Use the email and password you placed in `server/.env` when creating the admin. Sign in through the **Admin** link. The dashboard lets an admin add, edit and delete resources.

## API endpoints

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/login` | Public |
| GET | `/api/resources` | Public |
| GET | `/api/resources/:id` | Public |
| POST | `/api/resources` | Admin token |
| PUT | `/api/resources/:id` | Admin token |
| DELETE | `/api/resources/:id` | Admin token |

Protected requests require `Authorization: Bearer YOUR_TOKEN`.

## Important content note

This starter project does not include real helpline numbers, scheme eligibility claims or verified organisation listings. Add information only after checking the relevant official government or organisation website. Verify contact details regularly. This portal is an information directory, not an emergency response service.

## Before production deployment

Use HTTPS, a strong unique JWT secret, secure HttpOnly cookies instead of localStorage token storage, rate limiting on login, stricter CORS, input sanitisation, backups, and monitoring. Configure environment variables in your hosting provider and never publish secrets.
