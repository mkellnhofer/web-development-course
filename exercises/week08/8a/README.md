# Block 8a — Async: callbacks → promises → async/await

**Goal:** take the same little task (load a user, then their posts) through all three async
styles, and handle an error along the way.

**Time:** ~45 minutes · **You need:** a terminal with Node (from Block 0)

## Setup

No install needed — plain Node.

```bash
cd exercises/week08/8a/starter
node main.js        # or: npm start
```

`api.js` is a **fake API** that simulates network delay with `setTimeout` — it gives you
promise-style functions (`getUser`, `getPosts`) and one callback-style one
(`getUserWithCallback`). You only edit `main.js`.

> Async output does **not** follow the order of the code. Each line prints when its wait is
> over, so logs from later parts can appear before earlier ones. That's expected.

---

## Part 1 — Order of execution

`main.js` already logs three lines: `A`, `B` and `C`.

- **Predict** the order they print in, *before* you run the code. Write it down.
- Run it as-is and compare.
- Answer in a comment: **why do they print in this order?**

## Part 2 — Promise chain

Using `getUser(1)` and `getPosts(user)`, build a `.then()` **chain** that logs the posts:

```js
getUser(1)
  .then((user) => getPosts(user))   // return a promise → the next .then waits
  .then((posts) => console.log("chain:", posts))
  .catch((err) => console.log("failed:", err.message));
```

Notice there's **no nesting** — one flat chain, one `.catch`.

`(user) => getPosts(user)` has no braces, so it **returns** the promise from `getPosts`. The
next `.then` waits for that promise. With braces, you must write `return` yourself:

```js
.then((user) => { getPosts(user); })        // wrong: returns nothing, next step gets undefined
.then((user) => { return getPosts(user); }) // right
```

## Part 3 — async / await

Write the **same** flow again, this time with `async`/`await`:

- Write a function `async function showPosts()`.
- Inside it, `await` the user, then `await` their posts.
- Log the posts with the label `await:`. Then call `showPosts()`.

Expected output line:

```text
await: [ "Ada's first post", "Ada's second post" ]
```

Same result as Part 2, but the code reads top to bottom like synchronous code.

## Part 4 — Handle an error

`getUser(0)` **rejects** with `"no such user"`. Call it and handle the rejection so the program
logs `failed: no such user` instead of crashing — either:

- `.catch((err) => …)` on the promise, **or**
- `try { await getUser(0) } catch (err) { … }` inside an async function.

Then look at the full output. **Why does `failed: …` print before `chain: …`**, even though
Part 4 comes last in the code?

---

## Requirements checklist

- [ ] You can explain the order of `A`, `B` and `C` (Part 1)
- [ ] The promise **chain** logs the posts, flat, with one `.catch` (Part 2)
- [ ] The **async/await** version logs the same posts (Part 3)
- [ ] `getUser(0)`'s rejection is caught and logged, no crash (Part 4)
- [ ] You can explain why `failed` prints before `chain` (Part 4)

## Stretch goals (optional)

- Load posts for **two** users. First sequentially (`await` one, then the other), then in
  **parallel** with `await Promise.all([...])` — notice the parallel version is ~twice as fast.
- Add a `finally(() => console.log("done"))` to the chain — when does it run?
- Wrap `getUser` so a rejection returns a default user instead of throwing.
