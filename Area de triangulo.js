function distancia(p1, p2) {
    return Math.sqrt(
        Math.pow(p1.x - p2.x, 2) +
        Math.pow(p1.y - p2.y, 2)
    );
}

function areaRectangulo(p1, p2, p3, p4) {
    const puntos = [p1, p2, p3, p4];
    const distancias = [];


    for (let i = 0; i < 4; i++) {
        for (let j = i + 1; j < 4; j++) {
            distancias.push(distancia(puntos[i], puntos[j]));
        }
    }


    distancias.sort((a, b) => a - b);


    const lados = distancias.slice(0, 4);

    const lado1 = lados[0];
    let lado2 = 0;

    for (let d of lados) {
        if (d !== lado1) {
            lado2 = d;
            break;
        }
    }

    return lado1 * lado2;
}

const A = { x: 2, y: 1 };
const B = { x: 8, y: 1 };
const C = { x: 8, y: 6 };
const D = { x: 2, y: 6 };

console.log(areaRectangulo(A, B, C, D)); 
