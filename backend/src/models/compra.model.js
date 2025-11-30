const { Schema, model, Types } = require('mongoose');

const compraSchema = new Schema({
  producto: { type: Types.ObjectId, ref: 'Producto', required: true },
  cantidad: { type: Number, required: true },
  precioCompra: { type: Number, required: true },
  proveedor: { type: String },
  fechaCompra: { type: Date, default: Date.now }
});

module.exports = model('Compra', compraSchema);
