// CARRITO (array para guardar productos)
let carrito = [];

// FUNCIÓN AGREGAR AL CARRITO
function agregarCarrito(nombre, precio) {
    carrito.push({ nombre: nombre, precio: precio });
    alert(nombre + " agregado al carrito!");
    actualizarCarrito();
}

// ACTUALIZAR CARRITO
function actualizarCarrito() {
    let total = 0;
    let html = '';

    carrito.forEach(function (item, index) {
        total += item.precio;
        html += `
            <div class="item-carrito">
                <span>${item.nombre}</span>
                <span>$${item.precio}</span>
                <button onclick="eliminarItem(${index})">Eliminar</button>
            </div>
        `;
    });

    // Si estamos en la página del carrito
    if (document.getElementById('items-carrito')) {
        document.getElementById('items-carrito').innerHTML = html;
        document.getElementById('total-precio').textContent = total;
    }
}

// ELIMINAR ITEM DEL CARRITO
function eliminarItem(index) {
    carrito.splice(index, 1);
    actualizarCarrito();
}

// FILTRAR PRODUCTOS
function filtrar(categoria) {
    let productos = document.querySelectorAll('.producto');

    productos.forEach(function (producto) {
        if (categoria === 'todos') {
            producto.style.display = 'block';
        } else {
            if (producto.getAttribute('data-categoria') === categoria) {
                producto.style.display = 'block';
            } else {
                producto.style.display = 'none';
            }
        }
    });
}

//contacto
if (document.getElementById('formulario-contacto')) {
    document.getElementById('formulario-contacto').addEventListener('submit', function (e) {
        e.preventDefault();

        let nombre = document.getElementById('nombre').value;
        let email = document.getElementById('email').value;
        let mensaje = document.getElementById('mensaje').value;

        alert('¡Gracias ' + nombre + '! Tu mensaje ha sido enviado.');

        // Limpiar formulario
        document.getElementById('formulario-contacto').reset();
    });
}


window.onload = function () {
    actualizarCarrito();
}