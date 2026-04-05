console.log("Arrays & Objects");
// Variables no primitivos
// Arrays (Numerico): collecion ordenada de elementos
// Arrays and Objetos always with constantes const. Constante no podemos cambiar

const numArray = [10, 20, 30, 40, 50,];
console.log(numArray);
console.log(numArray [0]);
console.log(numArray [3]);
console.log(numArray [4]);
console.log(numArray.length);
console.log(numArray [numArray.length - 1]);
console.log(numArray[999]);

const nameArray = ["Alberto", "Beatriz", "Carlos"];
console.log(nameArray);
console.log(nameArray [2]);

nameArray.push("Daniel");
console.log(nameArray);

nameArray.pop();
console.log(nameArray);

nameArray.unshift("Maria");
console.log(nameArray);

nameArray.shift();
console.log(nameArray);

nameArray.splice(1, 0, "Numbre anadido");
console.log(nameArray);

nameArray.splice(1, 1);
console.log(nameArray);


// Objetos: collecion de propiedades (sin ordenar)

const book = {
    title: "Harry Potter",
    pages: 200,
    author: "J.K Rowling"
};

console.log(book);
console.log(book.title);
console.log(book["author"]);

book.pages = 300;
console.log(book);

