function simbEquilibrados(expresion) {
    const corr = { ')': '(', ']': '[', '}': '{' };
    const pila = [];

    for (let i = 0; i < expresion.length; i++) {
        const char = expresion[i];

        if (char === '(' || char === '[' || char === '{') {
            pila.push(char);
        } else if (char === ')' || char === ']' || char === '}') {
            if (pila.length === 0) {
                return i;
            }
            const ultimoAbierto = pila.pop();
            if (ultimoAbierto !== corr[char]) {
                return i;
            }
        }
    }

    if (pila.length > 0) {
        return expresion.length;
    }

    return -1;
}

console.log(`"[1+x+3*(y-5)]" -> ${simbEquilibrados("[1+x+3*(y-5)]")}`); 
console.log(`"[1+x)" -> ${simbEquilibrados("[1+x)")}`);             
console.log(`"}1+x" -> ${simbEquilibrados("}1+x")}`);               
console.log(`"([1+x)" -> ${simbEquilibrados("([1+x)")}`);           
console.log(`"[1+x" -> ${simbEquilibrados("[1+x")}`);