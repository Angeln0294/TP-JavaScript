const numero = parseInt(prompt("Ingrese un número:"));
const pantalla = document.getElementById("resultado");
let divisores = " ";

if (numero % 2 === 0) { divisores += "2 "; }
if (numero % 3 === 0) { divisores += "3 "; }
if (numero % 5 === 0) { divisores += "5 "; }
if (numero % 7 === 0) { divisores += "7 "; }

if (divisores !== "") {
    pantalla.innerHTML = "El número " + numero + " es divisible por: " + divisores;
} else {
    pantalla.innerHTML = "No es divisible por ninguno de los cuatro (2, 3, 5 o 7).";
}
