/*----------------------------------------*/

let a = 15;
let b = 10;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);


/*----------------------------------------*/


let x = 5;
let y = "5";

console.log(x == y); /* guarda solo il contenuto con la convertazione (type casting automatica) */
console.log(x === y); /* guarda sia che contenuto che i tipi (si usa de facto) */


/*----------------------------------------*/


let five = 5;
let five_str = "5";

let two = 2;
let two_str = "2";

console.log(five + five_str); /* concatenation -> "55" (string) */
console.log(five - two_str);  /* implicit type coercion -> 3 (number) */


/*----------------------------------------*/


function even_odd(x)  {
    if (x % 2 === 0) {
        console.log("even");
    } else {
        console.log("odd");
    }
}

/* > even_odd(5);
    *odd
    *undefined
    *> even_odd(6);
    *even
    *undefined
    *> even_odd(-1);
    *odd
    *undefined
    *> even_odd(-2);
    *even
    *undefined
    *> 
*/


/*----------------------------------------*/