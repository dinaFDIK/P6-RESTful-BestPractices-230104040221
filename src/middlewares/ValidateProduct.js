// src/middlewares/validateProduct.js
module.exports = (req, res, next) => {
  const { name, price } = req.body;
  const errors = [];

  if (!name) {
    errors.push({ field: 'name', message: 'Name is required' });
  }

  // Modul menggunakan (price == null) yang bisa mencakup 0, 
  // Kami ikuti persis seperti yang di modul:
  if (price == null) { 
    errors.push({ field: 'price', message: 'Price is required' });
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      errors
    });
  }

  next();
};