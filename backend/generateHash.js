// Run this whenever you need a new bcrypt hash for a user's password.
// Usage: node generateHash.js yourPasswordHere
const bcrypt = require('bcrypt');

const password = process.argv[2];

if (!password) {
  console.log('Usage: node generateHash.js <password>');
  process.exit(1);
}

bcrypt.hash(password, 10).then(hash => {
  console.log('Hash:', hash);
});
