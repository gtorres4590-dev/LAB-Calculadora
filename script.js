let numero1 = parseFloat(prompt("Ingrese el primer numero: "));
let numero2 = parseFloat(prompt("Ingrese el segundo numero "));

function suma(a,b) {
    return a + b;
}

function resta(a,b) {
    return a - b;
}

function multiplicacion(a,b) {
    return a * b;
}

function division(a,b) {
    return a / b;
}

let resultadoSuma = suma(numero1, numero2);
console.log(resultadoSuma);

let resultadoResta = resta(numero1, numero2);
console.log(resultadoResta);

let resultadoMultiplicacion = multiplicacion(numero1, numero2);
console.log(resultadoMultiplicacion);

let resultadoDivision = division(numero1, numero2);
console.log(resultadoDivision);