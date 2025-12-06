const readline = require('readline');


const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});


function calcularMCD(a, b) {
  while (b !== 0) {
    let temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}


function calcularMCM(a, b) {
  const mcd = calcularMCD(a, b);
  return (a * b) / mcd;
}


rl.question('Ingresa el primer número: ', (num1) => {
  rl.question('Ingresa el segundo número: ', (num2) => {

    num1 = parseInt(num1);
    num2 = parseInt(num2);

    if (isNaN(num1) || isNaN(num2)) {
      console.log("Debes ingresar números válidos.");
    } else {
      const mcm = calcularMCM(num1, num2);
      console.log(`El MCM de ${num1} y ${num2} es: ${mcm}`);
    }

    rl.close();
  });
});
