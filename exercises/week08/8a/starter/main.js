// Block 8a — async JavaScript.  Run:  node main.js   (or npm start)
import { getUser, getPosts, getUserWithCallback } from "./api.js";

// ── Part 1 — order of execution (callbacks) ───────────────────────────
console.log("A: start");
getUserWithCallback(1, (user) => {
  console.log("C: got user:", user.name);
});
console.log("B: right after calling getUserWithCallback");
// TODO 1: Predict the order of A / B / C *before* you run the code. Write it
//   down. Then run it, and explain in a comment why they print in this order.

// ── Part 2 — promise chain ────────────────────────────────────────────
// TODO 2: Using getUser(1) then getPosts(user), build a .then() CHAIN
//   that logs the posts. Finish with a .catch() that logs any error.

// ── Part 3 — async / await ────────────────────────────────────────────
// TODO 3: Write  async function showPosts()  that awaits getUser(1),
//   then getPosts(user), and logs the posts. Then call it.

// ── Part 4 — handle an error ──────────────────────────────────────────
// TODO 4: getUser(0) REJECTS with "no such user". Call it and handle the
//   error (try/catch in an async function, or .catch()) so the program
//   logs  "failed: no such user"  instead of crashing.
