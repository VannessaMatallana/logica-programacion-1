// PROFE: 
// Profe, mientras hacía el laboratorio me dio curiosidad saber si este mismo código 
// con "prompt" se podía ejecutar en la terminal de VS Code usando Node.js. 
// Al intentarlo, me dio un error de "prompt is not defined", por lo que me puse a investigar.
// Aprendí que "prompt" y "alert" son herramientas exclusivas del navegador. 
// Para quitarme la duda y ver cómo funcionaba en la terminal, investigué cómo crear un 
// archivo de test aparte (usando el módulo "readline" de Node) solo para verificar 
// la diferencia entre ejecutar código en el navegador y en consola. 
// Me pareció un experimento súper interesante para entender un poco mejor JavaScript, ya que soy nueva en esto.

let input1 = prompt("Ingresa el primer número:");
let input2 = prompt("Ingresa el segundo número:");
let input3 = prompt("Ingresa el tercer número:");

let num1 = parseInt(input1);
let num2 = parseInt(input2);
let num3 = parseInt(input3);

if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
    alert("¡Error! Tienes que ingresar números válidos.");
    console.log("Error: Uno o más datos no son números.");
} else {
    console.log("Números ingresados: " + num1 + ", " + num2 + ", " + num3);
    console.log("---");
    if (num1 === num2 && num2 === num3) {
        console.log("Los números son iguales: " + num1 + ", " + num2 + ", " + num3);
    } else {
        
        let mayor, centro, menor;

        if (num1 >= num2 && num1 >= num3) {
            mayor = num1;
        } else if (num2 >= num1 && num2 >= num3) {
            mayor = num2;
        } else {
            mayor = num3;
        }

        if (num1 <= num2 && num1 <= num3) {
            menor = num1;
        } else if (num2 <= num1 && num2 <= num3) {
            menor = num2;
        } else {
            menor = num3;
        }

        centro = (num1 + num2 + num3) - mayor - menor;

        console.log("Mayor a menor: " + mayor + ", " + centro + ", " + menor);
        console.log("Menor a mayor: " + menor + ", " + centro + ", " + mayor);
    }
}