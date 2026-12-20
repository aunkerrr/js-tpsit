/*----------------------------------------*/

let numeri = [10, 20, 30, 40, 50];
numeri.push(60);
console.log(numeri);

numeri.unshift(0);
console.log(numeri);

numeri.pop();
console.log(numeri);

let arr_len = Math.floor(numeri.length / 2);
numeri.splice(arr_len, 1, 999);
console.log(numeri);

/*----------------------------------------*/

let persone = [
    { nome: "Luca", eta: 17 },
    { nome: "Anna", eta: 20 },
    { nome: "Marco", eta: 15 },
];

let person = persone.find(persona => persona.eta >= 18);
console.log(person);

let personIndex = persone.findIndex(persona => persona.eta >= 18);
console.log(personIndex);

if (persone.some(persona => persona.eta >= 18)) {
    console.log("There are at least one adult person");
} else {
    console.log("Nobody there is adult");
}

if (persone.every(persona => persona.eta >= 18)) {
    console.log("There are everybody adult");
} else {
    console.log("Not everybody is aldult there");
}

/*----------------------------------------*/

let numers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

let quad_nums = numers.map(a => a * a);
console.log(quad_nums);

let filter_quads = quad_nums.filter(a => a % 2 == 0);
console.log(filter_quads);

let accumulator = 0;
console.log(filter_quads.reduce((accumulator, currentValue) => (accumulator += currentValue)));

/*----------------------------------------*/

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const sumEven = numbers.filter(n => n % 2 === 0).reduce((acc, curr) => acc + curr, 0);

console.log(sumEven);

/*----------------------------------------*/

let parole = ["Imparare", "JavaScript", "è", "bello"];

let par_join = parole.join(" ");

console.log(par_join);

let par_join_rev = parole.reverse().join(" ");

console.log(par_join_rev);
console.log(parole);

/*----------------------------------------*/