console.log("Hello World!");

// Variables primitivos
// always with Let. Variable podemos cambiar

let username = "Hikmet";
console.log(username);

username = "Maria"
console.log(username);


//Tipos de variables . Tipos de datos

let myString = "Hola";
let myNumber = 1234;
let myBoolean = true;
let myUndefined;
let myNull = null;

console.log(myString);
console.log(myNumber);
console.log(myBoolean);
console.log(myUndefined);
console.log(myNull);

console.log(typeof myString);
console.log(typeof myNumber);
console.log(typeof myBoolean);
console.log(typeof myUndefined);
console.log(typeof myNull);

// Strings

let doubleQuoteMsg = "\"Hola\", me llamo Hiko";
console.log(doubleQuoteMsg);

let singleQuoteMsg =  'Hola\\, me llamo Hiko';
console.log(singleQuoteMsg);

let templateString = `Hola soy ${username}`;
console.log(templateString);

console.log(username.length);
console.log(username.toUpperCase());
console.log(username.toLowerCase());
console.log(username);
// cubos: metodo,funcion con parentesis / caja de zapatos: propiedad sin parantesis

let otherMsg = "        otro mensaje     ";
console.log(otherMsg.trim());

// Operadores Numericos

let num1 = 10;
let num2 = 5;

const sumResult = num1 + num2;
console.log(sumResult);

const subResult = num1 - num2;
console.log(subResult);

const mulResult = num1 * num2;
console.log(mulResult);

const divResult = num1 / num2;
console.log(divResult);

const moduleResult = num1 % num2;
console.log(moduleResult);

num1 = 20;
console.log(num1);

num1 = num1 + 5;
console.log(num1);

num1 += 5;
console.log(num1);

num1 -= 5;
console.log(num1);

num1 *= 5;
console.log(num1);

num1 /= 5;
console.log(num1);

//num1 += 1;
//console.log(num1);

num1++;
console.log(num1); //operador auto incremental

num1--;
console.log(num1); //operador auto decremental

num1 = 10;

console.log(num1++);
console.log(num1);

num1 = 10;

console.log(++num1);
console.log(num1);
