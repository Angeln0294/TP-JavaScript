const numero1 = parseInt(prompt("Ingrese el primer número:"));
const numero2 = parseInt(prompt("Ingrese el segundo número:"));
const numero3 = parseInt(prompt("Ingrese el tercer número:"));
const pantalla = document.getElementById("resultado")
const mayor = Math.max(numero1, numero2, numero3);

if (isNaN(numero1) || isNaN(numero2) || isNaN(numero3)) {
  pantalla.innerHTML = "Por favor, ingrese números válidos.";
} else {
  pantalla.innerHTML = "El número (" + mayor + ") es el mayor.";
}