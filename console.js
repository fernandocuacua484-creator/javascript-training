//1.Crea una funcion que utilice error correctamente 

function dividir(a, b) {
    if (b === 0) {
        console.error(" Error: No es posible dividir entre cero", {a,b});
        return null;
    }
    return a / b;
}

dividir(10, 0);

//2.Crea una funcion que utilice warn correctamente 

function CalcularDescuento(precio, porcentaje) {
    if(porcentaje > 50) {
        console.warn(`Advertencia:  Un descuento del ${porcentaje}% es inusualmente alto.`);
    }
    return precio - (precio * porcentaje) /100;
}

CalcularDescuento(100, 75);

//3.Crea una funcion que utilice info correctamente 

function iniciarServicio(nombreServicio, puerto) {
  console.info(`Servicio "${nombreServicio}" iniciado correctamente en el puerto ${puerto}.`);
}

iniciarServicio("API de Usuarios", 3000);

//4.Utiliza table

const usuarios = [
  { id: 1, nombre: "Ana", rol: "Admin" },
  { id: 2, nombre: "Luis", rol: "Editor" },
  { id: 3, nombre: "Sofía", rol: "Visor" }
];

console.table(usuarios);

//5.Utiliza group

console.group("Detalles de la orden #1042");
console.log("Cliente: Carlos Mendoza");
console.log("Total: $149.50");
console.log("Estado: Pagado");
console.groupEnd();

//6.Utiliza time

console.time("Procesamiento de datos");

let suma = 0;
for (let i = 0; i < 1_000_000; i++) {
  suma += i;
}

console.timeEnd("Procesamiento de datos");

//7. Valida con assert si un numeroi es positivo

 function validarPositivo(numero) {
  console.assert(numero > 0, `El número ${numero} no es positivo.`);
}

validarPositivo(5);   // No muestra nada
validarPositivo(-3);  // Muestra el mensaje de aserción fallida

//8.Utiliza count 

function registrarClic(boton) {
  console.count(`Clics en ${boton}`);
}

registrarClic("Guardar");
registrarClic("Guardar");
registrarClic("Cancelar");
registrarClic("Guardar");

//9.Utiliza trace

function pasoA() {
  pasoB();
}

function pasoB() {
  console.trace("Rastreo desde pasoB");
}

pasoA();

//10. Utiliza Clear

console.clear();