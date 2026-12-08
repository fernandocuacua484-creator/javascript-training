//

//1. Crea una funcion que reciba dos numeros y devuelva su suma

function sumar(a, b) {
  return a + b;
}

console.log(sumar(5, 3)); // 8

//2. Crea una funcion que reciba un array de numeros y devuelva el mayor de ellos

const encontrarMayor = (numeros) => {
    let mayor = numeros[0];
    for (let num of numeros){
        if (num > mayor){
           mayor = num;
        }
    }
    return mayor; 
};

console.log(encontrarMayor([10, 45, 2, 99, 23])); 

//3. Crea una funcion que reciba un string y devuelva el numeros de vocales que contiene 

const contarVocales = function(texto){
    let contador = 0;
    const vocales = "aeiouáéíóú";

    for (let letra of texto.toLoweCase()){
        if (vocales.includes(letra)){
            contador++;
        }
    }
    return contador;
}

console.log(contarVocales("Hola JavaScript"));

//4. Cra una funcion que reciba un array de strings y devuelva un nuevo array con las strings en mayusculas

const convertirMayusculas = (palabras) => palabras.map(palabra => palabra.toUpperCase());

console.log(convertirMatusculas(["hola", "mundo", "js"])); //['HOLA', ''MUNDO','JS']

//5. Crea una funcion que reciba un numero y devuelva true si es primo, y false en caso contrario 

function esPrimo(numero) {
    if (numero <= 1 ) return false;

    for(let i = 2 ; i <= Math.sqrt(numero); i++){
        if (numero % i === 0) {
            return false; 
        }
    }
    return true; 
}

console.log(esPrimo(7));  // true 
console.log(esPrimo(10)); //false

//6. Crea una funcion que reciba dos array y devuelva un nuevo array que contenga los elementos comunes entre ambos 

const elementosComunes = (array1 , array2) => {
    return array1.filter(elemento => array2.includes(elemento)); 
};

console.log(elementosComunes([1, 2, 3, 4], [3, 4, 5, 6]));

//7. Crea una funcion que reciba un array de numeros y devuelva la suma de todos los numeros pares

const sumarPares = function(numeros){
    let suma = 0;
    for(let num of numeros){
        if (num % 2 === 0){
            suma += num 
        }
    }
    return suma;
};

console.log(sumarPares([1, 2, 3, 4, 5, 6])); 

//8. Crea una funcion que reciba un array de numeros y devuelva un nuevo array con cada numero elevado al cuadrado

const elevarAlCuadrado = (numeros) => numeros.map(num => num ** 2);

consol.log(elevarAlCuadrado([2, 3, 4, 5]))

//79. Crea una funcion que reciba una cadena de texto y devuelva la misma cadena con las palabras en orden inverso

function invertirPalabras(cadena) {
    return cadena.split (" "). reverse().join(" ");
}

console.log(invertirPalabras("Aprender Javascript es divertido")); 

//10. Crea una funcion que calcule 

const calcularFactorial = (n) => {
    if (n < 0) return null;
    let resultado = 1;
    for (let i = 2 ; i <= n; i++) {
        resultado *= i;
    }
    return resultado;
};

console.log(calcularFactorial(5));