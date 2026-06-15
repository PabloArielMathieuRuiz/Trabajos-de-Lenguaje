const productos = [
{ nombre: "Ratón", precio: 20, stock: 5 },
{ nombre: "Teclado", precio: 150, stock: 2 },
{ nombre: "Cable HDMI", precio: 10, stock: 0 },
{ nombre: "Alfombrilla", precio: 15, stock: 10 }
];


let nuevaLista=[];

for (const p of productos){
    if(p.stock>0&&p.precio<100){
        nuevaLista.push(p);
    }

}

for (const n of nuevaLista){

    console.log(n.nombre);
}