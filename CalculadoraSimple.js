function calcular(num1, num2, operador) {
  switch (operador) {
    case "+":
      return num1 + num2;
    case "-":
      return num1 - num2;
    case "*":
      return num1 * num2;
    case "/":
      if (num2 === 0) {
        return null;
      }
      return num1 / num2;
    case "%":

      return num1 % num2;
    default:
      return "Operador no válido";
  }
}


console.log(calcular(3, 4, "*")); 
console.log(calcular(3, 0, "/")); 
console.log(calcular(6, 3, "%")); 
