console.log("Condicionales"); // Herramientas de control de flujo

const age = 20;

if (age >= 18) {
  console.log("Eres un adulto");
} else if (age < 0) {
  console.log("No puedes tener una edad negativa");
} else if (age === 1) {
  console.log("Tienes 1 ano");
} else {
  console.log("Eres menor de edad");
}

if (age % 2 === 0) {
  console.log("Tu edad es par");
} else {
  console.log("Tu edad es impar");
}

// Truthy & Falsy

let myCondition = true;
if (myCondition) {
  console.log("La condicion es Truthy");
} else {
  console.log("La condicion es Falsy");
}

// THRUTHY  |   FALSY
// true     |   false
// 1234     |   0
//"asdf"    |   ""
//          |   undefined
//          |   null
// []       |
// {}       |

console.log(!false);


const password = "";
console.log(password.length);
console.log(!password.length); // ! contrario yapıyor

if (!password.length) {
  console.log("Tu contrasena no puede estar vacia");
}
