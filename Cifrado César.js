const ALFABETO = "abcdefghijklmnopqrstuvwxyz";
const LONGITUD_ALFABETO = ALFABETO.length;

function cifrar(frase, clave) {
    let fraseCifrada = '';
    for (let i = 0; i < frase.length; i++) {
        const char = frase[i];
        if (ALFABETO.includes(char)) {
            const indiceOriginal = ALFABETO.indexOf(char);
            const indiceCifrado = (indiceOriginal - clave % LONGITUD_ALFABETO + LONGITUD_ALFABETO) % LONGITUD_ALFABETO;
            fraseCifrada += ALFABETO[indiceCifrado];
        } else {
            fraseCifrada += char;
        }
    }
    return fraseCifrada;
}

function descifrar(fraseCifrada, clave) {
    let fraseDescifrada = '';
    for (let i = 0; i < fraseCifrada.length; i++) {
        const char = fraseCifrada[i];
        if (ALFABETO.includes(char)) {
            const indiceCifrado = ALFABETO.indexOf(char);
            const indiceOriginal = (indiceCifrado + clave % LONGITUD_ALFABETO) % LONGITUD_ALFABETO;
            fraseDescifrada += ALFABETO[indiceOriginal];
        } else {
            fraseDescifrada += char;
        }
    }
    return fraseDescifrada;
}


const fraseOriginal = "casa blanca";
const claveSecreta = 3;

const cifrado = cifrar(fraseOriginal, claveSecreta);
console.log(`Frase original: ${fraseOriginal}`);
console.log(`Frase cifrada: ${cifrado}`); 

const descifrado = descifrar(cifrado, claveSecreta);
console.log(`Frase descifrada: ${descifrado}`); 