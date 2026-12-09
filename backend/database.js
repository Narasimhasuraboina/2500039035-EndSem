const mysql = require('mysql2/promise');
require('dotenv').config();
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'student_grievance',
  waitForConnections: true,
  connectionLimit: 10,
  // Local development only: allow MySQL 8 public-key retrieval.
  allowPublicKeyRetrieval: true
});
module.exports = pool;
