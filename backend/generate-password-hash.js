const bcrypt = require('bcryptjs');

/**
 * Generate a bcrypt hash for a password
 * Usage: node generate-password-hash.js <password>
 * 
 * Example: node generate-password-hash.js Admin@123
 */

const password = process.argv[2];

if (!password) {
  console.error('❌ Error: Please provide a password as an argument');
  console.error('Usage: node generate-password-hash.js <password>');
  console.error('Example: node generate-password-hash.js Admin@123');
  process.exit(1);
}

const saltRounds = 10;

bcrypt.hash(password, saltRounds, (err, hash) => {
  if (err) {
    console.error('❌ Error generating hash:', err);
    process.exit(1);
  }
  
  console.log('✅ Password hash generated successfully!\n');
  console.log('Hash:', hash);
  console.log('\n📝 Use this hash in your SQL UPDATE command:\n');
  console.log(`UPDATE users SET password_hash = '${hash}' WHERE email = 'admin@hospital.com';\n`);
  console.log('Or paste it directly into the database using phpMyAdmin/MySQL Client.\n');
});
