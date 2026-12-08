//Console

//log

console.log("GHola, Javascript!")

//error 

console.error("Este es un mensaje de error.")
console.log ("Error al conectarse a la base de datos:", new Error ("Conexion fallida."))

//warn

console.warn("Este es un mensaje de advertencia.")

//info

console.info("Este es un mensaje de informacion adicional.")

//table 

let data = [
    ["Fer", 20],
    ["Miguel", 15]
]

console.table(data)

data = [
    {name: "Fer", age: 20},
    {name: "Miguel", age: 15}
]

console.table(data)

//group

console.group("Usuarios:")
console.log("Nombre: Fer:")
console.log("Edad 20")
console.groupEnd()

//time

console.time("Tiempo de ejecucion")

for (let i = 0; i < 10000; i++) {

}

console.timeEnd("Tiempo de ejecucion ")

for ( let i = 0; i < 10000; i++) {

}

console.timeEnd("Tiempo de ejecucion 2")

for(let i = 0; i < 10000; i++) {

}

console.tiemEnd("Tiempo de ejecucion 1")

//assert

let age = 18 
console.assert(age >= 18)

//count 

console.count("Click")
console.count("Click")
console.count("Click")
console.countReset("Click")
console.count("Click")

//trace

function funcA() {
    funcB()
}

function funcB() {
    console.trace("Seguimiento de la ejecucion.")
}

funcA()

//clear

//console.clear()

