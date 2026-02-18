import Database from 'better-sqlite3';
import * as fs from 'fs';
import * as path from 'path';
import bcrypt from 'bcryptjs';

const dbDir = path.join(process.cwd(), 'data');
const dbPath = path.join(dbDir, 'instsecinvest.db');

// Ensure data directory exists
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

// Create database connection
const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

// Create users table with role
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    name TEXT NOT NULL,
    role TEXT DEFAULT 'user',
    plan TEXT DEFAULT 'basic',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Add role column if it doesn't exist (for existing databases)
try {
  db.exec(`ALTER TABLE users ADD COLUMN role TEXT DEFAULT 'user';`);
} catch (e) {
  // Column already exists
}

// Add plan column if it doesn't exist
try {
  db.exec(`ALTER TABLE users ADD COLUMN plan TEXT DEFAULT 'basic';`);
} catch (e) {
  // Column already exists
}

// Create sessions table for NextAuth
db.exec(`
  CREATE TABLE IF NOT EXISTS sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    expires_at DATETIME NOT NULL,
    session_token TEXT UNIQUE NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );
`);

// Create saved_products table (for user dashboard)
db.exec(`
  CREATE TABLE IF NOT EXISTS saved_products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    product_id TEXT NOT NULL,
    product_type TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE(user_id, product_id)
  );
`);

// Create payments table for tracking Stripe payments
db.exec(`
  CREATE TABLE IF NOT EXISTS payments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    stripe_session_id TEXT,
    stripe_subscription_id TEXT,
    stripe_customer_id TEXT,
    amount INTEGER NOT NULL,
    currency TEXT DEFAULT 'usd',
    plan TEXT NOT NULL,
    billing_period TEXT NOT NULL,
    status TEXT DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );
`);

// Create admin user
const adminEmail = 'admin@instsecinvest.com';
const adminPassword = bcrypt.hashSync('@Abc123456', 10);
const adminName = 'Admin';

const existingAdmin = db.prepare('SELECT id FROM users WHERE email = ? COLLATE NOCASE').get(adminEmail);

if (!existingAdmin) {
  db.prepare('INSERT INTO users (email, password, name, role) VALUES (?, ?, ?, ?)').run(
    adminEmail,
    adminPassword,
    adminName,
    'admin'
  );
  console.log('✅ Admin user created: admin@instsecinvest.com / @Abc123456');
} else {
  // Update existing admin to ensure role is set
  db.prepare('UPDATE users SET role = ?, password = ?, email = ? WHERE email = ? COLLATE NOCASE').run(
    'admin',
    adminPassword,
    adminEmail,
    adminEmail
  );
  console.log('ℹ️  Admin user updated');
}

console.log('✅ Database initialized successfully at:', dbPath);

db.close();
