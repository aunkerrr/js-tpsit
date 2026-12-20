const fs = require("node:fs");

const content = "some content";

try {
    fs.writeFileSync(content);
} catch (error) {
    throw new error("Text writing error" + error.message);
}

let read_content;

try {
    fs.readFileSync(read_content, "UTF-8");
    console.log(read_content);
} catch(error) {
    throw new error("Text reading error" + error.message);

}