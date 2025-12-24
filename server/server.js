const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-key';

// Middleware
app.use(cors());
app.use(express.json());

// SQLite database
const db = new sqlite3.Database('./database.sqlite', (err) => {
  if (err) {
    console.error('Error opening database', err.message);
  } else {
    console.log('Connected to SQLite database.');
  }
});

// Initialize tables (if not exists)
db.serialize(() => {
  // Users table
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      mobile TEXT UNIQUE NOT NULL,
      email TEXT,
      location TEXT,
      role TEXT NOT NULL CHECK (role IN ('farmer', 'officer', 'buyer')),
      password TEXT NOT NULL,
      experience TEXT,
      organization TEXT,
      buyer_type TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Crops table (for sell crops)
  db.run(`
    CREATE TABLE IF NOT EXISTS crops (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      crop_type TEXT NOT NULL,
      quantity REAL NOT NULL,
      price_per_quintal REAL NOT NULL,
      quality TEXT,
      harvest_date DATE,
      description TEXT,
      is_organic INTEGER DEFAULT 0,
      status TEXT DEFAULT 'available' CHECK (status IN ('available', 'reserved', 'sold')),
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    )
  `);

  // Weather cache table
  db.run(`
    CREATE TABLE IF NOT EXISTS weather_cache (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      location TEXT UNIQUE NOT NULL,
      temperature REAL,
      humidity REAL,
      description TEXT,
      fetched_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
});

// Utility: generate JWT token
const generateToken = (user) => {
  return jwt.sign({ id: user.id, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
};

// Utility: verify JWT token
const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Token required' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid token' });
    req.user = user;
    next();
  });
};

// Routes

// Register
app.post('/api/auth/register', async (req, res) => {
  const { name, mobile, email, location, role, experience, organization, buyerType } = req.body;
  if (!name || !mobile || !role) {
    return res.status(400).json({ error: 'Name, mobile, and role are required' });
  }

  const hashedPassword = await bcrypt.hash('defaultPassword', 10); // For demo; replace with OTP flow

  db.run(
    `INSERT INTO users (name, mobile, email, location, role, experience, organization, buyer_type, password) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [name, mobile, email, location, role, experience, organization, buyerType, hashedPassword],
    function(err) {
      if (err) {
        if (err.message.includes('UNIQUE constraint failed')) {
          return res.status(409).json({ error: 'Mobile already registered' });
        }
        return res.status(500).json({ error: err.message });
      }
      const user = { id: this.lastID, name, mobile, email, location, role, experience };
      const token = generateToken(user);
      res.json({ user, token });
    }
  );
});

// Login (mobile OTP mock)
app.post('/api/auth/login', async (req, res) => {
  const { mobile } = req.body;
  if (!mobile) return res.status(400).json({ error: 'Mobile is required' });

  db.get('SELECT * FROM users WHERE mobile = ?', [mobile], async (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'User not found' });

    // For demo: accept any mobile as valid OTP
    const user = { id: row.id, name: row.name, mobile: row.mobile, email: row.email, location: row.location, role: row.role, experience: row.experience };
    const token = generateToken(user);
    res.json({ user, token });
  });
});

// Get current user profile
app.get('/api/user/profile', verifyToken, (req, res) => {
  db.get('SELECT id, name, mobile, email, location, role, experience, organization, buyer_type FROM users WHERE id = ?', [req.user.id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'User not found' });
    res.json(row);
  });
});

// Update user profile
app.put('/api/user/profile', verifyToken, (req, res) => {
  const { name, email, location, experience, organization, buyerType } = req.body;
  db.run(
    `UPDATE users SET name = ?, email = ?, location = ?, experience = ?, organization = ?, buyer_type = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
    [name, email, location, experience, organization, buyerType, req.user.id],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Profile updated' });
    }
  );
});

// Sell crop
app.post('/api/crops', verifyToken, (req, res) => {
  const { cropType, quantity, pricePerQuintal, quality, harvestDate, description, isOrganic } = req.body;
  if (!cropType || !quantity || !pricePerQuintal) {
    return res.status(400).json({ error: 'Crop type, quantity, and price are required' });
  }

  db.run(
    `INSERT INTO crops (user_id, crop_type, quantity, price_per_quintal, quality, harvest_date, description, is_organic) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [req.user.id, cropType, quantity, pricePerQuintal, quality, harvestDate, description, isOrganic ? 1 : 0],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, message: 'Crop listed successfully' });
    }
  );
});

// Get user's crops
app.get('/api/crops/my', verifyToken, (req, res) => {
  db.all('SELECT * FROM crops WHERE user_id = ? ORDER BY created_at DESC', [req.user.id], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Get weather by location (cached)
app.get('/api/weather', (req, res) => {
  const { location } = req.query;
  if (!location) return res.status(400).json({ error: 'Location is required' });

  // Check cache first (valid for 1 hour)
  db.get('SELECT * FROM weather_cache WHERE location = ? AND fetched_at > datetime("now", "-1 hour")', [location], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (row) return res.json({ temperature: row.temperature, humidity: row.humidity, description: row.description });

    // If not cached or expired, fetch from external API (OpenWeatherMap as example)
    // Placeholder: return mock data
    const mockWeather = { temperature: 28, humidity: 65, description: 'Partly cloudy' };
    // Cache it
    db.run(
      `INSERT OR REPLACE INTO weather_cache (location, temperature, humidity, description, fetched_at) VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP)`,
      [location, mockWeather.temperature, mockWeather.humidity, mockWeather.description],
      (err) => {
        if (err) console.error('Failed to cache weather:', err.message);
      }
    );
    res.json(mockWeather);
  });
});

// Default route
app.get('/', (req, res) => {
  res.send('Smart Crop Advisory Backend is running');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
