// server.js
const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const port = 3000;

const app = express();
app.use(bodyParser.json());
app.listen(port, () => {
  console.log(` Server running on port ${port}`);
});

//  MySQL Connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '102006', // change to your actual password
  database: 'opena'
});

db.connect(err => {
  if (err) {
    console.error('Database connection failed:', err);
    process.exit(1);
  }
  console.log(' Connected to MySQL database');
});

//  GET all users
app.get('/users', (req, res) => {
  db.query('SELECT * FROM users', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

//  GET all products
app.get('/products', (req, res) => {
  db.query('SELECT * FROM products', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

//  POST new user
app.post('/users', (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ message: 'All fields required' });

  const sql = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
  db.query(sql, [name, email, password], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'User added', user_id: result.insertId });
  });
});

//  POST new product
app.post('/products', (req, res) => {
  const { name, description, price } = req.body;
  if (!name || !price)
    return res.status(400).json({ message: 'Name and price required' });

  const sql = 'INSERT INTO products (name, description, price) VALUES (?, ?, ?)';
  db.query(sql, [name, description, price], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Product added', product_id: result.insertId });
  });
});

//  PUT (update) user
app.put('/users/:id', (req, res) => {
  const { name, email, password } = req.body;
  const sql = 'UPDATE users SET name=?, email=?, password=? WHERE user_id=?';
  db.query(sql, [name, email, password, req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'User updated', affectedRows: result.affectedRows });
  });
});

//  PUT (update) product
app.put('/products/:id', (req, res) => {
  const { name, description, price } = req.body;
  const sql = 'UPDATE products SET name=?, description=?, price=? WHERE product_id=?';
  db.query(sql, [name, description, price, req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Product updated', affectedRows: result.affectedRows });
  });
});

//  DELETE user
app.delete('/users/:id', (req, res) => {
  const sql = 'DELETE FROM users WHERE user_id=?';
  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'User deleted', affectedRows: result.affectedRows });
  });
});

//  DELETE product
app.delete('/products/:id', (req, res) => {
  const sql = 'DELETE FROM products WHERE product_id=?';
  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Product deleted', affectedRows: result.affectedRows });
  });
});
