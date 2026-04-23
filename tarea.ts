//1.	Declara una variable que pueda almacenar número o string y 
// crea una función que valide si el valor es número; si lo es, multiplícalo por 2,
//  si es texto, muéstralo en mayúsculas. 


let valor: number|string = 0;


function validador(valor: number|string): number |string {
    if(typeof valor === "number"){
        return valor= valor * 2
    }
    if(typeof valor === "string"){
        return valor.toUpperCase()
    }
    return valor

    }

console.log(validador(5));
console.log(validador("hola"));


//2.	Crea una función que reciba un arreglo de números y 
// retorne la suma total de sus elementos. 

let numeros=[];
let suma:number=0;
function arregloNumeros (numeros:number[]):number{
    for(let sumNumero of numeros){
        suma= suma + sumNumero;
    }
    return suma;
}


console.log(arregloNumeros([1, 2, 3, 4, 5])); // 15


//3. Define una interfaz Persona con nombre, edad y un método que retorne un mensaje personalizado.

interface Persona {
    nombre: string;
    edad: number;
    saludar(): string;
}

const persona1: Persona = {
    nombre: "Juan",
    edad: 25,
    saludar() {
        return `Hola, mi nombre es ${this.nombre} y tengo ${this.edad} años`;
    }
};

console.log(persona1.saludar());


//4. Crea un arreglo de objetos usando una interfaz Producto (nombre, precio)
// y muestra solo los productos con precio mayor a 50.

interface Producto {
    nombre: string;
    precio: number;
}

const productos: Producto[] = [
    { nombre: "Mouse", precio: 30 },
    { nombre: "Teclado", precio: 80 },
    { nombre: "Monitor", precio: 200 }
];

const productosCaros = productos.filter(p => p.precio > 50);
console.log(productosCaros);


//5. Implementa una función que reciba un objeto de tipo Empleado
// y retorne un mensaje indicando si su salario es alto o bajo.

interface Empleado {
    nombre: string;
    salario: number;
}

function evaluarSalario(empleado: Empleado): string {
    if (empleado.salario >= 2000) {
        return `${empleado.nombre} tiene un salario alto`;
    } else {
        return `${empleado.nombre} tiene un salario bajo`;
    }
}

console.log(evaluarSalario({ nombre: "Carlos", salario: 2500 }));


//6. Crea una clase CuentaBancaria

class CuentaBancaria {
    private saldo: number;

    constructor(saldoInicial: number) {
        this.saldo = saldoInicial;
    }

    depositar(monto: number): void {
        this.saldo += monto;
        console.log(`Depósito realizado. Nuevo saldo: ${this.saldo}`);
    }

    retirar(monto: number): void {
        if (this.saldo - monto >= 0) {
            this.saldo -= monto;
            console.log(`Retiro realizado. Nuevo saldo: ${this.saldo}`);
        } else {
            console.log("Fondos insuficientes");
        }
    }
}

const cuenta = new CuentaBancaria(1000);
cuenta.depositar(500);
cuenta.retirar(200);
cuenta.retirar(2000);


//7. Define una interfaz Empresa que contenga un arreglo de empleados
// y crea una función que muestre todos los nombres

interface Empresa {
    empleados: Empleado[];
}

function mostrarEmpleados(empresa: Empresa): void {
    empresa.empleados.forEach(emp => {
        console.log(emp.nombre);
    });
}

const empresa1: Empresa = {
    empleados: [
        { nombre: "Ana", salario: 1500 },
        { nombre: "Luis", salario: 3000 }
    ]
};

mostrarEmpleados(empresa1);


//8. Función genérica que retorne el último elemento

function obtenerUltimo<T>(arreglo: T[]): T {
    return arreglo[arreglo.length - 1];
}

console.log(obtenerUltimo([1, 2, 3]));
console.log(obtenerUltimo(["a", "b", "c"]));


//9. Clase Estudiante

class Estudiante {
    public nombre: string;
    public nota: number;

    constructor(nombre: string, nota: number) {
        this.nombre = nombre;
        this.nota = nota;
    }

    aprobo(): string {
        return this.nota >= 3
            ? `${this.nombre} aprobó`
            : `${this.nombre} no aprobó`;
    }
}

const estudiante1 = new Estudiante("Pedro", 4);
console.log(estudiante1.aprobo());


//10. Interfaz genérica Respuesta<T>

interface Respuesta<T> {
    data: T;
    status: number;
}

const respuestaString: Respuesta<string> = {
    data: "Operación exitosa",
    status: 200
};

const respuestaNumero: Respuesta<number> = {
    data: 123,
    status: 200
};

console.log(respuestaString);
console.log(respuestaNumero);