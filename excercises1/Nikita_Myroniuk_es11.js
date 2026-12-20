let punto = [10, 20, 30];

let [x, y, z] = punto;
console.log(x, y, z);

let coppia = [5, 8];

let [a, b, c = 0] = coppia;
console.log(a, b, c);

let utente = { id: 1, nome: "Luca", email: "luca@example.com", ruolo: "admin" };

let { nome, ruolo: tipoUtente } = utente;
console.log(nome, tipoUtente);

function stampaProdotto({ nome, prezzo }) {
    console.log(`${nome}: € ${prezzo}`);
}

let product = {
    nome: "banana",
    quantity: 3,
    prezzo: 1.8,
};

stampaProdotto(product);

let studente = { name: "Anna", indirizzo: { citta: "Milano", cap: "20100" } };

let {
    nome: nomeStudente,
    indirizzo: { citta },
} = studente;

console.log(studente);
