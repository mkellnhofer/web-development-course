# Block 7a — Guestbook: build it, attack it, defend it

**Goal:** write your first real server route (an Express `POST` handler + EJS), validate the
input on the server. At home, you trigger a cross-site scripting (**XSS**) hole and fix it.

**Time:** ~45 minutes · **You need:** a browser and a terminal (Node from Block 0)

## Setup

```bash
cd exercises/week07/7a/starter
npm install     # pulls express + ejs (declared in package.json)
npm start       # http://localhost:3000
```

Open <http://localhost:3000> — you'll see the guestbook with one welcome message. The form
is wired to `POST /messages`, but that route doesn't exist yet: that's Task 2.

> The server holds messages **in memory**, so restarting `npm start` clears them. That's fine
> for this exercise (a real database comes later).

---

## Task 1 — Read the app

In `server.js`, find the `GET /` route and see how `res.render("index", { messages })` passes
the array to `views/index.ejs`. In the template, find the `<% for %>` loop that prints each
message. This is **data → HTML on the server**.

## Task 2 — Handle the POST

Add a **`POST /messages`** route (the form already targets it). In the handler:

- read `req.body.message`
- push it onto `messages`
- `res.redirect("/")`

Submit a message — it should appear in the list. (If you get *"Cannot POST /messages"*, your
route is missing or misspelled.)

## Task 3 — Validate on the server

Harden the handler — **never trust the client**:

- `.trim()` the message
- if it's **empty**, don't store it (redirect back, or send `400`)
- if it's **longer than 200 characters**, reject it

Try submitting an empty message and a very long one to confirm they're refused.

---

## Requirements checklist

- [ ] `POST /messages` stores a message and redirects; it shows up in the list
- [ ] Empty and over-long messages are rejected on the **server**

## At home

Do these tasks after class. They continue the numbering, so you can ask about them by
number.

### Task 4 — Attack your own app 😈

The template currently prints messages with `<%- %>` (**raw HTML**). Submit this as a message:

```html
<script>alert("xss")</script>
```

Reload. The alert fires — **your input became running code**. That's XSS: every visitor would
run whatever an attacker types. (Try `<img src=x onerror="alert(1)">` too.)

Your validation from Task 3 let this message through. Why? `______`

### Task 5 — Defend it

In `views/index.ejs`, change the message line from `<%- msg %>` to **`<%= msg %>`**. Reload.

- The `<script>` message now shows as **plain text** — escaped, inert.
- View source: the `<` became `&lt;`. **Escaping on output** is the fix.

Server-side validation and output escaping do different jobs. Why do you need both?
`______`

## Stretch goals (optional)

- Store `{ name, text }` per entry (two form fields) and render both — **escaping each**.
- Add a timestamp with `<time>`; show newest first.
- Add a catch-all `404` route at the bottom (`app.use((req, res) => res.status(404)…)`).
- Move `messages` and its helpers into a separate `store.js` module and `import` it (Block 5b).
