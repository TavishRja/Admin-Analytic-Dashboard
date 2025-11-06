const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const User = require('./models/User');
const analyticsRouter = require('./routes/analytics');
const auth = require("./middleware/auth");


const app = express();
app.use(cors());
app.use(bodyParser.json());

const JWT_SECRET = process.env.JWT_SECRET || 'demo_secret_key';
const MONGODB_URI = process.env.MONGODB_URI || '';

async function connectDb() {
  if (!MONGODB_URI) {
    console.log('MONGODB_URI not provided — backend will use in-memory sample data.');
    return;
  }
  try {
    await mongoose.connect(MONGODB_URI, {useNewUrlParser:true, useUnifiedTopology:true});
    console.log('Connected to MongoDB');
  } catch (err) {
    console.warn('Failed to connect to MongoDB:', err.message);
  }
}

connectDb();

// const auth = require("./middleware/auth");

app.get("/api/stats", auth, (req, res) => {
  res.json({
    totalUsers: 1223,
    sales: 8900,
    performance: 92
  });
});


// Simple auth endpoints for demo (no registration)
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  // For demo we'll check in DB; fallback to hardcoded admin
  let user = null;
  if (mongoose.connection.readyState === 1) {
    user = await User.findOne({ email });
  }
  if (!user) {
    if (email === 'admin@example.com' && password === 'admin123') {
      const token = jwt.sign({ email, role: 'admin' }, JWT_SECRET, { expiresIn: '8h' });
      return res.json({ token, user: { email, role: 'admin', name: 'Demo Admin' } });
    }
    return res.status(401).json({ message: 'Invalid credentials (demo mode)' });
  }
  // compare password (user.password is hashed)
  // skipping hashing for brevity in demo
  if (password !== user.password) return res.status(401).json({ message: 'Invalid credentials' });
  const token = jwt.sign({ id: user._id, role: user.role || 'admin', email: user.email }, JWT_SECRET, { expiresIn: '8h' });
  res.json({ token, user: { email: user.email, role: user.role, name: user.name } });
});

// middleware
function requireAdmin(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ message: 'Missing authorization' });
  const token = auth.split(' ')[1];
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    if (payload.role !== 'admin') return res.status(403).json({ message: 'Admin access required' });
    req.user = payload;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }
}

app.use('/api/analytics', requireAdmin, analyticsRouter);

// Fallback health
app.get('/api/health', (req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log('Server started on', PORT));
