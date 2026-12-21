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
        
    }
}