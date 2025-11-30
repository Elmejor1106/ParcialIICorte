// --- Productos ---
const formProducto = document.getElementById('formProducto');
const tablaProductos = document.querySelector('#tablaProductos tbody');
const productoCompraSelect = document.getElementById('productoCompra');

async function renderProductos() {
  const productos = await obtenerProductos();
  tablaProductos.innerHTML = '';
  productoCompraSelect.innerHTML = '<option value="">Seleccione producto</option>';
  productos.forEach(prod => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${prod.nombre}</td>
      <td>${prod.marca}</td>
      <td>${prod.talla}</td>
      <td>${prod.color}</td>
      <td>$${prod.precio}</td>
      <td>${prod.stock}</td>
      <td>${prod.descripcion || ''}</td>
      <td>
        <button class="btn eliminar" onclick="eliminarProductoHandler('${prod._id}')"><i class='fa fa-trash'></i>Eliminar</button>
      </td>
    `;
    tablaProductos.appendChild(tr);
    // Para compras
    const option = document.createElement('option');
    option.value = prod._id;
    option.textContent = `${prod.nombre} (${prod.marca}, Talla: ${prod.talla})`;
    productoCompraSelect.appendChild(option);
  });
}

formProducto.onsubmit = async e => {
  e.preventDefault();
  const data = {
    nombre: formProducto.nombre.value,
    marca: formProducto.marca.value,
    talla: formProducto.talla.value,
    color: formProducto.color.value,
    precio: Number(formProducto.precio.value),
    stock: Number(formProducto.stock.value),
    descripcion: formProducto.descripcion.value
  };
  await crearProducto(data);
  formProducto.reset();
  renderProductos();
};

async function eliminarProductoHandler(id) {
  if (confirm('¿Eliminar producto?')) {
    await eliminarProducto(id);
    renderProductos();
  }
}

// --- Compras ---
const formCompra = document.getElementById('formCompra');
const tablaCompras = document.querySelector('#tablaCompras tbody');

async function renderCompras() {
  const compras = await obtenerCompras();
  tablaCompras.innerHTML = '';
  compras.forEach(c => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${c.producto?.nombre || ''}</td>
      <td>${c.cantidad}</td>
      <td>$${c.precioCompra}</td>
      <td>${c.proveedor || ''}</td>
      <td>${new Date(c.fechaCompra).toLocaleDateString()}</td>
    `;
    tablaCompras.appendChild(tr);
  });
}

formCompra.onsubmit = async e => {
  e.preventDefault();
  const data = {
    producto: formCompra.productoCompra.value,
    cantidad: Number(formCompra.cantidadCompra.value),
    precioCompra: Number(formCompra.precioCompra.value),
    proveedor: formCompra.proveedor.value
  };
  await crearCompra(data);
  formCompra.reset();
  renderCompras();
  renderProductos(); // Actualiza stock
};

// Inicialización
renderProductos();
renderCompras();
window.eliminarProductoHandler = eliminarProductoHandler;
