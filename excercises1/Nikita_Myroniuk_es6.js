/*----------------------------------------*/

let number1 = 7;
let fino_a = 10;

function mult_table(a, b) {
    const arr = [];

    for (let i = 0; i <= b; i++) {
        arr.push(a * i);
    }

    return arr;
}

const result = mult_table(number1, fino_a);
console.log(result);

/*----------------------------------------*/

let start_of_addable = 1;
let end_of_addable = 100;
function self_add(a) {
    let result = 0;

    while (a <= 100) {
        result += a;
        a++;
    }

    return result;
}

let risultato = self_add(start_of_addable);
let formula_result = (end_of_addable * (end_of_addable + 1)) / 2;
console.log(risultato + " :result by formula: " + formula_result);

/*----------------------------------------*/

const arr = [-200, -450, -400, 3000, -650, -130, -70, 1300];
let pos_num = -1;
let i = 0;

do {
    pos_num = arr[i];
    i++;
} while (pos_num <= 0);

console.log(pos_num);

/*----------------------------------------*/

const names = ["Ada", "Aleksandr", "Elena", "Maximilian", "Alice", "Bob", "Charlie"];

for (let [index, name] of names.entries()) {
    console.log(++index + ". " + name);
}

/*----------------------------------------*/
