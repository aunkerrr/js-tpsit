/*----------------------------------------*/

let age = 16;

function age_definition(age) {
    if (age <= 0) {
        console.log("Age must be > 0");
        return;
    }

    if (age < 13) {
        console.log("Bambino");
    } else if (age <= 17) {
        console.log("Adolescente");
    } else if (age <= 64) {
        console.log("Adulto");
    } else {
        console.log("Anziano");
    }
}

age_definition(age);

/*----------------------------------------*/

let matematica = 20;
let fisica = 15;
let informatica = 19;

function has_passed(a, b, c) {
    let vote = a + b + c;

    return vote >= 60 ? console.log("Has passed") : console.log("Remains once again");
}

has_passed(matematica, fisica, informatica);

/*----------------------------------------*/

let number1 = 10;
let number2 = 20;
let number3 = 15;
let number4 = 40;
let number5 = 21;
let number6 = 9;

function in_ten_twenty(a) {
    if (a >= 10 && a <= 20) {
        console.log("Success");
    } else {
        console.log("Fail");
    }
}

in_ten_twenty(number1);
in_ten_twenty(number2);
in_ten_twenty(number3);
in_ten_twenty(number4);
in_ten_twenty(number5);
in_ten_twenty(number6);

/*----------------------------------------*/

let age_ternary = 16;

function age_define(age) {
    return (age =
        age <= 0
            ? "Age must be > 0"
            : age < 13
              ? "Bambino"
              : age <= 17
                ? "Adolescente"
                : age <= 64
                  ? "Adulto"
                  : "Anziano");
}

age_define(age);
/* La versione con if / else if / else è molto più leggibile rispetto al ternario annidato. */

/*----------------------------------------*/
