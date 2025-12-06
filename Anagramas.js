function esAnagrama(palabra1, palabra2) {
    if (palabra1 === palabra2) {
        return false;
    }

    const normalizada1 = palabra1.toLowerCase().replace(/\s/g, '');
    const normalizada2 = palabra2.toLowerCase().replace(/\s/g, '');

    if (normalizada1.length !== normalizada2.length) {
        return false;
    }

    const ordenada1 = normalizada1.split('').sort().join('');
    const ordenada2 = normalizada2.split('').sort().join('');

    return ordenada1 === ordenada2;
}


console.log(`"amor", "roma" -> ${esAnagrama("amor", "roma")}`);
console.log(`"rota", "otra" -> ${esAnagrama("rota", "otra")}`);
console.log(`"otra", "otra" -> ${esAnagrama("otra", "otra")}`);
console.log(`"casa", "caza" -> ${esAnagrama("casa", "caza")}`);
console.log(`"Listen", "Silent" -> ${esAnagrama("Listen", "Silent")}`);