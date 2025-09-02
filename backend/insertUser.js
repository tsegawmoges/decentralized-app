const bcrypt = require('bcrypt');
const { Pool } = require('pg');

const pool = new Pool({
   const pool = new Pool({
    user: 'postgres',           // Your PostgreSQL username
    host: 'localhost',          // Usually 'localhost'
    database: 'login_db',  // Your database name
    password: '2121',   // Your PostgreSQL password
    port: 5432,                 // Default PostgreSQL port
});

const insertUser = async () => {
    const hashedPassword = await bcrypt.hash('your_password', 10);
    await pool.query('INSERT INTO users (email, password) VALUES ($1, $2)', ['test@example.com', hashedPassword]);
    console.log('User inserted');
    await pool.end();
};

insertUser().catch(console.error);