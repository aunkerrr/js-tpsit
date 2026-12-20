# Promises, Async/Await & Concurrency — Study Notes

Quick reference for TPSIT *interrogazione* (JavaScript & Node.js).

---

## 1. Sync vs Async

- **Synchronous (`Sync`)**: code runs strictly line by line. Each operation **blocks** execution until it finishes.
  ```js
  const text = fs.readFileSync("saluto.txt", "utf8"); // waits here
  console.log(text); // runs only after reading finishes
  ```
- **Asynchronous (`Async`)**: Node.js starts a slow task (disk, network, timer) in the background and **does not block** the rest of the program.
  ```js
  const data = fs.promises.readFile("saluto.txt", "utf8");
  console.log(data); // Promise { <pending> } — NOT the file text!
  ```

---

## 2. What is a `Promise`?

A **Promise** is an object representing the eventual result (or failure) of an asynchronous operation — like a receipt or a closed box that will be filled later.

### Three states of a Promise
| State | Meaning |
|---|---|
| `pending` | Still running (not finished yet) |
| `fulfilled` | Completed successfully (`resolve(value)`) |
| `rejected` | Failed with an error (`reject(error)`) |

Once a Promise is `fulfilled` or `rejected`, it is **settled** and cannot change state again.

### Creating a Promise
```js
function wait(ms) {
    return new Promise((resolve, reject) => {
        if (ms < 0) {
            reject(new Error("Time cannot be negative"));
            return;
        }
        setTimeout(() => resolve("Done!"), ms);
    });
}
```

---

## 3. Consuming Promises: `.then()` vs `async / await`

### Option A — `.then() / .catch() / .finally()`
```js
wait(1000)
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.error("Error:", error.message);
    })
    .finally(() => {
        console.log("Finished (success or error).");
    });
```

### Option B — `async / await` + `try / catch / finally`
- **`async`** goes before a function:
  1. Allows using `await` inside it.
  2. Makes the function **always return a Promise**.
- **`await`** pauses execution inside that `async` function until the Promise settles, then unwraps its value (or throws if it rejects).

```js
async function main() {
    try {
        const result = await wait(1000);
        console.log(result);
    } catch (error) {
        console.error("Error:", error.message);
    } finally {
        console.log("Finished (success or error).");
    }
}

main();
```

### Side-by-side comparison
| `async / await` | Promise methods |
|---|---|
| code after `await` | `.then(value => ...)` |
| `catch (error) { ... }` | `.catch(error => ...)` |
| `finally { ... }` | `.finally(() => ...)` |

---

## 4. Classic Mistake: `try / catch` Outside an `async` Function

```js
// WRONG — does NOT wait and does NOT catch async errors!
try {
    main(); // returns a Promise immediately
} catch (error) {
    console.error(error); // never catches rejections inside main()
} finally {
    console.log("Done"); // prints BEFORE main() actually finishes!
}
```

**Rule of thumb:**
- Put `try / catch / finally` **inside** the `async` function around `await`.
- Or attach `.catch()` / `.finally()` to the returned Promise outside:
  ```js
  main().catch((err) => console.error(err.message));
  ```

---

## 5. Sequential vs Parallel (`Promise.all`)

- **Sequential** (one after another — total time ≈ sum):
  ```js
  await wait(1000);
  await wait(500);
  // ~1500ms total
  ```
- **Parallel** (at the same time — total time ≈ max):
  ```js
  const [a, b] = await Promise.all([wait(1000), wait(500)]);
  // ~1000ms total
  ```
  Note: if **any** Promise in `Promise.all` rejects, the whole `Promise.all` rejects immediately.

---

## 6. Preventing Conflicts (Race Conditions)

When two independent parts of code try to write to the **same** file at the same time, they can overwrite or corrupt each other.

Solutions:
1. **Queue of Promises (simple mutex)** — each new write waits for the previous one:
   ```js
   let queue = Promise.resolve();

   function safeWrite(text) {
       queue = queue.then(() => fs.promises.writeFile("saluto.txt", text));
       return queue;
   }
   ```
2. **Atomic writes** — write to a temporary file, then `fs.rename`.
3. **Databases** — built-in transactions and locks (used in real production apps).

---

## 7. Extra Terms You May Be Asked

- **Callback (older async style)**: passing a function to be called when work finishes:
  ```js
  fs.readFile("saluto.txt", "utf8", (err, data) => {
      if (err) return console.error(err);
      console.log(data);
  });
  ```
  Nesting many callbacks creates **Callback Hell** — which is why Promises and `async/await` were introduced.
- **Event Loop**: the mechanism in Node.js that lets one JavaScript thread handle many slow I/O operations without blocking. When an async task finishes, its callback / Promise continuation is scheduled back to run.
