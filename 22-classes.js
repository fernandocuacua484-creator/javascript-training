// Clases

class person {

    constructor(name, age, alias){
        this.name = name
        this.ager = age 
        this.alias = alias
    }
}


//Sintaxis 

let person = new Person("Fer", 20, "Ferchob48")
let person2 = new Person("Fer", 20, "Ferchob48")

console.log(person)
console.log(person2)

console.log(typeof person)

//Valores por defecto 

class DefaultPerson{

    constructor(name = "Sin nombre ", age = 0, alias = "Sin alias") {
        this.name = name 
        this.age = age 
        this.alias = alias
    }

}

let person3 = new DefaulPerson("Fer", 20)

console.log(person3)

// Acceso a propiedades 

console.log(person3.alias)
console.log(person3["alias"])

person3.alias = "Ferchob48"

console.log (person3.alias)

//  Funciones en clases 

class PeersonWithMethod{

    constructor(name, age, alias) {
        this.name = name
        this.age = age
        this.alias = alias
    }

    walk() {
        console.log ("La persona camina.")
    }

}

let person4 = new PeersonWithMethod("Fer", 20, "Ferchob48")
person4.walk()

// Propiedades privadas 

class PrivatePerson {

    #bank 

    constructor(name, age, alias, bank) {
        this.name = name
        this.age = age
        this.alias = alias
        this.#bank = bank
    }

    pay() {
        this.#bank
    }

}

let person5  = new PrivatePerson("Fer", 20, "Ferchob48", "IRAN488496")

//No podemos acceder
//console.log(person5.bank) 
//person5.bank = "new IRSN488496" //bank no es #bank

console.log(person5)

// Getters y Setters 

class Getperson {

    #name
    #age
    #alias
    #bank

    constructor(name, age, alias, bank){
        this.#name = name 
        this.#age = age
        this.#alias = alias
        this.#bank = bank  
    }

    get name() {
        return this.#name 
    }

    set bank(bank) {
        this.#bank = bank    
    }

}

person6 = new GetPerson("fer", 20, "Ferchob48")

console.log(person6)
console.log(person6.name)









//Herencia

class  Animal {

    constructor(name) {
        this.name = name 
    }

    sound() {
        console.log("El animal emite un sonido generico")
    }

}

class Dog extends Animal {

    sound(){
        console.log("Guau!")
    }

run() {
    console.log("El perro corre")
}

}

class Fish extends Animal {

    constructor(name, size) {
        super()
    }

    swim() {
    console.log("El pez nada")

    }

}

let myDog = new Dog("Doggi")
myDog.run()
myDog.sound()

let myFish = new Fish ("FishXD", 10)
myFish.swim()
myFish.found()

//Metodos estaticos 
 
class MathOperations {

    static sum(a , b) {
        return a + b
    }
}

console.log (MathOperations.sum(5,10))

