const numero1 = parseInt(prompt("Ingrese un número:"));
const pantalla = document.getElementById("resultado");

if (isNaN(numero1)) {
  pantalla.innerHTML = "Por favor, ingrese un número válido.";
} else if (numero1 % 2 === 0) {
  pantalla.innerHTML = "El número es divisible por 2.";
} else if (numero1 % 3 === 0) {
  pantalla.innerHTML = "El número es divisible por 3.";
} else if (numero1 % 5 === 0) {
  pantalla.innerHTML = "El número es divisible por 5.";
} else if (numero1 % 7 === 0) {
  pantalla.innerHTML = "El número es divisible por 7.";
} else {
  pantalla.innerHTML = "El número no es divisible por ninguno de los números mencionados.";
}