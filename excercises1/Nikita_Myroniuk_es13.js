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
    console.error("Errore:", errore.message);
} finally {
    console.log("Operazione terminata.");
}

class EtaValidatorException extends Error {
    constructor(message) {
        super(message);
        this.name = "EtaNonValidaError";
    }
}

function registraUtente(eta) {
    if (typeof eta !== "number" || Number.isNaN(eta)) {
        throw new EtaValidatorException("L'eta deve essere un numero");
    }

    if (eta < 0 || eta > 150) {
        throw new EtaValidatorException("L'eta deve essere tra 0 e 120");
    }

    console.log("Utente registrato con successo.");
}

const testValues = [-25, 0 , 150, 153, 23, 18];

for (const number of testValues) {
    try {
        registraUtente(number);
    } catch (error) {
        if (error instanceof EtaValidatorException) {
            console.log(`[Errore di validazione]: ${error.message}`);
        }
    } finally {
        console.log(`[Errore generico]: ${error.message}`);
        console.log("Operazione efettuata");
    }
}