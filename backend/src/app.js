const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();
const connectDB = require('./db/database');

const productosRoutes = require('./routes/productos.routes');
const comprasRoutes = require('./routes/compras.routes');

const app = express();

// Middlewares
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Rutas
app.use('/api/productos', productosRoutes);
app.use('/api/compras', comprasRoutes);

// Conexión a la base de datos
connectDB();

module.exports = app;
