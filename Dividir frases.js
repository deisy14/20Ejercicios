function partirFrase(frase, ancho) {
    const palabras = frase.split(" ");
    const resultado = [];
    let lineaActual = "";

    for (let palabra of palabras) {
        
        if ((lineaActual + palabra).length > ancho) {
            resultado.push(lineaActual.trim());
            lineaActual = palabra + " ";
        } else {
            lineaActual += palabra + " ";
        }
    }

    if (lineaActual.trim().length > 0) {
        resultado.push(lineaActual.trim());
    }

    return resultado;
}

console.log(
    partirFrase(
        "JavaScript es un lenguaje muy versátil para desarrollar aplicaciones web modernas",
        12
    )
);

