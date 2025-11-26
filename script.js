// Datos iniciales del carrito
const carrito = [];
const productos = document.querySelectorAll('.producto');
const listaCarrito = document.getElementById('lista-carrito');
const totalSpan = document.getElementById('total');

// Agregar evento a todos los botones de “Agregar al carrito”
productos.forEach(producto => {
  const btn = producto.querySelector('.btn-agregar');
  btn.addEventListener('click', () => {
    const id = producto.getAttribute('data-id');
    const nombre = producto.querySelector('h3').innerText;
    const precio = parseFloat(producto.querySelector('.precio').innerText.replace('$', ''));

    agregarAlCarrito({ id, nombre, precio });
    actualizarCarrito();
  });
});

function agregarAlCarrito(item) {
  // Ver si ya existe en el carrito
  const existe = carrito.find(p => p.id === item.id);
  if (existe) {
    existe.cantidad += 1;
  } else {
    carrito.push({ ...item, cantidad: 1 });
  }
}

function eliminarDelCarrito(id) {
  const index = carrito.findIndex(p => p.id === id);
  if (index !== -1) {
    carrito.splice(index, 1);
  }
  actualizarCarrito();
}

function actualizarCarrito() {
  // Limpiar la lista
  listaCarrito.innerHTML = '';

  let total = 0;

  carrito.forEach(item => {
    const li = document.createElement('li');
    li.innerText = `${item.nombre} x${item.cantidad} - $${item.precio * item.cantidad}`;
    const btnEliminar = document.createElement('button');
    btnEliminar.innerText = 'Eliminar';
    btnEliminar.addEventListener('click', () => {
      eliminarDelCarrito(item.id);
    });
    li.appendChild(btnEliminar);
    listaCarrito.appendChild(li);

    total += item.precio * item.cantidad;
  });

  totalSpan.innerText = `$${total.toFixed(2)}`;
}

// Inicializo carrito vacío
actualizarCarrito();
