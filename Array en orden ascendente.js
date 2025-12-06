function ordenAsc(lista) {
    if (!lista || lista.length <= 1) {
        return true;
    }

    for (let i = 1; i < lista.length; i++) {
        if (lista[i] < lista[i - 1]) {
            return false;
        }
    }

    return true;
}

console.log(`[1, 2, 3, 6, 7, 19]: ${ordenAsc([1, 2, 3, 6, 7, 19])}`);
console.log(`[12, 2, 9, 6, 7, 19]: ${ordenAsc([12, 2, 9, 6, 7, 19])}`);
console.log(`[4]: ${ordenAsc([4])}`);
console.log(`[5, 5, 8, 8, 10]: ${ordenAsc([5, 5, 8, 8, 10])}`);
console.log(`[]: ${ordenAsc([])}`);