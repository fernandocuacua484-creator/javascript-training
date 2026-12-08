//1.Crea un objeto con 3 propiedades 
let coche = {
    marca: "Toyota",
    modelo: "Corolla",
    año: 2021
}



//2.Accede y muestra su valor 

console.log(coche.marca);
console.log(coche["modelo"]);
console.log(coche.año); 


//3. Agrega una nueva propiedad

coche.color= "Rojo";

console.log(coche);

//4. Elimina una de las 3 primeras propiedades 

delete coche.año;

console.log(coche);

//5. Agrega una funcion e invocala

coche.arrancar = function() {
    console.log('El {$this.marca} ${this.modelo} esta encendido.');
}

coche.arrancar();

//6. Itera las propiedades del objeto

for (let clave in coche) {
    console.log('${clave}: ${coche[clave]}');
}

//7. Crea un objeto anidado 

coche.motor = {
    tipo: "Hibrido",
    caballosDeFuerza: 121,
    encendido: false 
};

//8. Accede y muestra el valor de las propiedades anidadas 

console.log(coche.motor.tipo);
console.log(coche.motor["caballosDeFuerza"]);


//9. Comprueba si los dos objetos creados son iguales

let otroCoche = {
    marca: "Toyota",
    modelo: "Corolla",
    color: "Negro"
};

//10. Comprueba si dos propiedades diferentes son iguales