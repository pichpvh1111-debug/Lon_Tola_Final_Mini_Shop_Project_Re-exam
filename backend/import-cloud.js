const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function importDB() {
  // Use environment variables or prompt
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || 'defaultdb',
    ssl: { rejectUnauthorized: false }
  });

  console.log('Connected to Aiven cloud database!');

  const sqlFile = path.join(__dirname, 'database.sql');
  let sql = fs.readFileSync(sqlFile, 'utf8');

  // Remove CREATE DATABASE and USE statements as Aiven uses defaultdb
  sql = sql.replace(/CREATE DATABASE.*?;/gi, '');
  sql = sql.replace(/USE.*?;/gi, '');

  const statements = sql.split(';').map(s => s.trim()).filter(s => s.length > 0);

  for (const statement of statements) {
    try {
      await connection.query(statement);
    } catch (err) {
      console.error('Error executing statement:', err.message);
    }
  }

  console.log('Database tables and sample data imported successfully!');
  await connection.end();
}

importDB().catch(console.error);