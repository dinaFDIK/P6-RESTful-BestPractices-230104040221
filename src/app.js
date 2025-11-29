const express = require('express');
const morgan = require('morgan');
const app = express();

app.use(morgan('dev'));
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'API Ready' });
});
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// >>> DUA BARIS TAMBAHAN DARI LANGKAH 2:
const productRoutes = require('./routes/products.routes');
app.use('/api/products', productRoutes); 
// <<<

const errorHandler = require('./middlewares/errorHandler'); 
app.use(errorHandler); 

app.listen(3000, () => console.log('Server running on port 3000'));