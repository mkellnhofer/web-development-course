// A fake async "API" — it simulates network delay with setTimeout.
// (Real network calls arrive in Block 8b, with fetch.) You don't edit this file.

function delay(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

// Promise-style — each returns a promise that resolves after ~300 ms.
export function getUser(id) {
  return delay(300, null).then(() => {
    if (id === 0) throw new Error("no such user"); // getUser(0) REJECTS
    return { id, name: "Ada" };
  });
}

export function getPosts(user) {
  return delay(300, [`${user.name}'s first post`, `${user.name}'s second post`]);
}

// Callback-style — the "old way" (used in Part 1).
export function getUserWithCallback(id, callback) {
  setTimeout(() => callback({ id, name: "Ada" }), 300);
}
