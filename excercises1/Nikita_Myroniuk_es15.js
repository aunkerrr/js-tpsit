let fs = require("node:fs");

let content = "some content";

try {
    fs.writeFileSync("saluto.txt", content);
} catch (error) {
    throw new Error("Text writing error" + error.message);
}

let read_content;

try {
    read_content = fs.readFileSync("saluto.txt", "UTF-8");
    console.log(read_content);
} catch (error) {
    throw new Error("Text reading error" + error.message);
}

fs = require("node:fs").promises;

async function main() {
    let var_write = "to write";
    let readed_var;

    try {
        await fs.writeFile("saluto.txt", var_write);
        console.log("Operazione di scrittura effetuata.");
    } catch (error) {
        throw new Error("File reading or writing error occured" + error);
    } finally {
        console.log("Operazione effetuata.");
    }

    try {
        readed_var = await fs.readFile("saluto.txt", "UTF-8");
        console.log("Operazione di lettura effetuata.");
    } catch (error) {
        throw new Error("File reading or writing error occured" + error);
    } finally {
        console.log("Operazione effetuata.");
    }

    console.log(readed_var);
}

main();
