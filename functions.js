console.log("Funciones");

function sayHello() {
  console.log("Hello!");
}
sayHello();
// se va a ejecutar cuando lo queremos, no automaticamente

function saySomething(message) {
  console.log(message);
}
saySomething("Esto es un mensaje");
saySomething("Otro mensaje");

function sum(n1, n2) {
  const result = n1 + n2;
  console.log(result);
}

sum(10, 5);
sum(20, 30);

function multiply(n1, n2) {
  const result = n1 * n2;
  return result;
}
const mutliplyResult = multiply(3, 4);
console.log(mutliplyResult);

//function subtract(n1, n2) {
//  return n1 - n2;
// }

const subtract = function (n1, n2) {
  return n1 - n2;
}

console.log(subtract(10, 7));


// Arrow functions

//const divide = function (n1, n2){
//    return n1 / n2;
// }

const divide = (n1, n2) => {
  return n1 / n2;
}

 console.log(divide(40, 4));


 //const toUpper = (msg) => {
 //   return msg.toUpperCase ();
 // }

 const toUpper = msg => 
     msg.toUpperCase ();
 
 console.log(toUpper("adios!"));
 
  
