let cadena= "La ruta nos aporto otro paso natural";

mirar(cadena)
function mirar (cadena){

   
  let cadenaNormal = cadena.toLowerCase().replace(/ /g, "").join();

  let cadenaInvertida = cadenaNormal.split("").reverse().join();

    if (cadenaNormal === cadenaInvertida){
        console.log("La cadena es palíndroma");
    } else {
        console.log("La cadena no es palíndroma");
    }

}


