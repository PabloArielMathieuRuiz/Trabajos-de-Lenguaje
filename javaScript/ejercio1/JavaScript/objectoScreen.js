let body = document.getElementById("body")

let h1 = document.createElement("h1");
h1.textContent="titulo web";

let header= document.createElement("header");


let nav= document.createElement("nav");
nav.className="nav";
nav.id="nav";

let ul= document.createElement("ul");

let liName= document.createElement("li");
liName.textContent="Name";

let liProductos= document.createElement("li");
liProductos.textContent="Productos";

let liAbout= document.createElement("li");
liAbout.textContent="About";

let liContact= document.createElement("li");
liContact.textContent="Contact";

body.appendChild(h1);
body.appendChild(header);

header.appendChild(nav);
nav.appendChild(ul);

ul.appendChild(liName);
ul.appendChild(liProductos);
ul.appendChild(liAbout);
ul.appendChild(liContact);



function muestraMensaje(){

alert("Has pulsado el boton");

}

var boton = document.getElementById("boton");
boton.addEventListener("click",muestraMensaje,false);