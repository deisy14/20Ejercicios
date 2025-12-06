// Función convertidora
function toArray(obj) {
    const resultado = [];

    for (let clave in obj) {
        if (obj.hasOwnProperty(clave)) {
            resultado.push([clave, obj[clave]]);
        }
    }

    return resultado;
}

let frutas = { manzana: 5, pera: 8, mango: 12, kiwi: 3 };

let cantidades = toArray(frutas);

console.log(cantidades);
