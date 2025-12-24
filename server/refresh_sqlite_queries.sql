-- Refresh all tables with data
-- Run these queries in your SQLite editor to populate the empty tables

-- Show all users data
SELECT * FROM users;

-- Show all crops data  
SELECT * FROM crops;

-- Show all weather cache data
SELECT * FROM weather_cache;

-- Show summary statistics
SELECT 
  'Users' as table_name, 
  COUNT(*) as record_count 
FROM users
UNION ALL
SELECT 
  'Crops' as table_name, 
  COUNT(*) as record_count 
FROM crops
UNION ALL
SELECT 
  'Weather Cache' as table_name, 
  COUNT(*) as record_count 
FROM weather_cache;
