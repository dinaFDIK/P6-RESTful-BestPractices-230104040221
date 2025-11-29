// src/middlewares/errorHandler.js

module.exports = (err, req, res, next) => {
  console.error(err.stack); // Mencatat stack trace error ke konsol server
  res.status(500).json({ success: false, message: 'Server error' }); // Mengembalikan respons 500
};