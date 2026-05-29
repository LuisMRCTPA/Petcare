// ===== CARRUSEL =====

let slideIndex = 0;
const slides = document.querySelectorAll('.slides');

function showSlides(){

    slides.forEach(slide => {
        slide.classList.remove('active');
    });

    slideIndex++;

    if(slideIndex > slides.length){
        slideIndex = 1;
    }

    if(slides.length > 0){
        slides[slideIndex - 1].classList.add('active');
    }

    setTimeout(showSlides, 4000);
}

showSlides();

// ===== CARRITO =====

let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

function agregarCarrito(nombre, precio, cantidad){

    cantidad = parseInt(cantidad);

    carrito.push({
        nombre,
        precio,
        cantidad
    });

    localStorage.setItem('carrito', JSON.stringify(carrito));

    actualizarContador();

    alert(cantidad + ' producto(s) agregado(s) al carrito 🐾');
}

function actualizarContador(){

    const contador = document.getElementById('contador-carrito');

    if(contador){
        contador.textContent = carrito.length;
    }
}

actualizarContador();

function mostrarCarrito(){

    const lista = document.getElementById('lista-carrito');
    const total = document.getElementById('total');

    if(!lista) return;

    lista.innerHTML = '';

    let suma = 0;

    carrito.forEach((producto,index)=>{

        suma += producto.precio * producto.cantidad;

        lista.innerHTML += `
        <div class="item-carrito">
            <div>
                <h3>${producto.nombre}</h3>
                <p>₡${producto.precio}</p>
                <p>Cantidad: ${producto.cantidad}</p>
                <p>Subtotal: ₡${producto.precio * producto.cantidad}</p>
            </div>

            <button onclick="eliminarProducto(${index})">Eliminar</button>
        </div>
        `;
    });

    total.textContent = 'Total: ₡' + suma;
}

mostrarCarrito();

function eliminarProducto(index){

    carrito.splice(index,1);

    localStorage.setItem('carrito', JSON.stringify(carrito));

    mostrarCarrito();

    actualizarContador();
}

function comprar(){

    if(carrito.length === 0){
        alert('El carrito está vacío');
        return;
    }

    alert('Compra realizada correctamente 🐾');

    carrito = [];

    localStorage.setItem('carrito', JSON.stringify(carrito));

    mostrarCarrito();

    actualizarContador();
}