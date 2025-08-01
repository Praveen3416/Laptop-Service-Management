const db = require('../db');

const ServiceModel = {
  getAll: (callback) => {
    db.query('SELECT * FROM services', callback);
  },
  create: (data, callback) => {
    db.query('INSERT INTO services SET ?', data, callback);
  },
  update: (id, data, callback) => {
    db.query('UPDATE services SET ? WHERE ServiceRequestID = ?', [data, id], callback);
  },
  delete: (id, callback) => {
    db.query('DELETE FROM services WHERE ServiceRequestID = ?', [id], callback);
  }
};

module.exports = ServiceModel;
