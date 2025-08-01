// backend/config/db.js
const mysql = require('mysql2');
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'root',   // put your password
  database: 'laptop_service'
});

db.connect(err => {
  if (err) {
    console.error('DB connection failed:', err.message);
  } else {
    console.log('Connected to MySQL DB.');
  }
});

module.exports = db;
