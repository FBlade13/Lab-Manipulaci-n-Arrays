//Ejercicio 1
const prompt = require("prompt-sync")();

let total = parseInt(prompt("Ingrese el total de la cuenta:"));
let propina = parseInt(prompt("ingrese la propina:"));
function calcularpropina (total, propina){
    return total + propina;

}
console.log("El total a pagar Es: " + calcularpropina(total, propina));

//Ejercicio2: Validar contraseña

function validarContraseña(contraseña) {
 let tieneLongitud = contraseña.length >= 8;
    let tieneNumero = false;
   let tieneMayuscula = false;
 
    for (let letra of contraseña) {
         if (!isNaN(letra) && letra !== " ") {
           tieneNumero = true;
        }
 
        if (letra === letra.toUpperCase() && letra !== letra.toLowerCase()) {
            tieneMayuscula = true;
        }
    }
 
    return tieneLongitud && tieneNumero && tieneMayuscula;
}
 
let contraseñaUsuario = prompt("Ingrese una contraseña: ");
 
if (validarContraseña(contraseñaUsuario)) {
    console.log("La contraseña es válida.");
} else {
    console.log("La contraseña no es válida.");
}

// Ejercicio 3: Buscar Producto en Inventario

const inventario = [
    { nombre: "Camisa", precio: 20 },
    { nombre: "Zapatos", precio: 50 },
    { nombre: "Pantalón", precio: 35 },
    { nombre: "Gorra", precio: 15 }
];
 
function buscarProducto(nombre, inventario) {
    for (let producto of inventario) {
        if (producto.nombre.toLowerCase() === nombre.toLowerCase()) {
            return producto;
        }
    }
 
    return null;
}
 
let productoBuscado = prompt("Ingrese el nombre del producto que desea buscar: ");
 
let productoEncontrado = buscarProducto(productoBuscado, inventario);
 
if (productoEncontrado !== null) {
    console.log("Producto encontrado:");
    console.log(productoEncontrado);
} else {
    console.log("Producto no encontrado.");
}

// EJERCICIO 4: CALCULAR PROMEDIO DE NOTAS

function calcularPromedio(notas) {
    let suma = 0;
 
    for (let nota of notas) {
        suma = suma + nota;
    }
 
    let promedio = suma / notas.length;
 
    return promedio.toFixed(2);
}
 
let notasTexto = prompt("Ingrese las notas separadas por comas. Ejemplo: 4.5,3.8,5.0: ");
 
let notas = notasTexto.split(",").map(Number);
 
let promedioNotas = calcularPromedio(notas);
 
console.log("El promedio de notas es:", promedioNotas);

// EJERCICIO 5: FILTRAR USUARIOS POR EDAD
 
const usuarios = [
    { nombre: "Ana", edad: 25 },
    { nombre: "Carlos", edad: 17 },
    { nombre: "María", edad: 30 },
    { nombre: "Pedro", edad: 15 },
    { nombre: "Laura", edad: 20 }
];
 
function filtrarUsuarios(usuarios, edadMinima) {
    let usuariosFiltrados = [];
 
    for (let usuario of usuarios) {
        if (usuario.edad >= edadMinima) {
            usuariosFiltrados.push(usuario);
        }
    }
 
    return usuariosFiltrados;
}
 
let edadMinima = Number(prompt("Ingrese la edad mínima: "));
 
let resultadoUsuarios = filtrarUsuarios(usuarios, edadMinima);
 
console.log("Usuarios que cumplen con la edad mínima:");
console.log(resultadoUsuarios);

// EJERCICIO 6: CONTADOR DE PALABRAS
 
function contarPalabras(texto) {
    let palabras = texto.trim().split(" ");
 
    if (texto.trim() === "") {
        return 0;
    }
 
    return palabras.length;
}
 
let textoUsuario = prompt("Ingrese un texto: ");
 
let cantidadPalabras = contarPalabras(textoUsuario);
 
console.log("Cantidad de palabras:", cantidadPalabras);
 
 
// EJERCICIO 7: SIMULADOR DE CAJERO AUTOMÁTICO
 
function retirarDinero(saldo, monto) {
    if (monto > saldo) {
        return "Fondos insuficientes";
    } else {
        let nuevoSaldo = saldo - monto;
        return nuevoSaldo;
    }
}
 
let saldoActual = Number(prompt("Ingrese su saldo actual: "));
let montoRetirar = Number(prompt("Ingrese el monto a retirar: "));
 
let resultadoRetiro = retirarDinero(saldoActual, montoRetirar);
 
if (resultadoRetiro === "Fondos insuficientes") {
    console.log(resultadoRetiro);
} else {
    console.log("Retiro exitoso. Su nuevo saldo es:", resultadoRetiro);
}
 
 
// EJERCICIO 8: CAMBIO DE MONEDA
 
function convertirMoneda(monto, monedaDestino) {

    const valorUSD = 3900;

    const valorEUR = 4200;
 
    if (monedaDestino.toUpperCase() === "USD") {

        return monto / valorUSD;

    } else if (monedaDestino.toUpperCase() === "EUR") {

        return monto / valorEUR;

    } else {

        return null;

    }

}
 
let montoCOP = Number(prompt("Ingrese el monto en pesos colombianos COP: "));

let monedaDestino = prompt("Ingrese la moneda destino USD o EUR: ");
 
let resultadoConversion = convertirMoneda(montoCOP, monedaDestino);
 
if (resultadoConversion !== null) {

    console.log("Resultado de la conversión:", resultadoConversion.toFixed(2), monedaDestino.toUpperCase());

} else {

    console.log("Moneda no válida. Debe escribir USD o EUR.");

}
 