// backend/routes/serviceRoutes.js
const express = require('express');
const router = express.Router();
const db = require('../config/db'); // Ensure this file exists and exports the db connection

// Dashboard Route
router.get('/dashboard', (req, res) => {
  const stats = {
    totalServices: 0,
    pending: 0,
    completed: 0,
    totalRevenue: 0,
    customers: 0
  };

  db.query('SELECT COUNT(*) AS total FROM services', (err, result1) => {
    if (err) return res.status(500).json({ error: 'Total services query failed' });
    stats.totalServices = result1[0].total;

    db.query("SELECT COUNT(*) AS pending FROM services WHERE ServiceStatus = 'Pending'", (err, result2) => {
      if (err) return res.status(500).json({ error: 'Pending query failed' });
      stats.pending = result2[0].pending;

      db.query("SELECT COUNT(*) AS completed FROM services WHERE ServiceStatus = 'Completed'", (err, result3) => {
        if (err) return res.status(500).json({ error: 'Completed query failed' });
        stats.completed = result3[0].completed;

        db.query('SELECT COUNT(DISTINCT CustomerID) AS customers FROM services', (err, result4) => {
          if (err) return res.status(500).json({ error: 'Customers query failed' });
          stats.customers = result4[0].customers;

          db.query('SELECT SUM(Revenue) AS revenue FROM services', (err, result5) => {
            if (err) return res.status(500).json({ error: 'Revenue query failed' });
            stats.totalRevenue = result5[0].revenue || 0;

            res.json(stats);
          });
        });
      });
    });
  });
});

// List all services (needed for frontend GET /)
router.get('/', (req, res) => {
  db.query('SELECT * FROM services', (err, results) => {
    if (err) return res.status(500).json({ error: 'Fetch services failed' });
    res.json(results);
  });
});

module.exports = router;
