# Block 7b — Sessions & hardening the guestbook

**Goal:** give the guestbook a **memory** (sessions) and round it out to full **CRUD** (add
delete). At home, you **harden** it — session-cookie flags and a CSRF token.

**Time:** ~45 minutes · **You need:** a browser and a terminal (Node from Block 0)

## Setup

```bash
cd exercises/week07/7b/starter
npm install     # express + ejs + express-session
npm start       # http://localhost:3000
```

Open <http://localhost:3000>. Reload a few times — the **visit counter** already climbs.
That's `req.session` working: the state lives on the server, keyed by your session cookie.
Restarting the server resets everything (in-memory).

---

## Task 1 — Sign in (write to the session)

Let a visitor set their name:

- In `views/index.ejs`, add a small form (when *not* signed in) that POSTs `name` to `/name`.
- In `server.js`, add **`POST /name`**: store `req.body.name` in `req.session.name`, then
  `redirect("/")`.

Reload after signing in — the banner should say *"Signed in as …"* on **every** page load. That
persistence across requests is the whole point of a session.

## Task 2 — Delete (complete the CRUD)

The guestbook can Create and Read. Add **Delete**:

- In the template, give each message a small form that POSTs to
  `/messages/<%= msg.id %>/delete`.
- In `server.js`, add **`POST /messages/:id/delete`**: read `Number(req.params.id)`, remove
  that message from `messages`, `redirect("/")`.

Now you have C-R-(U)-D. *(Update is a stretch goal.)*

---

## Requirements checklist

- [ ] Signing in persists across reloads (`req.session.name`)
- [ ] The visit counter proves server-side state (given — understand *why* it works)
- [ ] Messages can be **deleted** (CRUD complete)

## At home

Do these tasks after class. They continue the numbering, so you can ask about them by
number.

### Task 3 — Harden the session cookie

In the `session({ … })` config, add a `cookie` object with **`httpOnly: true`** and
**`sameSite: "lax"`**.

- In dev tools → **Application → Cookies**, confirm the session cookie now shows **HttpOnly ✓**.
- `httpOnly` means a stolen-via-XSS script *can't read* the cookie; `sameSite` means the browser
  won't send it on cross-site requests (CSRF defence). *(`secure: true` needs HTTPS — skip it
  on localhost.)*

### Task 4 — Add a CSRF token

Your POST routes currently accept **any** request that carries the session cookie — that's the
CSRF hole. Fix it with a token only your own pages know:

- The server already builds a per-session token (`csrfToken`). Add a hidden field to **each**
  form: `<input type="hidden" name="_csrf" value="<%= csrfToken %>" />`
- In **every** POST route (`/name`, `/messages` and `/messages/:id/delete`), **reject** the
  request unless the session has a token **and** the form sent the same one
  (`res.status(403).send("Bad CSRF token")`):

  ```js
  if (!req.session.csrf || req.body._csrf !== req.session.csrf) { … }
  ```

  Tip: put the check in a small function, for example `hasValidCsrf(req)`, and call it in
  each route.

> Why the first check? A request **without** a session cookie gets a new, empty session. Then
> `req.session.csrf` is `undefined`. If the request also sends no token, the second check
> compares `undefined !== undefined`. That is `false`, so the request would pass.

Test it: your forms still work; but a POST **without** the token (try
`curl -X POST http://localhost:3000/messages -d "message=hi"`) is now rejected with `403`.

## Stretch goals (optional)

- **See CSRF for real:** make a second tiny HTML file elsewhere with a `<form action=
  "http://localhost:3000/messages" method="post">` and a submit — before Task 4 it posts to your
  guestbook; after Task 4 it's blocked with `403`. (`sameSite` alone does not block it here:
  the browser leaves out the cookie, but posting a message needs no session.)
- Add **Update**: an edit form per message (`POST /messages/:id/edit`).
- Add **logout**: `req.session.destroy(...)`.
