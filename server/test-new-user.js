const http = require('http');

const testData = {
  name: 'New Test User',
  mobile: '8888888888',
  location: 'New Test Location',
  role: 'farmer',
  experience: '0-2'
};

const postData = JSON.stringify(testData);

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/auth/register',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(postData)
  }
};

const req = http.request(options, (res) => {
  console.log(`Status Code: ${res.statusCode}`);
  
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('Registration Response:', data);
    
    // Check database after registration
    const sqlite3 = require('sqlite3').verbose();
    const db = new sqlite3.Database('./database.sqlite');
    
    db.all("SELECT * FROM users WHERE mobile = ?", [testData.mobile], (err, rows) => {
      if (err) {
        console.error('Error checking database:', err);
      } else {
        console.log('Database check - New user found:', rows.length > 0 ? rows[0] : 'No user found');
      }
      db.close();
    });
  });
});

req.on('error', (error) => {
  console.error('Request Error:', error);
});

req.write(postData);
req.end();
