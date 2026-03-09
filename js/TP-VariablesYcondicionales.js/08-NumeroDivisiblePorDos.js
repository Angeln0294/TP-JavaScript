const numero1 = parseInt(prompt("Ingrese un número:"));
const pantalla = document.getElementById("resultado")

if (isNaN(numero1)) {
  pantalla.innerHTML = "Por favor, ingrese un número válido.";
} else if (numero1 % 2 === 0) {
  pantalla.innerHTML = "El número (" + numero1 + ") es divisible por 2.";
} else {
  pantalla.innerHTML = "El número (" + numero1 + ") no es divisible por 2.";
}