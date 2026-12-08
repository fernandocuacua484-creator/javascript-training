// Strings

let myName = "Brais"
let greeting = "Hola" + myName + "!"
console.log(greeting)
console.log(typeof greeting)

//longitud 
console.log(greeting.length)

//Acceso a caracteres 
console.log(greeting[0])
console.log(greeting[11])

//Metodos comunes
console.log(greeting.toUpperCase())
console.log(greeting.toLowerCase())
console.log(greeting.indexOf("Hola"))
console.log(greeting.indexOf("Brais"))
console.log(greeting.indexOf("MoureDev"))
console.log(greeting.includes("Hola"))
console.log(greeting.includes("Brais"))
console.log(greeting.includes("MoureDev"))
console.log(greeting.slice(0, 10))
console.log(greeting.slice(0, 10))
console.log(greeting.replace("Brais", " MoureDev"))

//Template literals (plantillas literales)

let message = `Hola,
este es mi mundo 
de JavaScript`

console.log(message)

console.log(`Hola, ${myName}!`)