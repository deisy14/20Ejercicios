function insertarCeroDespuesDePar(listaDeNumeros) {
    if (!listaDeNumeros || listaDeNumeros.length === 0) {
        return [];
    }

    return listaDeNumeros.reduce((acumulador, numeroActual) => {
        acumulador.push(numeroActual);
        if (numeroActual % 2 === 0) {
            acumulador.push(0);
        }
        return acumulador;
    }, []);
}

const original = [1, 4, 7, 8, 11];
const resultado = insertarCeroDespuesDePar(original);
console.log(resultado); // [1, 4, 0, 7, 8, 0, 11]