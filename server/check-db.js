const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./database.sqlite', (err) => {
  if (err) {
    console.error('Error opening database', err.message);
  } else {
    console.log('Connected to SQLite database.');
  }
});

// Check tables
db.all("SELECT name FROM sqlite_master WHERE type='table'", (err, tables) => {
  if (err) {
    console.error('Error getting tables:', err);
  } else {
    console.log('Tables in database:', tables);
    
    // Check users table structure
    db.all("PRAGMA table_info(users)", (err, columns) => {
      if (err) {
        console.error('Error getting users table info:', err);
      } else {
        console.log('Users table structure:', columns);
        
        // Check if there's any data in users table
        db.all("SELECT * FROM users", (err, rows) => {
          if (err) {
            console.error('Error querying users:', err);
          } else {
            console.log('Users in database:', rows.length);
            if (rows.length > 0) {
              console.log('Sample user data:', rows[0]);
            }
          }
          db.close();
        });
      }
    });
  }
});
