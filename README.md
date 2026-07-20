# Employee Portal — Setup Guide

## 1. Backend

```bash
cd backend
npm install
npm start
```
Runs on http://localhost:5000

## 2. Frontend (in a NEW terminal)

```bash
cd frontend
npm install
npm start
```
Runs on http://localhost:3000 and opens in your browser.

## 3. Login

Use these test accounts (both use password: `password123`):

- **Admin:** admin@corp.com → routes to Admin Dashboard
- **Employee:** employee@corp.com → routes to Employee Dashboard

## Adding real users

1. Generate a hash for a new password:
   ```bash
   cd backend
   node generateHash.js myNewPassword
   ```
2. Copy the printed hash into the `users` array in `server.js`, along with the email and role (`admin` or `employee`).

## Notes

- This uses an in-memory user list (no real database yet) — restarting the backend resets nothing since the data is hardcoded, but any changes you make in code require a backend restart.
- The JWT secret is hardcoded (`JWT_SECRET` in `server.js`) for simplicity — move it to a `.env` file before deploying anywhere real.
- CORS is enabled so the two dev servers (port 3000 and 5000) can talk to each other locally.
