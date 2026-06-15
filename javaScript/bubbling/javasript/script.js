let oscuro = document.getElementById("oscuro");
let enterButton =  document.getElementById("enter");
let input = document.getElementById("userInput");
let ul =  document.querySelector("ul");
let item = document.getElementsByTagName("li");
let container =  document.getElementById("container");
let body = document.getElementById("body");


function listLenght(){

    return item.length;

}
function darkMoke(){
    body.classList.toggle("oscuro");
} 

oscuro.addEventListener("click",darkMoke,false);

// Funcion de crear los elementos de la lista

function createListElement(){
    let li = document.createElement("li");
    li.appendChild(document.createTextNode(input.value));
    ul.appendChild(li);
    input.value = "";

    function realizado(){
        li.classList.toggle("done");

    }
    li.addEventListener("click", realizado,false);

    function borrarItem(){
        li.classList.add("delete");
    }

    let borrar = document.createElement("button");
    borrar.appendChild(document.createTextNode("X"));
    li.appendChild(borrar);
    borrar.addEventListener("click", borrarItem, false);
}

function inputLength(){
    return input.value.length;
}


function agregarLista(){
    if(inputLength() > 0 && inputLength() < 25){
        createListElement();
    }
}

function agregarListaIntro(event){
    if(inputLength() > 0 && inputLength() < 25 && event.which ===13){
        createListElement();
    }
}

enterButton.addEventListener("click", agregarLista, false);
input.addEventListener("keypress", agregarListaIntro, false)

