//1. Usa desestructuracion para extraer los dos primeros elementos de un array

const colores = ["Rojo", "Azul", "Verde", "Amarillo"];
const [primerColor, segundoColor] = colores;

console.log(primerColor, segundoColor);

//2. Usa desestructuracion en un array y asigna un valor predeterminado a una variable 

const numeros = [10];
const [a, b= 20] = numeros;

console.log(a,b);

//3. Usa desestructuracion para extraer dos propiedades de un objeto

const persona = {nombre: "Fer", edad: 20, ciudad: "La Paz"};
const{nombre, edad} = persona;

console.log (nombre, edad);

//4. Usa destructuracion para extraer dos propiedades de un objeto y asignalas a nuevas variables con nombres diferentes 

const {nombre: nombreUsuario, ciudad: ciudadResidencial} = persona;

console.log(nombreUsuario, ciudadResidencial);

//5. Usa desestructuracion para extraer dos propiedades de un objeto anidado 

const coche = {
    marca: "Toyota",
    motor: {
        tipo: "Hibrido",
        caballosDeFuerza: 121
    }
};

const{motor: {tipo, caballosDeFuerza} } = coche;
console.log(tipo, caballosDeFuerza);

//6. Usa propagacion para combinar dos arrays en uno nuevo 

const frutas = ["Manzana", "Pera"];
const verduras = ["Zanahoria", "Espinaca"];
const alimentos = [...frutas, ...verduras];

console.log(alimentos);

//7. Usa propagacion para crear una copia de un array

const copiaFrutas = [...frutas]; 
copiaFrutas.push("Naranja");

console.log(frutas); 

//8. Usa propagacion para combinar dos objetos en uno nuevo

const datosBasicos = {marca: "Toyota", modelo: "SUv"};
const datosExtra = {año: 2026, color: "Rojo"};
const cocheCompleto = {...datosBasicos, ...datosExtra};

console.log(cocheCompleto);

//9. Usa propagacion para crear una copia de un objeto

const copiaPersona = { ...persona};
copiaPersona.edad = 20;

console.log(persona.edad);
console.log(copiaPersona.edad);

//10. Combina desestructuracion y propagacion 
//En un array: extrae los primeros elementos y agrupa el resto con  rest (...)

const[primero, ...restoNumeros] = [1,2,3,4,5];

console.log(primero);
console.log(restoNumeros);

//En un obejto: extrae una propiedad y agrupa el resto; luego crear un objeto

const{marca, ...detallesCoche} = cocheCompleto;
const cocheActualizado = { ...detallesCoche, marca, disponible: true};

console.log(marca); 
console.log(detallesCoche);
console.log(cocheActualizado);