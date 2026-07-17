// ARCHIVO DE TEST PARA PROBAR EN NODE.JS
const readline = require('readline');

const interfaz = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

interfaz.question("Número 1: ", (in1) => {
    interfaz.question("Número 2: ", (in2) => {
        interfaz.question("Número 3: ", (in3) => {
            
            let n1 = parseInt(in1);
            let n2 = parseInt(in2);
            let n3 = parseInt(in3);

            if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
                console.log("Ingresa números válidos, por favor.");
            } else {
                if (n1 === n2 && n2 === n3) {
                    console.log("Son iguales: " + n1 + ", " + n2 + ", " + n3);
                } else {
                    let mayor, centro, menor;

                    if (n1 >= n2 && n1 >= n3) mayor = n1;
                    else if (n2 >= n1 && n2 >= n3) mayor = n2;
                    else mayor = n3;

                    if (n1 <= n2 && n1 <= n3) menor = n1;
                    else if (n2 <= n1 && n2 <= n3) menor = n2;
                    else menor = n3;

                    centro = (n1 + n2 + n3) - mayor - menor;

                    console.log("\n--- RESULTADOS ---");
                    console.log("Mayor a menor: " + mayor + ", " + centro + ", " + menor);
                    console.log("Menor a mayor: " + menor + ", " + centro + ", " + mayor);
                }
            }
            interfaz.close();
        });
    });
});