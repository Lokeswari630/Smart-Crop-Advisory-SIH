const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('../database.sqlite', (err) => {
  if (err) {
    console.error('Error opening database', err.message);
  } else {
    console.log('Connected to SQLite database.');
  }
});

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
  `, (err) => {
    if (err) {
      console.error('Error creating users table', err.message);
    } else {
      console.log('Users table ready.');
    }
  });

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
  `, (err) => {
    if (err) {
      console.error('Error creating crops table', err.message);
    } else {
      console.log('Crops table ready.');
    }
  });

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
  `, (err) => {
    if (err) {
      console.error('Error creating weather_cache table', err.message);
    } else {
      console.log('Weather cache table ready.');
    }
  });

  console.log('Database initialization complete.');
});

db.close();
