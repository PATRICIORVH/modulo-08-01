const btnCargarProductos = document.getElementById('btnCargarProductos');
const btnDetalleProducto = document.getElementById('btnDetalleProducto');
const tablaProductos = document.getElementById('tablaProductos');
const resultadoProducto = document.getElementById('resultadoProducto');
const productoId = document.getElementById('productoId');

btnCargarProductos.addEventListener('click', async () => {
  try {
    const respuesta = await fetch('/api/v1/productos');
    const datos = await respuesta.json();

    tablaProductos.innerHTML = '';
    resultadoProducto.textContent = '';

    datos.data.forEach(producto => {
      tablaProductos.innerHTML += `
        <tr>
          <td>${producto.id}</td>
          <td>${producto.nombre}</td>
          <td>$${producto.precio}</td>
        </tr>
      `;
    });
  } catch (error) {
    resultadoProducto.textContent = 'Error al cargar productos';
  }
});

btnDetalleProducto.addEventListener('click', async () => {
  const id = productoId.value;

  if (!id) {
    resultadoProducto.textContent = 'Debes ingresar un ID de producto';
    return;
  }

  try {
    const respuesta = await fetch(`/api/v1/productos/${id}`);
    const datos = await respuesta.json();

    if (!respuesta.ok) {
      resultadoProducto.textContent = datos.mensaje;
      return;
    }

    resultadoProducto.textContent = JSON.stringify(datos, null, 2);
  } catch (error) {
    resultadoProducto.textContent = 'Error al consultar el producto';
  }
});