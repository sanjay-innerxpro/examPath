const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');

const app = express();
const port = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_change_me';

app.use(cors());
app.use(express.json());

// In-memory stores (replace with DB for production)
const users = [
  // demo user: password is 'password'
  { id: 'u1', name: 'Demo User', email: 'demo@example.com', passwordHash: bcrypt.hashSync('password', 8) }
];

const notifications = [
  { id: 'n1', title: 'Welcome', message: 'Welcome to the app', time: new Date().toISOString(), unread: true },
  { id: 'n2', title: 'Update', message: 'New papers added', time: new Date().toISOString(), unread: false }
];

const jobs = [
  { id: 'j1', title: 'SSC CHSL 2025', post: 'LDC / DEO', qualification: '12th Pass', ageBand: '18–27 Years', lastDate: '2025-03-10', link: '' },
  { id: 'j2', title: 'Railway Group D 2025', post: 'Track Maintainer / Helper', qualification: '10th Pass / ITI', ageBand: '18–33 Years', lastDate: '2025-04-18', link: '' }
];

const results = [
  { id: 'r1', exam: 'SSC CHSL 2024', date: '2025-01-20', link: '' }
];

const papers = [
  { id: 'p1', name: 'Math Paper 2024', year: 2024, url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' }
];

// Utility: auth middleware
function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: 'Authorization header missing' });
  const parts = authHeader.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') return res.status(401).json({ error: 'Invalid Authorization format' });
  const token = parts[1];
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = users.find(u => u.id === payload.sub) || null;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

// Health
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Auth: register
app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body || {};
  if (!email || !password || !name) return res.status(400).json({ error: 'name, email and password are required' });
  if (users.find(u => u.email === email)) return res.status(409).json({ error: 'Email already registered' });
  const id = uuidv4();
  const passwordHash = bcrypt.hashSync(password, 8);
  const user = { id, name, email, passwordHash };
  users.push(user);
  res.status(201).json({ id: user.id, name: user.name, email: user.email });
});

// Auth: login
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: 'email and password are required' });
  const user = users.find(u => u.email === email);
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  const ok = bcrypt.compareSync(password, user.passwordHash);
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
  const token = jwt.sign({ sub: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
});

// Users: profile
app.get('/api/users/me', authenticate, (req, res) => {
  const user = req.user;
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json({ id: user.id, name: user.name, email: user.email });
});

// Notifications
app.get('/api/notifications', (req, res) => {
  res.json(notifications);
});

// Jobs
app.get('/api/jobs', (req, res) => {
  res.json(jobs);
});

app.get('/api/jobs/:id', (req, res) => {
  const job = jobs.find(j => j.id === req.params.id);
  if (!job) return res.status(404).json({ error: 'Job not found' });
  res.json(job);
});

// Results
app.get('/api/results', (req, res) => {
  res.json(results);
});

// Papers
app.get('/api/papers', (req, res) => {
  res.json(papers);
});

// Search (simple across titles/fields)
app.get('/api/search', (req, res) => {
  const q = (req.query.q || '').toString().toLowerCase();
  if (!q) return res.json({ jobs: [], results: [], papers: [] });
  const jobMatches = jobs.filter(j => JSON.stringify(j).toLowerCase().includes(q));
  const resultMatches = results.filter(r => JSON.stringify(r).toLowerCase().includes(q));
  const paperMatches = papers.filter(p => JSON.stringify(p).toLowerCase().includes(q));
  res.json({ jobs: jobMatches, results: resultMatches, papers: paperMatches });
});

// Fallback simple items endpoints (kept for compatibility)
let items = [
  { id: 1, name: 'Sample item 1' },
  { id: 2, name: 'Sample item 2' }
];

app.get('/api/items', (req, res) => {
  res.json(items);
});

app.post('/api/items', (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: 'name is required' });
  const id = items.length ? items[items.length - 1].id + 1 : 1;
  const newItem = { id, name };
  items.push(newItem);
  res.status(201).json(newItem);
});

app.listen(port, () => {
  console.log(`Backend API listening on http://localhost:${port}`);
});
