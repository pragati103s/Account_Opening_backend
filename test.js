const express = require('express');
const { Pool } = require('pg');
// const bcrypt = require('bcrypt');
const app = express();

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'account_opening_db',
  password: 14328,
  port: 5432
});

app.use(express.json());

app.post('/login', async (req, res) => {
  const { user_name, password } = req.body;

  // Step 1: Retrieve the hashed password from the database
  try {
    const query = 'SELECT sno, user_name, password FROM login WHERE user_name =  $1';
    const { rows } = await pool.query(query, [user_name]);

    if (rows.length === 0) {
      return res.status(401).json({ success: false, message: 'User not found' });
    }

    const user = rows[0];
    // const hashedPassword = user.password;

    // // Step 2: Compare the provided password with the hashed password
    // const isPasswordValid = await bcrypt.compare(password, hashedPassword);

    // if (isPasswordValid) {
    //   // Passwords match; user is authenticated
    //   return res.json({ success: true, message: 'Login successful' });
    // } else {
    //   // Passwords don't match; authentication failed
    //   return res.status(401).json({ success: false, message: 'Invalid password' });
    // }
  } catch (error) {
    console.error('Error during login:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

app.listen(5000, () => {
  console.log('Server is running on port 5000');
});
