let numero1= prompt("Cual es tu pirmer numero");
let numero2= prompt("Cual es tu segundo numero");
let opcion = prompt(
  "¿Qué función quieres hacer?\n" +
  "1. Sumar\n" +
  "2. Restar\n" +
  "3. Multiplicar\n" +
  "4. Dividir\n"+
  "0. Salir"
);
console.log(funciones(opcion, numero1, numero2));

function funciones(opcion, numero1, numero2){

    do{
        switch (opcion) {

            case "1":
                sumar(numero1,numero2);
                break;
            case "2":
                restar(numero1,numero2);
                break;
            case "3":
                multiplicar(numero1,numero2);
                break;
            case "4":
                dividir(numero1,numero2);
                break;
            
            default:
        } 
    } while (opcion !=0);

}

function sumar (numero1, numero2){
    var valor = numero1+numero2;
    console.log("La suma de ambos digitos es de "+ valor);
}
function restar (numero1, numero2){
    var valor = numero1-numero2;
    console.log("La suma de ambos digitos es de "+ valor);
}

function multiplicar (numero1, numero2){
    var valor = numero1*numero2;
    console.log("La suma de ambos digitos es de "+ valor);
}

function dividir (numero1, numero2){
    var valor = numero1/numero2;
    var resto = numero1%numero2;

    console.log("La suma de ambos digitos es de "+ valor+" con resto "+ resto);
}




