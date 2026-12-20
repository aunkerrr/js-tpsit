const jsonNonValido = "{ campo: senza virgolette }";

try {
    const data = JSON.parse(jsonNonValido);
    console.log("Json parsed successfully:", data);
} catch (errore) {
    console.error("Errore durante il parsing del JSON:", errore.message);
}

function dividi(a, b) {
    if (b === 0) {
        throw new Error("Second passed number is zero. Cannot divide per 0.");
    }
    return a / b;
}

try {
    const risultato = dividi(10, 2);
    console.log("Risultato:", risultato);
} catch (errore) {
    console.error("Errore:", errore.message);
}

try {
    const risultato = dividi(10, 0);
    console.log("Risultato:", risultato);
} catch (errore) {
    console.error("Errore:", errore.message);
}

try {
    const risultato = dividi(10, 0);
    console.log("Risultato:", risultato);
} catch (errore) {
    console.error("Errore:", errore.message); // Errore: Impossibile dividere per zero
} finally {
    console.log("Operazione terminata.");
}

class EtaValidator extends Error {
    constructor(message) {
        super(message);
        this.name = "EtaNonValidaError";
    }
}
