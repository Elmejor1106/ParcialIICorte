const Compra = require('../models/compra.model');
const Producto = require('../models/producto.model');

exports.getCompras = async (req, res) => {
  try {
    const compras = await Compra.find().populate('producto');
    res.json(compras);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener compras', error });
  }
};

exports.createCompra = async (req, res) => {
  try {
    const { producto, cantidad, precioCompra, proveedor } = req.body;
    const compra = new Compra({ producto, cantidad, precioCompra, proveedor });
    await compra.save();
    // Actualizar stock del producto (restar la cantidad comprada)
    await Producto.findByIdAndUpdate(producto, { $inc: { stock: -cantidad } });
    res.status(201).json(compra);
  } catch (error) {
    res.status(400).json({ message: 'Error al registrar compra', error });
  }
};
