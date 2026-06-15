const mapa = [
["Agua", "Agua", "Agua"],
["Agua", "Oro", "Agua"],
["Agua", "Agua", "Agua"]
];

for (let fila = 0; fila < mapa.length; fila++) {

    for (let columna = 0; columna < mapa[fila].length; columna++) {

        if (mapa[fila][columna] === "Oro") {
            console.log("¡Tesoro encontrado en la fila " 
            + fila + ", columna " + columna + "!");
        }

    }
}