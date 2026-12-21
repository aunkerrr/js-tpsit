class Veicolo {
    constructor(marca, modello) {
        this.marca = marca;
        this.modello = modello;
    }

    descrivi() {
        console.log(`<${this.marca}>: (${this.modello})`);
    }
}

let bmw = new Veicolo("Bmw", "M4");
let audi = new Veicolo("Audi", "Rs7");

bmw.descrivi();
audi.descrivi();

class Auto extends Veicolo {
    constructor(marca, modello, numeroPorte) {
        super(marca, modello);
        this.numeroPorte = numeroPorte;
    }

    descrivi() {
        console.log(`<${this.marca}> (${this.modello}) (${this.numeroPorte})`);
    }
}

let renault = new Auto("Renault", "Kangoroo", 5);
let pegeout = new Auto("Pegeout", "3008", 5);

if (renault instanceof Veicolo && renault instanceof Auto) { /* Si verificano entrambi le condizioni 
    perche renault estende il comportamento sia che Veicolo che Auto 
// */
    renault.descrivi();
}

if (pegeout instanceof Veicolo && pegeout instanceof Auto) {
    pegeout.descrivi();
}
