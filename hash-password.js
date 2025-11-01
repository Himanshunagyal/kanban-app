const bcrypt = require('bcryptjs'); // or 'bcrypt' if that's what your project uses

const password = 'Admin@123'; // replace with your secure password
const saltRounds = 10;

bcrypt.hash(password, saltRounds, (err, hash) => {
  if (err) {
    console.error('Error hashing password:', err);
    return;
  }
  console.log('Hashed Password:', hash);
});
