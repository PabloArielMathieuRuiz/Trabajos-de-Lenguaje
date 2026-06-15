const eleccionMaquina = Math.floor(Math.random() * 3) + 1;
let eleccionUsuario = Number(prompt(
  "¿Qué quieres sacar?\n" +
  "1. Piedra\n" +
  "2. Papel\n" +
  "3. Tijera\n"
));



let opciones = ["", "Piedra", "Papel", "Tijera"];

console.log("Usuario: " + opciones[eleccionUsuario]);
console.log("Máquina: " + opciones[eleccionMaquina]);

if (eleccionUsuario === eleccionMaquina) {
    console.log("Empate");
}
else if (
    (eleccionUsuario == 1 && eleccionMaquina == 3) ||
    (eleccionUsuario == 2 && eleccionMaquina == 1) ||
    (eleccionUsuario == 3 && eleccionMaquina == 2)
) {
    console.log("Gana el usuario");
}
else {
    console.log("Gana la máquina");
}