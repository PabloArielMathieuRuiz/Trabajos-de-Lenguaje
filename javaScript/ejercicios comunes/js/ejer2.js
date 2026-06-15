const carrito = [
{ nombre: "Monitor", precio: 200 },
{ nombre: "Teclado", precio: 50 },
{ nombre: "Ratón", precio: 25 }
];


calcularPrecio(carrito)


function calcularPrecio (carrito){

    let precioTotal = 0;
    for (carrito of carrito) {
        precioTotal += carrito.precio;
        
    };

    console.log("El total de tu compra es de "+ precioTotal+"€");

}