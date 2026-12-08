//NOTA:     Explora diferentes sintaxis de bucles para resolver los ejercicios

//1. Crea un bucle que imprima los numeros del 1 al 20

let i = 1;

while (i <= 20) {
    console.log(i);
    i++; 
}
//2. Crea un bucle que sume todos  los numeros del 1 al 1000 y muestre el resultado 

let suma = 0;

for (let i = 1 ; i < 1000; i++) {
    suma += i; 
}

console.log("La suma total es:", suma);


//3. Crea un bucle que imprima todos los numeros pares entre 1 y 50  

for (let i = 1; i < 50; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}


//4. Dado un array de nombres, usa un bucle que imprima cada nombre en la consola 

let nombres = ['Juan', 'Pedro', 'Maria', 'Carlos', 'Ana'];

for(let nombre of nombres) {
    console.log(nombre);
}

//5. Escribe un bucle que cuente el numero de vocales en una cadena de texto 

let texto = "Hola mundo, estoy aprendiendo Javascript";
let contador = 0;

for (let i = 0; i < texto.length; i++) {
    let letra = texto[i].toLowercase();

    if ("aeiou".includes(letra)){

        contador++;

    }
}

console.log("Cantidad de vocales:", contador);

//6. Dado un array de numeros, usa un bucle para multiplicar todos los numeros y mostrar el producto

let numeros = [2, 3, 4, 5,];
let producto = 1; 

for (let numero of numeros){
    producto *= numero;
}

console.log("El producto total es:", producto);

//7. Escribe un bucle que imprima la tabla de multiplicar del 5

let j = 1;

while (i <= 10) {
    console.log("5 x " + + " = " + (5 * i));
    i++;
}

//8. Usa un bucle para invertir una cadena de texto
 
let cadena = "Javascript"; 
let invertida = "";

for (let i = cadena.length - 1; i >= 0; i--) {
    invertida += cadena[i];
}

console.log("Cadena ¿original", cadena);
console.log("Cadena invertida:", invertida);

//9. Usa un bucle para generar los primeros 10 umeros de la secuencia de Fibonacci

let a = 0;
let b = 1;

console.log("Secuencia de Fibonnaci:");

for (let i = 1; i <= 10; i++) {
    console.log(a);

    let siguiente = a + b;
    a = b;
    b = siguiente;
}

//10. Dado un array de numeros, usa un bucle para crear un nuevo array que contenga solo los numeros mayores a 10

let listaNumeros = [5, 12, 8, 20, 15, 3, 25, 9, 30];

let mayores = [];

for(let numero of listaNumeros){
    if (numero > 10) {
        mayores.push(numero);
    }
}

console.log("Array original:", listaNumeros);
console.log("Numeros mayores a 10:", mayores);