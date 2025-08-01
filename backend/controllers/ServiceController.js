const db = require('../config/db');

// All are functions:
exports.getAllServices = (req, res) => {
  db.query('SELECT * FROM services', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

exports.getServiceById = (req, res) => {
  const id = req.params.id;
  db.query('SELECT * FROM services WHERE ServiceRequestID = ?', [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result[0]);
  });
};

exports.createService = (req, res) => {
  const data = req.body;
  db.query('INSERT INTO services SET ?', data, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: result.insertId, ...data });
  });
};

exports.updateService = (req, res) => {
  const id = req.params.id;
  const data = req.body;
  db.query('UPDATE services SET ? WHERE ServiceRequestID = ?', [data, id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id, ...data });
  });
};

exports.deleteService = (req, res) => {
  const id = req.params.id;
  db.query('DELETE FROM services WHERE ServiceRequestID = ?', [id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Deleted successfully' });
  });
};
