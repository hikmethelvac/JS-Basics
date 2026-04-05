console.log("Bucles (Loops)"); // Herramientas de control de flujo,
//  nos permite es repetir una linea o bloque de codigo tantas veces como nosotros queramos

// Bucle for

for (let i = 1; i <= 10; i++) {
  console.log(i);
}

console.log("El programa ha llegado hasta aqui");

const nameArray = ["Alberto", "Beatriz", "Carlos", "Daniel"];

for (let i = 0; i < nameArray.length; i++) {
  console.log(nameArray[i]);
}

for (let i = 10; i >= 0; i--) {
  console.log(i);
}

// Bucle while

let counter = 1;
while (counter <= 100) {
  console.log(counter);

  counter++;
}

// Bucle for of

for(const username of nameArray) {
  console.log(username);
  
}

console.log("El programa ha llegado hasta aqui");
