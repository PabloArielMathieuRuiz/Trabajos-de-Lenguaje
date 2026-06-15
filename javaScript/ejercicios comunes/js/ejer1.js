let frase = "JavaScript es el mejor";


let palabras = frase.split(" ");
let numPalabras= palabras.length;

console.log("El numero de palabras son: "+numPalabras);




let contLetra= 0;

for(let i = 0; i<frase.length; i++){

    let letra = frase.charAt(i).toLowerCase();
    if (letra == "e"){
        contLetra++;
    }
}

console.log("El numero de letras 'e' son: "+ contLetra);
