import { eliminarProducto, vaciarCarrito} from "./funcionesCarrito.js"
import { obtenerCarrito } from "./storage.js"
import { actualizarContador } from "./ui.js"

const renderizarCarrito = () => {
    const carrito = obtenerCarrito();
    actualizarContador(carrito);

    const cat = document.getElementById("cat");
    const contenedor = document.getElementById("contenedor-carrito");
    const divAcciones = document.getElementById("acciones-carrito");

    contenedor.innerHTML = ""
    divAcciones.innerHTML = ""

    if (!carrito.length) {
        const mensaje = document.createElement("p");
        mensaje.classList.add("mensaje-carrito-vacio")
        mensaje.textContent = "El carrito está vacio";

        contenedor.appendChild(mensaje)
        return
    }

    carrito.forEach((producto, id) => {
       
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("card");

        const titulo = document.createElement("h2");
        titulo.textContent = producto.nombre;

        const img = document.createElement("img");
        img.alt=producto.nombre;
        img.classList.add("imagen-card")
        img.src=`../${producto.img}`;

        const boton = document.createElement("a");
        //boton.classList.add("btn");
        boton.textContent = `$${producto.precio}`;

        const btnEliminar = document.createElement("button");
        btnEliminar.classList.add("btn");
        btnEliminar.classList.add("boton-eliminar-carrito");
        btnEliminar.textContent = `eliminar producto`;


        btnEliminar.addEventListener("click", () => {
            eliminarProducto(id);
            renderizarCarrito();
        })

        tarjeta.appendChild(titulo);
        tarjeta.appendChild(img);
        tarjeta.appendChild(boton);
        tarjeta.appendChild(btnEliminar);

        contenedor.appendChild(tarjeta);
        cat.appendChild(contenedor);

    })

    const btnVaciar = document.createElement(button);
    btnVaciar.classList.add("btn");
    btnVaciar.classList.add("boton-vaciar-carrito");
    btnVaciar.textContent="Vaciar carrito";

    btnVaciar.addEventListener("click", () => {
        vaciarCarrito();
        renderizarCarrito();
    })

    divAcciones.appendChild(btnVaciar);

    cat.appendChild(divAcciones);

}

document.addEventListener("DOMContentLoaded", () => {
    renderizarCarrito();
})