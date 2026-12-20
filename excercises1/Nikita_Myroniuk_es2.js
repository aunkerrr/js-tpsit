/*----------------------------------------*/

const numeri = [1, 2, 3, 4, 5, 6];
numeri.push(7);

console.log(numeri);
const numeri = [0, 9, 8, 7, 6, 5];

/*----------------------------------------*/

const db = { utenti: [0, 1, 2, 3, 4, 5] };

db.utenti[3] = 99;
db.utenti.push(6, 7);

console.log(db);

// Userei "let" invece di "const" solo se dovessi riassegnare l'intera variabile
// (es. sovrascrivendola con users = users.filter(...) o svuotandola con users = []).

/*----------------------------------------*/
