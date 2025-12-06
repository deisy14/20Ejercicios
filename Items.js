function numerosRepetidos(arr) {
    const conteo = {};
    const repetidos = [];

    arr.forEach(num => {
        conteo[num] = (conteo[num] || 0) + 1;
    });

    for (let num in conteo) {
        if (conteo[num] > 1) {
            repetidos.push(Number(num)); 
        }
    }

    return repetidos;
}

const lista = [10, 3, 5, 3, 10, 5, 7, 3, 2, 1, 7, 9, 0];
console.log(numerosRepetidos(lista)); 
