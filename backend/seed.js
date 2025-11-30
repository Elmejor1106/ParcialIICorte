require('dotenv').config();
const mongoose = require('mongoose');
const Producto = require('./src/models/producto.model');
const Compra = require('./src/models/compra.model');

const MONGO_URI = process.env.MONGO_URI;

const productosSeed = [
  {
    nombre: 'Zapato Escolar',
    marca: 'Flexi',
    talla: '24',
    color: 'Negro',
    precio: 350,
    stock: 20,
    descripcion: 'Zapato escolar clásico para niño.'
  },
  {
    nombre: 'Tenis Deportivo',
    marca: 'Nike',
    talla: '26',
    color: 'Blanco',
    precio: 800,
    stock: 15,
    descripcion: 'Tenis para correr, muy cómodos.'
  },
  {
    nombre: 'Botín Dama',
    marca: 'Andrea',
    talla: '23',
    color: 'Café',
    precio: 650,
    stock: 10,
    descripcion: 'Botín elegante para dama.'
  }
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Conectado a MongoDB');

    // Borra datos anteriores
    await Compra.deleteMany();
    await Producto.deleteMany();
    console.log('Datos anteriores eliminados');

    // Inserta productos
    const productos = await Producto.insertMany(productosSeed);
    console.log('Productos insertados:', productos.length);

    // Inserta compras de ejemplo
    const comprasSeed = [
      {
        producto: productos[0]._id,
        cantidad: 5,
        precioCompra: 300,
        proveedor: 'Distribuidora Escolar',
        fechaCompra: new Date()
      },
      {
        producto: productos[1]._id,
        cantidad: 3,
        precioCompra: 700,
        proveedor: 'Nike Mayorista',
        fechaCompra: new Date()
      }
    ];
    await Compra.insertMany(comprasSeed);
    console.log('Compras insertadas:', comprasSeed.length);

    mongoose.disconnect();
    console.log('Seed finalizado.');
  } catch (error) {
    console.error('Error en el seed:', error);
    process.exit(1);
  }
}

seed();
