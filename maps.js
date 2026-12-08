//Map

//Declaracion

let myMap = new Map()
console.log(myMap)

//Inicializacion 

myMap = new Map ([
    ["name", "Fer"]
    ["email","FerOjeda@Mig.com"]
    ["age", 20]
])

console.log(myMap)

//Metodos y prioridades


//set 

myMap.set("alias", Fernando)
myMap.set("name", "Fernando Mariaca")

console.log(myMap)

//get 

console.log(myMap.get("name"))
console.log(myMap.get("name"))

//has 

console.log(myMap.has("surname"))
console.log(myMap.has("age"))

//delete

myMap.delete("email")

console.log(myMap)

// clear

myMap.clear()

console.log(myMap)

//size

console.log(myMap.size)

//keys y values

console.log(myMap.keys())
console.log(myMap.values())
console.log(myMap.entries())



