const express = require('express');
const router = express.Router();
const db = require('../config/db');

router.get('/', (req, res) => {
  const sql = `
    SELECT 
      (SELECT COUNT(*) FROM services) AS totalServices,
      (SELECT COUNT(*) FROM services WHERE ServiceStatus='Pending') AS pending,
      (SELECT COUNT(*) FROM services WHERE ServiceStatus='Completed') AS completed,
      (SELECT COUNT(*) FROM customers) AS totalCustomers,
      (SELECT IFNULL(SUM(ServiceCost),0) FROM services) AS revenue;
  `;
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json(result[0]);
  });
});

module.exports = router;
