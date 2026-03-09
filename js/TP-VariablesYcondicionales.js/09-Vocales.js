const frase = prompt("Ingrese una frase:").toLowerCase();
let vocalesUnicas = "";
const pantalla = document.getElementById("resultado");

for (let i = 0; i < frase.length; i++) {
    let letra = frase.charAt(i);
    
    // Verificamos si es vocal Y si aún no la agregamos a la lista
    if ("aeiou".includes(letra) && !vocalesUnicas.includes(letra)) {
        vocalesUnicas += letra + " ";
    }
}

pantalla.innerHTML = vocalesUnicas || "No se encontraron vocales.";
