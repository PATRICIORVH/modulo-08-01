const btnCargarUsuarios = document.getElementById('btnCargarUsuarios');
const btnDetalleUsuario = document.getElementById('btnDetalleUsuario');
const tablaUsuarios = document.getElementById('tablaUsuarios');
const resultadoUsuario = document.getElementById('resultadoUsuario');
const usuarioId = document.getElementById('usuarioId');

btnCargarUsuarios.addEventListener('click', async () => {
  try {
    const respuesta = await fetch('/api/v1/usuarios');
    const datos = await respuesta.json();

    tablaUsuarios.innerHTML = '';
    resultadoUsuario.textContent = '';

    datos.data.forEach(usuario => {
      tablaUsuarios.innerHTML += `
        <tr>
          <td>${usuario.id}</td>
          <td>${usuario.nombre}</td>
        </tr>
      `;
    });
  } catch (error) {
    resultadoUsuario.textContent = 'Error al cargar usuarios';
  }
});

btnDetalleUsuario.addEventListener('click', async () => {
  const id = usuarioId.value;

  if (!id) {
    resultadoUsuario.textContent = 'Debes ingresar un ID de usuario';
    return;
  }

  try {
    const respuesta = await fetch(`/api/v1/usuarios/${id}`);
    const datos = await respuesta.json();

    if (!respuesta.ok) {
      resultadoUsuario.textContent = datos.mensaje;
      return;
    }

    resultadoUsuario.textContent = JSON.stringify(datos, null, 2);
  } catch (error) {
    resultadoUsuario.textContent = 'Error al consultar el usuario';
  }
});