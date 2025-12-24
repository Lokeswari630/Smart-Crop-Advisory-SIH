const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');

console.log('=== DATABASE VERIFICATION ===\n');

// Check if database file exists
const dbPath = './database.sqlite';
if (fs.existsSync(dbPath)) {
  const stats = fs.statSync(dbPath);
  console.log(`Database file exists: ${dbPath}`);
  console.log(`File size: ${stats.size} bytes`);
  console.log(`Last modified: ${stats.mtime}\n`);
} else {
  console.log('Database file does not exist!');
  return;
}

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
    return;
  }
  console.log('Database connection successful\n');
});

// Check tables
db.all("SELECT name FROM sqlite_master WHERE type='table'", (err, tables) => {
  if (err) {
    console.error('Error getting tables:', err);
    return;
  }
  
  console.log('Tables found:');
  tables.forEach(table => console.log(`- ${table.name}`));
  
  // Check weather cache specifically
  db.all("SELECT COUNT(*) as count FROM weather_cache", (err, result) => {
    if (err) {
      console.error('Error counting weather_cache records:', err);
      db.close();
      return;
    }
    
    console.log(`\nWeather cache records: ${result[0].count}`);
    
    if (result[0].count > 0) {
      db.all("SELECT * FROM weather_cache", (err, records) => {
        if (err) {
          console.error('Error getting weather records:', err);
          db.close();
          return;
        }
        
        console.log('\nWeather cache data:');
        records.forEach((record, i) => {
          console.log(`${i+1}. Location: ${record.location}, Temp: ${record.temperature}, Humidity: ${record.humidity}, Desc: ${record.description}, Fetched: ${record.fetched_at}`);
        });
        
        console.log('\n=== VERIFICATION COMPLETE ===');
        console.log('Data IS stored in the database. If VS Code SQLite extension is not showing it:');
        console.log('1. Refresh the SQLite extension view');
        console.log('2. Close and reopen the database.sqlite file');
        console.log('3. Restart VS Code if needed');
        
        db.close();
      });
    } else {
      console.log('No weather cache records found');
      db.close();
    }
  });
});
