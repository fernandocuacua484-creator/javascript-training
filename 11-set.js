//set 

//Declaracion 

let mySet = new Set()

console.log(mySet)

//Inicializacion 

mySet = new Set(["Brais", "Moure", "mouredev", 20, tru, "fernado@mariaca.com"])

console.log(mySet)

//Metodos comunes

//Add y delete 

mySet.add("https://moure.dev")

console.log(mySet)

mySet.delete("https://moure.dev")

console.log(mySet) 

console.log (mySet.delete("Brais"))
console.log(mySet.delete(4))

console.log(mySet)

//has

console.log(mySet.has("Moure"))
console.log(mySet.has("Brais"))

//size

console.log(mySet.size)

//Convertir un set a array
let myArray = Array.from(mySet)
console.log(myArray)

//Conbertir un naaray a set 

mySet = new Set(myArray)
console.log(mySet)

//

mySet.add("FerOjeda@Mig.com")
mySet.add("FerOjeda@Mig.com")
mySet.add("FerOjeda@Mig.com")
console.log(mySet)

