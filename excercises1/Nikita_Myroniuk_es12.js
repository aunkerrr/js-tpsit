let base = { id: 1, nome: "Luca", ruolo: "User" };
let aggiornamento = { ruolo: "Admin", attivo: true, nome: "Marco" };

let unito = { ...base, ...aggiornamento };

console.log(unito); /* l'ogetto a destra sempre vince */

let blackNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
let whiteNums = [...blackNums];
whiteNums.push(99);

console.log(whiteNums);
console.log(blackNums);

function media(...numeri) {
    if (numeri.length === 0) {
        return 0;
    }

    let somma = 0;
    for (let num of numeri) {
        somma += num;
    }

    return somma / numeri.length;
}

console.log(media(...blackNums));
console.log(media(...whiteNums));

function media(...numeri) {
    if (numeri.length === 0) {
        return "Error. no args passed";
    }

    let result = numeri.reduce((tot, n) => tot + n, 0);
    return result / numeri.length;
}

console.log(media(3, 4));
console.log(media(10, 10, 12));
console.log(media(99, 99, 99, 5, 6));

let arr = [99, 99, 99, 5, 6];
let [primo, secondo, ...resto] = arr;

console.log(primo, secondo, resto);

let utente = { id: 10, nome: "Sara", email: "sara@example.com", ruolo: "Editor" };

let { id, ...leftover } = utente;
console.log(utente);
utente = { ...leftover, attivo: true };

console.log(id);
console.log(utente);
