async function wait(ms) {
    if (typeof ms !== "number" || Number.isNaN(ms) || ms < 0) {
        throw new Error("Ms parameter passed is not a number value or lower than zero.");
    }

    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Timer finished.");
        }, ms);
    });
}

wait(1000).then(message => {
    console.log(message);
});

async function run() {
    
}