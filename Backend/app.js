const express = require('express');
const cors = require('cors');
const app = express();
const productsRoutes = require('./routes/products.js');
const port = 3000;

app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-type', 'Authorization']
}));
app.use(express.json());

// Rutas para productos
app.use('/products', productsRoutes);

app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});