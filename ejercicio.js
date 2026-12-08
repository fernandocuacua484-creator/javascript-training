//1. Crea un array que almacene cinco animales

let animales =['Perro', 'Gato', 'Elefante', 'Tigre', 'Cuervo']
//2. Añade dos mas, Uno al principio y otro al final

animales.unshift('Aguila')
animales.push('Delfin')

//3. Elimina el que se encuentra en tercera posicion 

animales.splice(2, 1); 

//4. Crea un set que almacene 5 libros 

let libros = new Set([
    'El caballero de la armadura oxidada',
    '1945',
    'Metro 2033',
    'Assasins creed 2',
    'La metamorfosis'
]) ;

//5. Añade dos mas. Uno de ellos repetido

libros.add('1945')
libros.add('El principito')

console.log("Libros:", libros);

//6. Elimina uno concreto a tu eleccion 

libros.delete('El principito');

//7. Crea un mapa que asocie el numero del mes a su nombre 

let mesesMap = new Map ([
    [1, 'Enero'],
    [2, 'Febrero'],
    [3, 'Marzo'],
    [4, 'Abril'],
    [5, 'Mayo'],
    [6, 'Junio'],
    [7, 'Julio'],
    [8, 'Agosto'],
    [9, 'Septiembre'],
    [10,'Octubre'],
    [11,'Noviembre'],
    [12, 'Diciembre']
]);

//8. Comprueba si el mes numero 5 existe en el map e imprime su valor 

if (mesesMap.has(5)) {
    console.log(mesesMap.get(5)); 
}


//9. Añade el mapa una clave con un array como que almacene los meses de verano

mesesMap.set('verano'['Junio', 'Julio', 'Agosto']);

console.log(mesesMap.get('verano'));

//10. Crea un array, trasnformalo a un Set y almacenaloa en un Map

let miArray = ['Manzana', 'Pera', 'Banana', 'Uva', 'Chirimoya'];

let miSet = new Set(miArray);

let contenedorMap = new Map ();
contenedorMap.set('frutasUnicas', miSet);

console.log(contenedorMap.get('frutasUnicas'));



