const http = require('http');

const testData = {
  name: 'Test User',
  mobile: '9999999999',
  location: 'Test Location',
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
  console.log(`Headers: ${JSON.stringify(res.headers)}`);
  
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('Response Body:', data);
    
    // Now test login
    const loginData = JSON.stringify({ mobile: testData.mobile });
    
    const loginOptions = {
      hostname: 'localhost',
      port: 5000,
      path: '/api/auth/login',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(loginData)
      }
    };
    
    const loginReq = http.request(loginOptions, (loginRes) => {
      console.log(`\nLogin Status Code: ${loginRes.statusCode}`);
      
      let loginDataResponse = '';
      loginRes.on('data', (chunk) => {
        loginDataResponse += chunk;
      });
      
      loginRes.on('end', () => {
        console.log('Login Response Body:', loginDataResponse);
      });
    });
    
    loginReq.on('error', (error) => {
      console.error('Login Request Error:', error);
    });
    
    loginReq.write(loginData);
    loginReq.end();
  });
});

req.on('error', (error) => {
  console.error('Request Error:', error);
});

req.write(postData);
req.end();
