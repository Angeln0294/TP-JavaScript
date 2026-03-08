const numero1 = parseInt(prompt("Ingrese el primer número:"));
const numero2 = parseInt(prompt("Ingrese el segundo número:"));
const pantalla = document.getElementById("resultado")

if (numero1 > numero2) {
  pantalla.innerHTML = "El número (" + numero1 + ") es mayor.";
} else if (numero2 > numero1) {
  pantalla.innerHTML = "El número (" + numero2 + ") es mayor.";
} else {
  pantalla.innerHTML = "Ambos números son iguales.";
}