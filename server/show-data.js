const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./database.sqlite', (err) => {
  if (err) {
    console.error('Error opening database', err.message);
    return;
  }
  console.log('=== DATABASE CONTENT ===\n');
});

// Show users
db.all('SELECT * FROM users', (err, users) => {
  if (err) {
    console.error('Error getting users:', err);
    return;
  }
  
  console.log(`TOTAL USERS: ${users.length}\n`);
  console.log('USERS:');
  console.log('ID | Name           | Mobile    | Role    | Location          | Experience | Created At');
  console.log('---|----------------|-----------|---------|-------------------|------------|------------');
  
  users.forEach(user => {
    const name = (user.name || '').padEnd(15);
    const mobile = (user.mobile || '').padEnd(9);
    const role = (user.role || '').padEnd(7);
    const location = (user.location || '').padEnd(17);
    const experience = (user.experience || 'N/A').padEnd(10);
    const created = (user.created_at || '').substring(0, 10);
    
    console.log(`${user.id.toString().padEnd(2)} | ${name} | ${mobile} | ${role} | ${location} | ${experience} | ${created}`);
  });
  
  // Show crops
  db.all('SELECT * FROM crops', (err, crops) => {
    if (err) {
      console.error('Error getting crops:', err);
      db.close();
      return;
    }
    
    console.log(`\n\nTOTAL CROPS: ${crops.length}\n`);
    if (crops.length > 0) {
      console.log('CROPS:');
      console.log('ID | User ID | Crop Type | Quantity | Price/Quintal | Status | Created At');
      console.log('---|---------|-----------|----------|---------------|--------|------------');
      
      crops.forEach(crop => {
        const cropType = (crop.crop_type || '').padEnd(10);
        const quantity = crop.quantity ? crop.quantity.toString().padEnd(8) : 'N/A'.padEnd(8);
        const price = crop.price_per_quintal ? crop.price_per_quintal.toString().padEnd(12) : 'N/A'.padEnd(12);
        const status = (crop.status || '').padEnd(6);
        const created = (crop.created_at || '').substring(0, 10);
        
        console.log(`${crop.id.toString().padEnd(2)} | ${crop.user_id.toString().padEnd(7)} | ${cropType} | ${quantity} | ${price} | ${status} | ${created}`);
      });
    } else {
      console.log('No crops listed yet.');
    }
    
    // Show weather cache
    db.all('SELECT * FROM weather_cache', (err, weather) => {
      if (err) {
        console.error('Error getting weather cache:', err);
        db.close();
        return;
      }
      
      console.log(`\n\nWEATHER CACHE: ${weather.length} entries\n`);
      if (weather.length > 0) {
        console.log('WEATHER:');
        console.log('ID | Location    | Temp | Humidity | Description       | Fetched At');
        console.log('---|-------------|------|----------|-------------------|------------');
        
        weather.forEach(w => {
          const location = (w.location || '').padEnd(11);
          const temp = w.temperature ? w.temperature.toString().padEnd(4) : 'N/A'.padEnd(4);
          const humidity = w.humidity ? w.humidity.toString().padEnd(8) : 'N/A'.padEnd(8);
          const description = (w.description || '').padEnd(17);
          const fetched = (w.fetched_at || '').substring(0, 10);
          
          console.log(`${w.id.toString().padEnd(2)} | ${location} | ${temp} | ${humidity} | ${description} | ${fetched}`);
        });
      } else {
        console.log('No weather data cached yet.');
      }
      
      console.log('\n=== END DATABASE CONTENT ===');
      db.close();
    });
  });
});
