const API_URL = 'http://localhost:3500/api';

// Productos
async function obtenerProductos() {
  const res = await fetch(`${API_URL}/productos`);
  return res.json();
}
async function crearProducto(data) {
  const res = await fetch(`${API_URL}/productos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
}
async function eliminarProducto(id) {
  await fetch(`${API_URL}/productos/${id}`, { method: 'DELETE' });
}
async function actualizarProducto(id, data) {
  const res = await fetch(`${API_URL}/productos/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
}

// Compras
async function obtenerCompras() {
  const res = await fetch(`${API_URL}/compras`);
  return res.json();
}
async function crearCompra(data) {
  const res = await fetch(`${API_URL}/compras`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
}
