let numeros = 50;

for (let i = 2; i <=numeros; i++){
    let primo= true;
    for (let j = 2;j < i; j++){
        if (i%j === 0) {
            primo = false;
            return;

        }

    }
    if (primo){

        console.log(i);
    }

}