/*----------------------------------------*/

let persona = {
    name: "Luca",
    surname: "Cava",
    address: {
        City: "Genova",
        Via: "Ceccardi",
    },
    presentati() {
        console.log(`Sono ${this.name} ${this.surname}, abito a ${this.address.Via} a ${this.address.City}`);
    },
};

persona.presentati();

/*----------------------------------------*/

for (const key in persona) {
    console.log(`${key} ${persona[key]}`);
}

const keys = Object.keys(persona);
console.log("Keys with Object.keys():", keys);

/*----------------------------------------*/

let jsonPersona = JSON.stringify(persona);

console.log(jsonPersona);

let personaa = JSON.parse(jsonPersona);

if (JSON.stringify(persona) === JSON.stringify(personaa)) {
    console.log("Data remains unchanged");
}

/* Data unchanged but functions not supported so they're going to be deleted during the convertation */
/*----------------------------------------*/

delete persona.address;
console.log(persona);

persona.surname = "Cavava";
console.log(persona);

persona.email = "lucavava@gmail.com";
console.log(persona);

/*----------------------------------------*/

/*----------------------------------------*/
