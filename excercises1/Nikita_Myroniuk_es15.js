let fs = require("node:fs");

let content = "some content";

console.log("=== SYNC ===");

try {
    fs.writeFileSync("saluto.txt", content);
    console.log("[SYNC] Scrittura completata su saluto.txt:", content);
} catch (error) {
    throw new Error("[SYNC] Text writing error: " + error.message);
}

let read_content;

try {
    read_content = fs.readFileSync("saluto.txt", "UTF-8");
    console.log("[SYNC] Contenuto letto da saluto.txt:", read_content);
} catch (error) {
    throw new Error("[SYNC] Text reading error: " + error.message);
}

fs = require("node:fs").promises;

async function main() {
    let var_write = "to write";
    let readed_var;

    console.log("\n=== ASYNC ===");

    try {
        await fs.writeFile("saluto.txt", var_write);
        console.log("[ASYNC] Scrittura completata su saluto.txt:", var_write);
    } catch (error) {
        throw new Error("[ASYNC] File writing error occurred: " + error.message);
    } finally {
        console.log("[ASYNC] Blocco scrittura concluso.");
    }

    try {
        readed_var = await fs.readFile("saluto.txt", "UTF-8");
        console.log("[ASYNC] Lettura completata da saluto.txt.");
    } catch (error) {
        throw new Error("[ASYNC] File reading error occurred: " + error.message);
    } finally {
        console.log("[ASYNC] Blocco lettura concluso.");
    }

    console.log("[ASYNC] Contenuto letto da saluto.txt:", readed_var);
}

main();
