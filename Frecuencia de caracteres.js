function contarCar(texto) {
    texto = texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, ""); 

    const contador = {};

    for (let char of texto) {

        if (/[a-z0-9]/.test(char)) {
            if (!contador[char]) {
                contador[char] = 1;
            } else {
                contador[char]++;
            }
        }
    }


    return Object.keys(contador)
        .sort() 
        .map(c => ({ car: c, veces: contador[c] }));
}
console.log(contarCar("Programar en JavaScript es divertido y muy útil"));