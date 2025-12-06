function permutaciones(cadena) {
    if (cadena.length <= 1) {
        return [cadena];
    }

    const resultado = [];

    for (let i = 0; i < cadena.length; i++) {
        const caracterFijo = cadena[i];
        const subCadena = cadena.slice(0, i) + cadena.slice(i + 1);
        const permutacionesRestantes = permutaciones(subCadena);

        for (const p of permutacionesRestantes) {
            resultado.push(caracterFijo + p);
        }
    }

    return resultado;
}

const cadena = "abc";
console.log(permutaciones(cadena)); 
