//Exception

//Produce una excepcion
let myObject 
//console.log(myObject.email)

//Tratamiento de errores 

//try-catch 

try {
    // Codigo que intenta ejecutar
    console.log(myObject.email)
    console.log("Finaliza la ejecucion sin errores")
} catch {
    //Bloque de error 
    console.log("Se ha producido un error ")
}

// Captura del error

try {
    console.log(myObject.email)
} catch (error) {
    console.log("Se ha producido un error", error.message)
} 

// finally

try {
    console.log(myObject.email)
}  catch (error) {
    console.log("Se ha producido un error", error.message )
} finally {
    console.log("Este codigo se ejecuta siempre")
}

//No esta soportando 
//try {
//    console.log(myObject.email)
//} finally {
//    console.log("Este codigo se ejecutta siempre")
//}

// Lanzamiento de errores

// throw 

// throw new Error ("sE HAPRODUCIOD UN ERROR")

function sumIntegers(a, b) {
    if(typeof a ! == "number" || typeof b !== "number") {
        throw new TypeError ("Esta operacion solo suma numeros")    
    }
    if (!Number.isInteger(a) || !Number.isInteger(b))
        throw new
    }
    if (a == 0 || b === 0)
        throw new SuumZeroIntegerError("Se esta intentando sumar cero")
    }
        return a + b
}



