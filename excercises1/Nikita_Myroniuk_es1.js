/*----------------------------------------*/

const nome = "Mario";
let eta = 17;
let isMaggiorenne = false;

console.log(nome);
console.log(eta);
console.log(isMaggiorenne);

nome = "Luigi";

/*----------------------------------------*/

function testScope() {
    if (true) {
        let a = "let variable";
        var b = "var variable";
    }

    console.log(b);
    console.log(a);
}

testScope();
console.log(b);

/*----------------------------------------*/

console.log(x);
var x = 10;

console.log(y);
let y = 20;

/*----------------------------------------*/

var prima = "test1";
var prima = "test2";
console.log(prima);

let seconda = "test1";
let seconda = "test2";
console.log(seconda);

/*----------------------------------------*/
