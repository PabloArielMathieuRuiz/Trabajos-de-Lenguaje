let keyboardConteiner = document.querySelector('.keyboard');
let keys = 
    "1234567890qwertyuiopasdfghjklñzxcvbnm".split("");

keys.forEach((key, index) =>{
    let keyDiv = document.createElement("div");
    keyDiv.classList.add("key");

    let keyElement = document.createElement("i");
    keyElement.setAttribute("data-key", key);
    keyElement.innerText = key.toUpperCase();
    keyDiv.appendChild(keyElement);
    keyboardConteiner.appendChild(keyDiv);


    // Añadir separacion entre lineas

    if (key === "0" || key === "p" || key === "ñ" ){
        let linebreak = document.createElement("div");
        linebreak.classList.add('break');
        keyboardConteiner.appendChild(linebreak);


    }
})

//añadir la clase active cuando pulsamos

document.addEventListener("keydown", (event) => {
    let keyElement = document.querySelector(`.key i[data-key="${event.key.toLowerCase()}"]`);

    if(keyElement){
        keyElement.parentElement.classList.add("active");
    }
});

document.addEventListener("keyup", (event) => {
    let keyElement = document.querySelector(`.key i[data-key="${event.key.toLowerCase()}"]`);

    if(keyElement){
        keyElement.parentElement.classList.remove("active");
    }
});
