const productos = [
    { nombre: "Mouse", precio: 8000 },
    { nombre: "Teclado", precio: 15000 },
    { nombre: "Monitor", precio: 120000 },
    { nombre: "Auriculares", precio: 20000 }
];

const contenedor = document.querySelector("#productos");

productos.forEach(p => {
    contenedor.innerHTML += `
        <div class="tarjeta">
            <h2>${p.nombre}</h2>
            <p>Precio: $${p.precio}</p>
        </div>
    `;
}); 