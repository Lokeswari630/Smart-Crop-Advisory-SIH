const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./database.sqlite', (err) => {
  if (err) {
    console.error('Error opening database', err.message);
    return;
  }
  console.log('Connected to SQLite database.\n');
});

// Show all tables data
console.log('=== USERS TABLE ===');
db.all('SELECT * FROM users', [], (err, rows) => {
  if (err) {
    console.error('Error querying users:', err.message);
  } else {
    if (rows.length === 0) {
      console.log('No users found');
    } else {
      console.table(rows);
    }
  }
});

console.log('\n=== CROPS TABLE ===');
db.all('SELECT * FROM crops', [], (err, rows) => {
  if (err) {
    console.error('Error querying crops:', err.message);
  } else {
    if (rows.length === 0) {
      console.log('No crops found');
    } else {
      console.table(rows);
    }
  }
});

console.log('\n=== WEATHER CACHE TABLE ===');
db.all('SELECT * FROM weather_cache', [], (err, rows) => {
  if (err) {
    console.error('Error querying weather_cache:', err.message);
  } else {
    if (rows.length === 0) {
      console.log('No weather cache found');
    } else {
      console.table(rows);
    }
  }
  
  // Close database connection
  db.close((err) => {
    if (err) {
      console.error('Error closing database', err.message);
    } else {
      console.log('\nDatabase connection closed.');
    }
  });
});
