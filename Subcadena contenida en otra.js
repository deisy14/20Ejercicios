function cadMinima(muestra, palabra) {

  let mapaNecesario = {};
  for (let letra of muestra) {
    mapaNecesario[letra] = (mapaNecesario[letra] || 0) + 1;
  }

  let izquierda = 0;
  let derecha = 0;
  let necesarios = muestra.length;
  let minLongitud = Infinity;
  let resultado = ""; 


  while (derecha < palabra.length) {
    let letraDerecha = palabra[derecha];

    if (mapaNecesario[letraDerecha] !== undefined) {

      if (mapaNecesario[letraDerecha] > 0) {
        necesarios--;
      }

      mapaNecesario[letraDerecha]--;
    }

    while (necesarios === 0) {
      let longitudActual = derecha - izquierda + 1;


      if (longitudActual < minLongitud) {
        minLongitud = longitudActual;
        resultado = palabra.slice(izquierda, derecha + 1);
      }


      let letraIzquierda = palabra[izquierda];
      
      if (mapaNecesario[letraIzquierda] !== undefined) {

        mapaNecesario[letraIzquierda]++;
        

        if (mapaNecesario[letraIzquierda] > 0) {
          necesarios++;
        }
      }
      izquierda++;
    }

    derecha++;
  }

  return resultado;
}


console.log(cadMinima('nasa', 'antesala')); 
console.log(cadMinima('nesa', 'antesala')); 