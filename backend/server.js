const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const app = express();
app.use(cors());
app.use(express.json());

const JWT_SECRET = 'your-secret-key'; // move to .env in production
const PORT = 5000;

// ---- Mock user "database" ----
// Passwords below are both "password123" (already hashed).
// Change/add users as needed, or generate new hashes with generateHash.js
const users = [
  {
    id: 1,
    email: 'admin@corp.com',
    passwordHash: '$2b$10$EUdYoCTdKsBc3Y.o9KxrauwQAfaIPCZr.xH1wNmiPCrj0aTGtUjRm',
    role: 'admin'
  },
  {
    id: 2,
    email: 'employee@corp.com',
    passwordHash: '$2b$10$EUdYoCTdKsBc3Y.o9KxrauwQAfaIPCZr.xH1wNmiPCrj0aTGtUjRm',
    role: 'employee'
  }
];

// ---- LOGIN ----
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email);

  if (!user) return res.status(401).json({ error: 'Invalid credentials' });

  const validPassword = await bcrypt.compare(password, user.passwordHash);
  if (!validPassword) return res.status(401).json({ error: 'Invalid credentials' });

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: '8h' }
  );

  res.json({
    token,
    role: user.role,
    redirectTo: user.role === 'admin' ? '/admin-dashboard' : '/employee-dashboard'
  });
});

// ---- Middleware: verify JWT ----
function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: 'No token provided' });

  const token = authHeader.split(' ')[1];
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch (err) {
    res.status(403).json({ error: 'Invalid or expired token' });
  }
}

// ---- Middleware: restrict by role ----
function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Access denied' });
    }
    next();
  };
}

// ---- Protected routes ----
app.get('/api/admin-dashboard', authenticate, requireRole('admin'), (req, res) => {
  res.json({ message: 'Welcome Admin', data: { allEmployees: [], reports: [] } });
});

app.get('/api/employee-dashboard', authenticate, requireRole('employee', 'admin'), (req, res) => {
  res.json({ message: 'Welcome Employee', data: { myLeaves: [], myAttendance: [] } });
});

app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
