const { Schema, model } = require('mongoose');

const productoSchema = new Schema({
  nombre: { type: String, required: true },
  marca: { type: String, required: true },
  talla: { type: String, required: true },
  color: { type: String, required: true },
  precio: { type: Number, required: true },
  stock: { type: Number, required: true },
  descripcion: { type: String },
  fechaIngreso: { type: Date, default: Date.now }
});

module.exports = model('Producto', productoSchema);
