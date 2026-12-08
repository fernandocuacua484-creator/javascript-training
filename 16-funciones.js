//Funciones

//Simple

function myFunc() {
    console.log("hola funcion")
}

for (let i = 0; i < 5; i++){
    myFunc()
}

//Con parametros 

function myFuncWithParams() {
    console.log("Hola funcion")
}

myFuncWithParams("Brais")
myFuncWithParams("MoureDev")

// Funciones anonimas 

const myFunc2 = function(name) {
    console.log("Hola, ${name}!")
}

myFunc2("Brais Moure")

// Arrow functions 

const myFunc3 = (name) => {
    console.log("Hola, ${name}!")
}

const myFunc4 = (name) => console.log("Hola, ${name}!")

myFunc3("Brais Moure")
myFunc4("Brais Moure")

// Parametros

function sum(a, b) {
    console.log(a + b)
}

sum(5, 10)
sum(5)
sum()

function defaulSum(a = 0, b = 0) {
    console.log(a + b)
}

//Por defecto

defaultSum()
defaultSum(5)
defaulSum(5, 10)
defaulSum(b = 5)

//Retorno de valores 

function mult(a, b) {
    return a * b
}

let result = mult (5, 10)
console.log(result)

//Funciones anidadas

function extern( ){
    console.log("Funcion externa")
    function intern() {
        console.log("Funcion interna")
    }
    intern()
}

extern()
//intern() Error: fuera del scope

//Funciones de orden superior

function applyFunc(func, param) {
    func(param)
}

applyFunc(myFunc4, "funcion de orden superior")

// forEach

myArray = [1, 2, 3, 4]

mySet = new Set(["Fernando", "Mariaca", "Fermariaca", 20, true, "ferchmiguelmariacaojeda@gmail.com"])

myMap= new Map([
    ["name", "Fernando"],
    ["email", "ferchmiguelmariacaojeda@gmail.com"],
    ["age", 20 ]
])

myArray.forEach(function (value) {
    console.log(value)
})

myArray.forEach((value) => console.log(value))

mySet.forEach((value) => console.log(value))

myMap.forEach((value) => console.log(value))

