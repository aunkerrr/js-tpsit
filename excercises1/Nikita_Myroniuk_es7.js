/*----------------------------------------*/

let nomeGrezzo = " luca ROSSI ";
let lower_nome = nomeGrezzo.toLowerCase();
let trim_lower_name = lower_nome.trim();
console.log(trim_lower_name);

/*----------------------------------------*/

let nome = "Luca";
let age = 18;

console.log(`Hi, + ${nome} +  "this year you're: " + ${age} + "but next you'll have: " + ${++age}`);

/*----------------------------------------*/

let data = "Luca,25,Torino";

let splitted_res = data.split(",");
console.log(splitted_res);

/*----------------------------------------*/

let world_phrase = "Il mondo è grande, ma in questo mondo ognuno costruisce il proprio piccolo mondo.";
let world_phrase_verified_replaced = "";

if (world_phrase.includes("mondo")) {
    world_phrase_verified_replaced = world_phrase.replaceAll("mondo", "terra");
}

console.log(world_phrase_verified_replaced);

/*----------------------------------------*/

/*----------------------------------------*/
