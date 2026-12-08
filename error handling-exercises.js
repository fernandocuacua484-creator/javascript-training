//1. Captura una excepcion utilizando try-catch 

try {
    const resultado = JON.parse("{json mal formado}");
    console.log(resultado);
} catch (error) {
    console.error("Error capturado:", error.message);
}

//2. Captura una excepcion utilizando try-catch y finally

let conexionAbierta = false;

try{
    conexionAbierta = true; 
    console.log ("Leyendo datos.... ");
    throw new Error("Fallo de Lectura");
} catch(error) {
    console.error("Se produjo un error: "); error.message;
} finally {
    conexionAbierta = false; 
    console.log("Limpieza ejecutada. Conexion abierta:", conexionAbierta)
}

//3. Lanza una excepcion generica 

function dividir(a, b) {
    if (b === 0) { 
        
    }
}

//4. Crea una excepcion personalizada 

class ValidacionError extends Error {
    constructor(mensaje, codigo = 400) {
        super(mesaje);
        this.name = "ValidacionError";
        this.codigo = codigo;
    }
}

class PropiedadFaltanteError extends Error {
    constructor(propiedad){
        super(`La propiedad '${propiedad}' es obligatoria y no existe en el objeto.`)
        this.name = "PropiedadFaltanteError";
    }
}

//5. Lanza una excepcion  personalizada

function verificarEdad(edad) {
    if (edad < 20) {
        throw new ValidacionError("El usuario debe ser mayor de edad.", 403);
    }
    return "Acceso concedido";
}

try {
    verificarEdad(15); 
} catch (error) {
    console.error(`[${error.name }] (${error.codigo}): ${error.message}`);
}

//6. Lanza varias excepciones segun una logica definida

function procesarPago(monto, saldoDisponible) {
    if (typeof monto !== "number"  || isNAN(monto)) {
        throw new TyperError ("El monto deber ser un numero valido."); 
    }
    if (monto <=0) {
        throw new RangeError("El monto a pagar debe ser un numero valido.");
    } 
    if (monto > saldoDisponible) {
        throw new ValidacionError("Saldo insuficiente para realizar la operacion.")
    }
    return saldoDisponible - monto;
}

//7. Captura varias excepciones en un mismo try-catch

try {
    procesarPago(600, 500); 
} catch (error) {
    if(error instanceof TypeError) {
        console.error("Error de tipo:", error.message);
    } else if (error instanceof RangeError) {
        console.error("Error de rango:", error.message);
    }
}




//8. Crea un bucle que intente transformar a float cada valor y capture y muestre los errores 

//9. Crea una funcion que  verifique si un objeto tiene una propiedad especifica y lance una excepcion personal

//10. Crea una funcion que realice reintentos en caso de error hsta un maximo de 10 