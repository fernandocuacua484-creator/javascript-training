// 1.Escribe un comentario en una linea

//*No te olvides practicar*


// 2.Escribe un comentario en varias lineas

// `Ya
// valio
// madres` 


// 3.Declara variables con valores asociados a todos los datos de tipo primitivos

let texto = "Hola, mundo";              // String
let numeroEntero = 25;                 // Number
let numeroDecimal = 3.14;             // Number
let esVerdadero = true;               // Boolean
let sinValorDefinido = undefined;     // Undefined
let valorNulo = null;                 // Null (Nota: typeof devuelve "object" por un error histórico de JS)
let idUnico = Symbol("id");           // Symbol
let numeroGrande = 9007199254740991n; // BigInt


// 4. Imprime por consola el valor de todas las variables 

console.log("--- VALORES DE LAS VARIABLES ---");
console.log(texto);
console.log(numeroEntero);
console.log(numeroDecimal);
console.log(esVerdadero);
console.log(sinValorDefinido);
console.log(valorNulo);
console.log(idUnico);
console.log(numeroGrande);

// 5. Imprime por consola el tipo de todas las variables 

console.log("\n--- TIPOS DE LAS VARIABLES ---");
console.log(typeof texto);
console.log(typeof numeroEntero);
console.log(typeof numeroDecimal);
console.log(typeof esVerdadero);
console.log(typeof sinValorDefinido);
console.log(typeof valorNulo);       // Devuelve "object" 
console.log(typeof idUnico);
console.log(typeof numeroGrande);

//6. A continuacion, modifica los valores  de las variables por otros del mismo valor 

