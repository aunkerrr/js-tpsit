async function wait(ms) {
    return new Promise((resolve, reject) => {
        if (typeof ms !== "number" || Number.isNaN(ms) || ms < 0) {
            reject(new Error("Ms parameter passed is not a number value or lower than zero."));
            return;
        }
        setTimeout(() => {
            resolve("Timer finished.");
        }, ms);
    });
}

wait(1000)
    .then(message => {
        console.log(message);
    })
    .catch(error => {
        console.error(error);
    });

wait(-1)
    .then(message => {
        console.log(message);
    })
    .catch(error => {
        console.error(error);
    });

async function run() {
    try {
        console.log(await wait(1000));
    } catch (error) {
        console.error("There is an error occured during run function" + error.message);
    } finally {
        console.log("Operaion is finished.");
    }
}

run();

let list_promises = [];

list_promises.push(
    wait(1000)
        .then(message => {
            console.log(message);
        })
        .catch(error => {
            console.error(error);
        }),
);

list_promises.push(
    wait(500)
        .then(message => {
            console.log(message);
        })
        .catch(error => {
            console.error(error);
        }),
);

async function runPromises(list_promises) {
    if (list_promises.length < 1) {
        throw new Error("List of promieses must be greater than zero");
    }

    const dateStart = Date.now();
    await Promise.all(list_promises);
    console.log("Time for operation to finish requiered:" + (Date.now() - dateStart));
}

runPromises(list_promises);
