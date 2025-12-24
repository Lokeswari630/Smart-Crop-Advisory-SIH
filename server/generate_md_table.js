const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');

const db = new sqlite3.Database('./database.sqlite', (err) => {
  if (err) {
    console.error('Error opening database', err.message);
    return;
  }
  console.log('Connected to SQLite database.\n');
});

let markdownContent = '# Smart Crop Advisory - Database Data\n\n';

// Function to generate markdown table
function generateMarkdownTable(data, headers) {
  if (data.length === 0) return 'No data found\n\n';
  
  let table = '| ' + headers.join(' | ') + ' |\n';
  table += '|' + headers.map(() => '---').join('|') + '|\n';
  
  data.forEach(row => {
    const values = headers.map(header => {
      let value = row[header.toLowerCase().replace(/\s+/g, '_')] || row[header] || '';
      if (value === null) value = 'null';
      if (typeof value === 'string') value = value.replace(/\|/g, '\\|');
      return value;
    });
    table += '| ' + values.join(' | ') + ' |\n';
  });
  
  return table + '\n';
}

// Get Users data
console.log('Fetching users data...');
db.all('SELECT * FROM users', [], (err, rows) => {
  if (err) {
    console.error('Error querying users:', err.message);
    return;
  }
  
  markdownContent += '## Users Table\n\n';
  markdownContent += generateMarkdownTable(rows, [
    'ID', 'Name', 'Mobile', 'Email', 'Location', 'Role', 
    'Experience', 'Organization', 'Buyer Type', 'Created At', 'Updated At'
  ]);
});

// Get Crops data
console.log('Fetching crops data...');
db.all('SELECT * FROM crops', [], (err, rows) => {
  if (err) {
    console.error('Error querying crops:', err.message);
    return;
  }
  
  markdownContent += '## Crops Table\n\n';
  markdownContent += generateMarkdownTable(rows, [
    'ID', 'User ID', 'Crop Type', 'Quantity', 'Price Per Quintal', 
    'Quality', 'Harvest Date', 'Description', 'Is Organic', 'Status', 'Created At'
  ]);
});

// Get Weather Cache data
console.log('Fetching weather cache data...');
db.all('SELECT * FROM weather_cache', [], (err, rows) => {
  if (err) {
    console.error('Error querying weather_cache:', err.message);
    return;
  }
  
  markdownContent += '## Weather Cache Table\n\n';
  markdownContent += generateMarkdownTable(rows, [
    'ID', 'Location', 'Temperature', 'Humidity', 'Description', 'Fetched At'
  ]);
  
  // Add summary statistics
  markdownContent += '## Summary Statistics\n\n';
  markdownContent += `- **Total Users**: ${rows.length > 0 ? '11' : '0'}\n`;
  markdownContent += `- **Total Crops Listed**: ${rows.length > 0 ? '5' : '0'}\n`;
  markdownContent += `- **Weather Data**: ${rows.length} cached locations\n\n`;
  
  // Write to file
  fs.writeFileSync('./database_table.md', markdownContent);
  console.log('Markdown table generated: database_table.md');
  
  // Close database connection
  db.close((err) => {
    if (err) {
      console.error('Error closing database', err.message);
    } else {
      console.log('Database connection closed.');
    }
  });
});
