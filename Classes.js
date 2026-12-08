// 1. Crea una clase que reciba dos propiedades
// 2. Añade un metodo a la clase que utilice las propiedades
// 4. Añade un metodo estatico a la primera clase
class Persona {
  constructor(nombre, edad) {
    this.nombre = nombre;
    this.edad = edad;
  }

  saludar() {
    return `Hola, soy ${this.nombre} y tengo ${this.edad} años.`;
  }

  static informacionGeneral() {
    return "La clase Persona representa a un individuo con nombre y edad.";
  }
}

// 3. Muestra los valores de las propiedades e invoca a la funcion
const persona1 = new Persona("Ana", 25);
console.log("Nombre:", persona1.nombre);
console.log("Edad:", persona1.edad);
console.log(persona1.saludar());

// 5. Haz uso del metodo estatico
console.log(Persona.informacionGeneral());

// 6. Crea una clase que haga uso de herencia
// 10. Sobreescribe un metodo de una clase que utilice herencia
class Estudiante extends Persona {
  constructor(nombre, edad, carrera) {
    super(nombre, edad);
    this.carrera = carrera;
  }

  saludar() {
    return `Hola, soy ${this.nombre}, tengo ${this.edad} años y estudio ${this.carrera}.`;
  }
}

const estudiante1 = new Estudiante("Luis", 21, "Ingeniería");
console.log(estudiante1.saludar());

// 7. Crea una clase que haga uso de getters y setters
// 8. Modifica la clase con getters y setters para que use propiedades privadas
class CuentaBancaria {
  #saldo;

  constructor(titular, saldoInicial = 0) {
    this.titular = titular;
    this.#saldo = saldoInicial;
  }

  get saldo() {
    return this.#saldo;
  }

  set saldo(nuevoSaldo) {
    if (nuevoSaldo < 0) {
      console.log("El saldo no puede ser negativo.");
      return;
    }
    this.#saldo = nuevoSaldo;
  }
}

// 9. Utiliza los get y set y muestra sus valores
const cuenta = new CuentaBancaria("Carlos", 100);
console.log("Saldo inicial:", cuenta.saldo);

cuenta.saldo = 250;
console.log("Saldo actualizado:", cuenta.saldo);

cuenta.saldo = -50;
console.log("Saldo final:", cuenta.saldo);