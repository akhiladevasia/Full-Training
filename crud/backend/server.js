
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// DATABASE CONNECTION
const db = new sqlite3.Database('./bank.db', (err) => {
  if (err) {
    console.error('Database connection error:', err.message);
  } else {
    console.log('Connected to SQLite database');
  }
});



// CREATE TABLE
db.run(`
  CREATE TABLE IF NOT EXISTS accounts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    balance REAL
  )
`, (err) => {

  if (err) {
    console.error(err.message);
    return;
  }

  // ADD MISSING COLUMNS
  const columns = [
    ['location', 'TEXT'],
    ['productordered', 'TEXT'],
    ['amountpaid', 'REAL']
  ];

  db.all("PRAGMA table_info(accounts)", [], (err, rows) => {

    if (err) {
      console.error(err.message);
      return;
    }

    columns.forEach(([column, type]) => {

      const exists = rows.some(
        row => row.name === column
      );

      if (!exists) {

        db.run(
          `ALTER TABLE accounts ADD COLUMN ${column} ${type}`,
          (err) => {
            if (err) {
              console.error(err.message);
            } else {
              console.log(`${column} column added successfully`);
            }
          }
        );

      }

    });

  });

});


 // CREATE ACCOUNT
app.post('/accounts', (req, res) => {

  console.log("POST REQUEST RECEIVED");
  console.log("REQUEST BODY:", req.body);

  const {
    name,
    balance,
    location,
    prodordered,
    amountpaid
  } = req.body;

  const sql = `
    INSERT INTO accounts
    (name, balance, location, productordered, amountpaid)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.run(sql, [
    name,
    balance || 0,
    location,
    prodordered,
    amountpaid
  ], function(err) {

    if (err) {

      console.error("INSERT ERROR:", err.message);

      return res.status(500).json({
        error: err.message
      });

    }

    console.log("Account inserted successfully!");
    console.log("New ID:", this.lastID);

    res.status(201).json({
      message: "Account created successfully",
      id: this.lastID,
      name,
      balance,
      location,
      prodordered,
      amountpaid
    });

  });

});

// READ ALL ACCOUNTS
app.get('/accounts', (req, res) => {

  const sql = `
    SELECT
      id,
      name,
      balance,
      location,
      productordered AS prodordered,
      amountpaid
    FROM accounts
  `;

  db.all(sql, [], (err, rows) => {

    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json(rows);

  });

});

// UPDATE ACCOUNT
app.put('/accounts/:id', (req, res) => {

  const {
    name,
    balance,
    location,
    prodordered,
    amountpaid
  } = req.body;

  const sql = `
    UPDATE accounts
    SET
      name = ?,
      balance = ?,
      location = ?,
      productordered = ?,
      amountpaid = ?
    WHERE id = ?
  `;

  db.run(sql, [
    name,
    balance || 0,
    location,
    prodordered,
    amountpaid,
    req.params.id
  ], function(err) {

    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({
      updated: this.changes
    });

  });

});

// DELETE ACCOUNT
app.delete('/accounts/:id', (req, res) => {

  db.run(
    'DELETE FROM accounts WHERE id = ?',
    [req.params.id],
    function(err) {

      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.json({
        deleted: this.changes
      });

    }
  );

});

// START SERVER
app.listen(5000, () => {
  console.log('Server running on port 5000');
});
