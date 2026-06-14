const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
require('dotenv').config();

/**
 * Initialize Admin User
 * This script creates or updates the admin user with the correct password hash
 * 
 * Usage: node initialize-admin.js <password>
 * Example: node initialize-admin.js Admin@123
 */

const password = process.argv[2] || 'Admin@123';

(async () => {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME
    });

    console.log('✅ Connected to database\n');

    // Generate password hash
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    // Check if admin exists
    const [existingAdmin] = await connection.execute(
      'SELECT id FROM users WHERE email = ?',
      ['admin@hospital.com']
    );

    if (existingAdmin.length > 0) {
      // Update existing admin
      await connection.execute(
        'UPDATE users SET password_hash = ? WHERE email = ?',
        [passwordHash, 'admin@hospital.com']
      );
      console.log('✅ Admin password updated successfully!');
    } else {
      // Create new admin
      await connection.execute(
        'INSERT INTO users (username, email, password_hash, full_name, phone, user_type, is_active) VALUES (?, ?, ?, ?, ?, ?, ?)',
        ['admin_user', 'admin@hospital.com', passwordHash, 'System Admin', '+1234567899', 'admin', 1]
      );
      console.log('✅ Admin user created successfully!');

      // Get the user ID and create admin record
      const [newUser] = await connection.execute(
        'SELECT id FROM users WHERE email = ?',
        ['admin@hospital.com']
      );

      if (newUser.length > 0) {
        await connection.execute(
          'INSERT INTO admins (user_id, role, permissions) VALUES (?, ?, ?)',
          [newUser[0].id, 'super_admin', JSON.stringify({ all: true })]
        );
        console.log('✅ Admin role assigned!\n');
      }
    }

    console.log('📝 Login Credentials:');
    console.log(`   Email: admin@hospital.com`);
    console.log(`   Password: ${password}\n`);

    await connection.end();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
})();
