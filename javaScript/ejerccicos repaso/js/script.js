let opcion = Number(prompt(
    "¿Qué base desea calcular?\n" +
    "1. Triangulo\n" +
    "2. Cuadrado\n" +
    "3. Rectanguno\n"+
    "4. Circulo\n" +
    "5. Rombo\n" +
    "6. pentagono\n"+
    "7. hexagono\n" +
    "8. trapecio\n" +
    "9. paralelogramo\n"+
    "0. ninguno"
));

calcular(opcion);

function calcular(opcion){


    switch(opcion){

        case 1:
            calcularTriangulo();
            break;
        case 2:
            calcularCuadrado();
            break;
        case 3:
            calcularRectanguno();
            break;
        case 4:
            calcularCirculo();
            break;
        case 5:
            calcularRombo();
            break;
        case 6:
            calcularPentagono();
            break;
        case 7:
            calcularHexagono();
            break;
        case 8:
            calcularTrapecio();
            break;
        case 9:
            calcularParalelogramo();
            break;
        default:
            console.log("opcion no disponible");
    }

}


function calcularTriangulo(){

    let b = preguntarBase();
    let h = preguntarAltura();
    let l = preguntarLongitud();

    let perimetro = l*3;
    let area = (b*h)/2;

    sacarArea(area);
    sacarPerimetro(perimetro);

}

function calcularCuadrado(){

    let l = preguntarLongitud();

    let perimetro = 4*l;
    let area = l*l;

    sacarArea(area);
    sacarPerimetro(perimetro);

}

function calcularRectanguno(){

    let b = preguntarBase();
    let h = preguntarAltura();


    let perimetro = (h*h) + (b*b);
    let area = h*b;

    sacarArea(area);
    sacarPerimetro(perimetro);
    
}



function calcularCirculo(){

    let r = preguntarRadio();
    let d = preguntarDiametro();
    let pi = 3.1416

    let perimetro = d*pi;
    let area = (r*r)*pi;


    sacarArea(area);
    sacarPerimetro(perimetro);
}



function calcularRombo(){

    let dMayor= preguntarDiagonalMayor();
    let dMenor = preguntarDiagonalMenor();
    let h = preguntarAltura();


    


    sacarArea(area);
    sacarPerimetro(perimetro);
}



function calcularHexagono(){

    


    sacarArea(area);
    sacarPerimetro(perimetro);
}



function calcularTrapecio(){

    


    sacarArea(area);
    sacarPerimetro(perimetro);
}



function calcularParalelogramo(){

    


    sacarArea(area);
    sacarPerimetro(perimetro);
}








function preguntarBase(){

    let base = Number(prompt("¿Cuanto es la base?"));
    return base;
};

function preguntarAltura(){
    let altura = Number(prompt("¿Cuanto es la altura?"));
    return altura;
}

function preguntarLongitud(){
    let longitud = Number(prompt("¿Cuanto es la longitud?"));
    return longitud;
}

function preguntarDiametro(){
    let diametro = Number(prompt("¿Cuanto es la diametro?"));
    return diametro;
}

function preguntarDiagonalMayor(){
    let radio = Number(prompt("¿Cuanto es la DiagonalMayor?"));
    return DiagonalMayor;

}

function preguntarDiagonalMenor(){
    let radio = Number(prompt("¿Cuanto es la DiagonalMenor?"));
    return DiagonalMenor;

}

function preguntarRadio(){
    let radio = Number(prompt("¿Cuanto es la radio?"));
    return radio;

}

function sacarArea(area){

    console.log("El area es: "+ area);

}

function sacarPerimetro(perimetro){

    console.log("El perimerio es: " +perimetro)

}


