const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const winston = require('winston');
const dotenv = require('dotenv');
const jwt = require('jsonwebtoken');

// Load environment variables from .env file if present
dotenv.config();
const JWT_SECRET = process.env.JWT_SECRET || 'change_me_in_production';

// Configure logger with winston
const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.printf(({ level, message, timestamp }) => {
      return `${timestamp} [${level.toUpperCase()}] ${message}`;
    })
  ),
  transports: [
    new winston.transports.Console()
  ]
});

const app = express();

// Middleware for security headers
app.use(helmet());
// Enable CORS for all origins by default; restrict in production as needed
app.use(cors());
// JSON parsing
app.use(express.json());
// HTTP request logging
app.use(morgan('combined'));
// Rate limiting to protect against abuse
const limiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute window
  max: 100, // Limit each IP to 100 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false
});
app.use(limiter);

// Placeholder in‑memory flight data; in production this would be replaced with a database
const flights = [
  { id: 1, origin: 'LAX', destination: 'JFK', status: 'On Time', aircraft: 'A320', departureTime: '2025-11-07T10:00:00Z', arrivalTime: '2025-11-07T14:00:00Z' },
  { id: 2, origin: 'SFO', destination: 'SEA', status: 'Delayed', aircraft: 'B737', departureTime: '2025-11-07T11:30:00Z', arrivalTime: '2025-11-07T13:30:00Z' },
  { id: 3, origin: 'DXB', destination: 'RUH', status: 'On Time', aircraft: 'A380', departureTime: '2025-11-07T15:00:00Z', arrivalTime: '2025-11-07T18:00:00Z' }
];

// Load ATA21 sample datasets.  These JSON files are generated from the
// provided CSV/Excel samples and reside in backend/data.  In a real
// application you would query a database instead of loading static files.
const pireps = require('./data/ata21_pireps.json');
const ataDocuments = require('./data/ata21_documents.json');

// Placeholder user store; in a real application use a database and hash passwords
const users = [
  { id: 1, username: 'admin', password: 'password', role: 'admin' },
  { id: 2, username: 'ops_manager', password: 'password', role: 'ops' }
];

/**
 * Middleware to authenticate JWT tokens.  Expects the token in the
 * Authorization header as `Bearer <token>`.  Attaches the user object
 * to req.user if valid, otherwise returns 401.
 */
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) {
    return res.status(401).json({ error: 'Missing auth token' });
  }
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
}

/**
 * Calculate simple operational metrics from flight data.
 * Returns an object with total flights and percentage of on‑time vs delayed flights.
 */
function calculateMetrics() {
  const total = flights.length;
  const onTime = flights.filter(f => f.status.toLowerCase() === 'on time').length;
  const delayed = flights.filter(f => f.status.toLowerCase() === 'delayed').length;
  return {
    totalFlights: total,
    onTimePercentage: total > 0 ? (onTime / total * 100).toFixed(1) : '0',
    delayedPercentage: total > 0 ? (delayed / total * 100).toFixed(1) : '0'
  };
}

// Routes

// Health check endpoint; returns overall service status
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// User login – returns a signed JWT on successful authentication
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' });
  }
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  // Sign a token with minimal payload (id and role)
  const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1h' });
  res.json({ token });
});

// List all flights
app.get('/api/flights', authenticateToken, (req, res) => {
  res.json(flights);
});

// Retrieve a single flight by id
app.get('/api/flights/:id', authenticateToken, (req, res, next) => {
  const id = parseInt(req.params.id, 10);
  const flight = flights.find(f => f.id === id);
  if (!flight) {
    const err = new Error('Flight not found');
    err.status = 404;
    return next(err);
  }
  res.json(flight);
});

// Operational metrics endpoint
app.get('/api/metrics', authenticateToken, (req, res) => {
  res.json(calculateMetrics());
});

/**
 * ATA21 PIREPS/MAREPS endpoint.
 * Returns a paginated list of maintenance reports for ATA chapter 21.
 * Supports optional query parameters:
 *   - state: filter by report state (e.g. Open or Closed)
 *   - ata: filter by ATA sub‑chapter (e.g. "21-53")
 *   - search: case‑insensitive search within the description text
 *   - page: page number (1‑based)
 *   - limit: number of records per page (default 50)
 */
app.get('/api/ata21/pireps', authenticateToken, (req, res) => {
  let results = pireps;
  const { state, ata, search, page, limit } = req.query;
  if (state) {
    const s = state.toString().toLowerCase();
    results = results.filter(r => r.state && r.state.toString().toLowerCase() === s);
  }
  if (ata) {
    const prefix = ata.toString();
    results = results.filter(r => r.ata && r.ata.startsWith(prefix));
  }
  if (search) {
    const q = search.toString().toLowerCase();
    results = results.filter(r => (r.description || '').toLowerCase().includes(q));
  }
  const pageNum = parseInt(page, 10) || 1;
  const pageSize = parseInt(limit, 10) || 50;
  const startIndex = (pageNum - 1) * pageSize;
  const paginated = results.slice(startIndex, startIndex + pageSize);
  res.json({ total: results.length, page: pageNum, pageSize, data: paginated });
});

/**
 * ATA21 documents endpoint.
 * Returns a list of Functional Test Documents (FTD) and Service Letters (SL) for ATA 21.
 * Supports optional query parameters:
 *   - type: filter by document type (FTD or SL)
 *   - search: case‑insensitive search within the title
 */
app.get('/api/ata21/documents', authenticateToken, (req, res) => {
  let results = ataDocuments;
  const { type, search } = req.query;
  if (type) {
    const t = type.toString().toUpperCase();
    results = results.filter(doc => doc.article_num && doc.article_num.includes(t));
  }
  if (search) {
    const q = search.toString().toLowerCase();
    results = results.filter(doc => (doc.title || '').toLowerCase().includes(q));
  }
  res.json(results);
});

// Centralized error handler
app.use((err, req, res, next) => {
  logger.error(`${req.method} ${req.originalUrl} - ${err.message}`);
  const status = err.status || 500;
  res.status(status).json({ error: err.message || 'Internal Server Error' });
});

// Start server
const port = process.env.PORT || 4000;
app.listen(port, () => {
  logger.info(`Backend API listening on port ${port}`);
});
