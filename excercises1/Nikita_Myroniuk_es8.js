/*----------------------------------------*/

function calcola_base(a, b) {
    return a * b;
}

console.log(calcola_base(10, 20));

/*----------------------------------------*/

let a = 10;
let b = 20;

let multiply = (a, b) => a * b;
console.log(multiply(a, b));

/*----------------------------------------*/

let nome = "Luca";
let lang = "it";

function saluta(nome, lingua = "it") {
    if (lingua === "en") {
        console.log("Hello, " + nome);
    } else if (lingua === "it") {
        console.log("Ciao, " + nome);
    } else {
        console.log("Wrong arguments.");
    }
}

saluta(nome, lang);

/*----------------------------------------*/

let numeri = [1, 2, 3, 4, 5, 6, 7, 8, 9];

function elabora(array, callback) {
    let result = [];

    for (let element of array) {
        result.push(callback(element));
    }

    return result;
}

let risult = elabora(numeri, n => n * 2);
console.log(risult);

risult = elabora(numeri, n => n ** 2);
console.log(risult);

/*----------------------------------------*/

/*----------------------------------------*/
