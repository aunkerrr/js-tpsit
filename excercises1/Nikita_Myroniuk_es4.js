/*----------------------------------------*/

let age_adult = 20;
let age_child = 14;
let hapatente = true;
let haslicence = false;

function can_drive(eta, hapatente) {
    if (eta > 18 && hapatente) {
        console.log("Can drive.");
    } else {
        console.log("Can't drive.");
    }
}

can_drive(age_adult, hapatente);
can_drive(age_child, hapatente);
can_drive(age_adult, haslicence);
can_drive(age_child, haslicence);

/*----------------------------------------*/

let contatore = 100;
console.log((contatore += 10));
console.log((contatore -= 25));
console.log((contatore *= 2));
console.log((contatore /= 3));
console.log("Final result: " + contatore);

/*----------------------------------------*/

let quantita = 0;

function falsy_check(value) {
    /* || confronta tutti valori falsy (0, false, null, ecc)*/
    let notNull = value || 10;
    console.log(notNull);
}

falsy_check(quantita);
quantita = 0;
let valueee;

function not_assigned(value) {
    /* ?? confronta solo null e undefined*/
    let notNull = value ?? 10;
    console.log(notNull);
}

not_assigned(quantita);
not_assigned(valueee);

/*----------------------------------------*/

let user1 = {
    nome: "Mario", 
    address: {
        city: "Genova",
        street: "Via Cesarea"
    }
};

let user2 = {nome: "Luigi"};

console.log(user1?.nome + " " + user1?.address?.street);
console.log(user2?.nome + " " + (user2?.address?.street ?? "Via Ceccardi"));
