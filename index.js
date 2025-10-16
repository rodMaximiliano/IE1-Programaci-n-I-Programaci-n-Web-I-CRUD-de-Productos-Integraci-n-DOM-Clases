
import { Producto } from "./classes/Producto.js";

const nombreInput = document.getElementById("nombre");
const codigoInput = document.getElementById("codigo");
const precioInput = document.getElementById("precio");
const agregarBtn = document.getElementById("agregar");

const tbody = document.getElementById("tbody");

/* -------------------------------------------------- */

agregarBtn.addEventListener("click", () => {
    const nombre = nombreInput.value.trim();
    const codigo = parseInt(codigoInput.value.trim());
    const precio = parseInt(precioInput.value.trim());

    if (nombre && !isNaN(codigo) && !isNaN(precio)) {
        const nuevoProducto = new Producto(nombre, codigo, precio);
        actualizarTabla();
        limpiarFormulario();
    }
});

function actualizarTabla() {
    tbody.innerHTML = "";
    Producto.items.forEach(p => {
        const fila = document.createElement(`tr`);
        fila.className = "text-gray-900 *:first:sticky *:first:left-0 *:first:bg-white *:first:font-medium dark:*:text-white dark:*:first:bg-gray-900"
        fila.innerHTML = `
                    <td class="px-3 py-2 whitespace-nowrap">${p.nombre}</td>
                    <td class="px-3 py-2 whitespace-nowrap">${p.codigo}</td>
                    <td class="px-3 py-2 whitespace-nowrap">${p.precio}</td>
                    <td><button class="eliminar cursor-pointer" data-codigo="${p.codigo}">Eliminar</button></td>
    `;
        tbody.appendChild(fila);
    });

    document.querySelectorAll(".eliminar").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const codigo = parseInt(e.target.dataset.codigo);
            Producto.eliminar(codigo);
            actualizarTabla();
        });
    });
}

function limpiarFormulario() {
    nombreInput.value = "";
    codigoInput.value = "";
    precioInput.value = "";
}