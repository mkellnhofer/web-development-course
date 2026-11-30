# Block 8b — Fetch & render

**Goal:** `fetch` JSON over HTTP, parse it, and render it into the page — then handle the
failure case properly.

**Time:** ~45 minutes · **You need:** a browser and a terminal (Node from Block 0)

## Setup

```bash
cd exercises/week08/8b/starter
npm install
npm start       # http://localhost:3000
```

Open <http://localhost:3000> **and** the dev-tools Console. The page says *"Loading…"* and is
empty — you'll make it fetch `data/posts.json` and render the posts.

> `fetch("data/posts.json")` is a **same-origin** request to your own static server — a real
> HTTP GET, no internet or CORS needed. Watch it appear in the **Network** tab.

---

## Task 1 — Fetch and render

In `app.js`, write an `async function loadPosts()` and call it. Inside it:

1. Fetch `data/posts.json`.
2. Check that the response is OK. If it is not, throw an `Error` with the HTTP status in its
   message.
3. Parse the body as JSON and `console.log` the result. Check in the Console that you get an
   array of four posts.
4. Clear the "Loading…" text in `#status`.
5. For each post, create a `<div class="post">` with an `<h2>` (the `title`) and a `<p>`
   (the `body`), and append it to `#posts`.

Wrap it all in `try / catch`. In the `catch`, write `"Could not load posts: "` plus the error
message into `#status`, and add the class `error` to it (the CSS makes it red).

> Both `fetch` and `res.json()` return promises (Block 8a). The slide *Two kinds of failure*
> shows the whole pattern.

Reload — four post cards should appear and "Loading…" should vanish.

## Task 2 — Make it fail (on purpose)

### a) A missing file

Change the URL to `"data/missing.json"` and reload.

- `fetch` still **resolves** (a response came back) — but with a `404`, so `res.ok` is `false`
- your `throw` + `catch` should show a red message: `Could not load posts: HTTP 404`

This is the `fetch` gotcha: **a 404 is not a rejected promise.**

### b) The same, without the check

Comment out your `res.ok` check and reload. You still get a red message, but a different one.
Compare the two:

- With the check: `HTTP 404`. Clear.
- Without it: the server sent an **HTML** error page, and `res.json()` fails to parse it as
  JSON. You get a confusing `SyntaxError`.

Here you were lucky: the error page is HTML, so parsing fails. Many APIs send their errors as
JSON, for example `{ "error": "not found" }`. Then `res.json()` works, and your code goes on
with the wrong data — no error at all. Only the `res.ok` check stops that.

Put the check back in.

### c) No response at all

Change the URL to `"http://no-such-host.invalid/posts.json"` and reload. This host does not
exist, so no response comes back, and the `fetch` promise **rejects**. Your `catch` shows the
message: `Failed to fetch` in Chrome, `NetworkError…` in Firefox.

Change the URL back when you're done.

---

## Requirements checklist

- [ ] The four posts render as cards (title + body), "Loading…" disappears
- [ ] Everything is inside an `async` function with `await`
- [ ] You check `res.ok` and `throw` on a bad status
- [ ] A missing file shows `HTTP 404` in your error message (no crash)
- [ ] A host that does not exist shows your error message too (no crash)
- [ ] You can explain why a 404 doesn't reject the `fetch` promise, and why the `res.ok` check
      still matters when the error page is not JSON

## Stretch goals (optional)

- Call a **real public API** instead: `fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")`
  and render those. (Now it's a *cross-origin* request — it works because that server sends CORS
  headers.)
- Add a "Reload" button that re-fetches. Before each fetch, clear `#posts`, set the status
  back to "Loading…", and remove the `error` class.
- Show a spinner/skeleton while awaiting, then swap in the results.
