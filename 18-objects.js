// Objects 

//Sintaxis

let person = {
    name: "Fernanndo",
    age: "20",
    alias: "Ferchob48"
}

// Acceso a propiedades 

// Notacion punto
console.log(person.name)

// Notacion de corchetes
console.log(person["name"])

//Modificacion

person.name = "Fernando Mariaca"
console.log(person.name)

console.log(typeof person.age)
person.age = "20"
console.log(person.age)
console.log(typeof person.age)

// Eliminacion de propiedades

delete person.age

console.log(person)

//Nueva propiedad 

person.email = "ferchmiguelmariacaojeda@gmail.com"
person["age"] = 20

console.log(person)

//metodos (funciones)

let person2 = {
    name: "Brais",
    age: 20,
    alias: "Ferchob48",
    walk: function () {
        console.log("La persona camina.")
    }
}
person2.walk()

// Anidacion de objects

let person3 = {
    name: "Fernando",
    age: 18,
    alias: "Ferchob48",
    walk: function () {
        console.log("La persona camina.")
    },
    job: {
        name: "Programador",
        exp: 1,
        work: function () {
            console.log("La persona trabaja")
        }
    }
}

console.log(person3)
console.log(person3.name)
console.log(person3.job)
console.log(person3.job.exp.name)
person3.job.work()

// Igualdad de objects 

let person4 = {
    name: 'Fernando Mariaca',
    alias: 'Ferchob 48',
    email: 'ferchmiguelmariacapojeDA@gmail.com',
    age: 20
}

console.log(person)
console.log(person4)

console.log(person == person)
console.log(person == person4)

console.log(person.name == person4.name)

//Iteracion

for (let key in person4) {
    console.log(key + ": " + person4[key])
}

//Funciones como objects 

function Person(name, age) {
this.name = name
this.age = age 
}

let person5 = new Person("Brais, 20 ") 
console.log(person5)
console.log(person5.name)

console.log(typeof person5)
console.log(typeof person4)