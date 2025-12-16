import { agregarAlCarrito } from "./funcionesCarrito.js"
import { obtenerCarrito } from "./storage.js"
import { actualizarContador } from "./ui.js"

document.addEventListener("DOMContentLoaded", () => {
    const contenedor = document.getElementById("cat");
    const carrito = obtenerCarrito();
    actualizarContador(carrito);

    fetch("./data/productos.json").then( res => {
        if (!res.ok) {
            throw new Error(`Error HTTP status: ${res.status}`);
        }

        return res.json()
    })
    .then( (data) => {
        data.forEach( producto => {
            const tarjeta = document.createElement("div");
            tarjeta.classList.add("card");

            const titulo = document.createElement("h2");
            titulo.textContent = producto.nombre;

            const img = document.createElement("img");
            img.alt=producto.nombre;
            img.classList.add("imagen-card")
            img.src=`./${producto.img}`;

            const descrip = document.createElement("a");
            descrip.textContent = producto.descrip;

            const boton = document.createElement("button");
            boton.classList.add("btn");
            boton.textContent = `$${producto.precio}`;

            boton.addEventListener("click", () => {
                agregarAlCarrito(producto)
            })

            tarjeta.appendChild(titulo);
            tarjeta.appendChild(img);
            tarjeta.appendChild(descrip);
            tarjeta.appendChild(boton);

            contenedor.appendChild(tarjeta);


        })
    })
    .catch(err => console.log(err));

})