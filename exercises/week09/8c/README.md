# Block 8c — Guestbook as a single-page app

**Goal:** the same guestbook as Block 7 — but now the server exposes a **JSON API** and the
**browser** renders the messages and adds new ones **without ever reloading**. At home, you
make the client handle failed requests.

**Time:** ~45 minutes · **You need:** a browser and a terminal (Node from Block 0)

## Setup

```bash
cd exercises/week09/8c/starter
npm install     # express
npm start       # http://localhost:3000
```

The server already serves the shell (`public/index.html`) and a working
**`GET /api/messages`** endpoint. Try it directly: <http://localhost:3000/api/messages> —
that's raw **JSON**, not HTML. The page itself is empty until you write `render()`.

> Note: the server uses **`express.json()`** (not `urlencoded`) — the client sends **JSON**,
> not a form body.

---

## Task 1 — Render from the API (client)

In `public/app.js`, write an `async function render()` that:

1. fetches `/api/messages` and parses the JSON body
2. clears the list, so old messages don't show twice
3. for each message, creates an `<li>` with the message's `text` and appends it to the list

Call `render()` at the bottom of the file. Reload — the welcome message should appear,
**rendered by your JavaScript**, not the server.

## Task 2 — Add the POST endpoint (server)

In `server.js`, add **`POST /api/messages`**:

- read `req.body.text` and trim it
- validate: it must not be empty, and at most 200 characters long — else answer with status
  `400` and the JSON `{ "error": "invalid" }`
- add `{ id: nextId++, text }` to `messages`, and answer with status `201` and the new message
  as JSON

Restart the server (`Ctrl + C`, then `npm start`). Then test the endpoint from the browser:
open the dev-tools **Console** on your page and paste this POST request:

```js
await fetch("/api/messages", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ text: "hi from the console" }),
});
```

The Console shows a `Response` with `status: 201`. (`status: 404` means the server does not
know the route yet — did you restart it?) In the **Network** tab, click the request
to see the new message that your server sent back. Reload the page — "hi from the console" is
there (your `render()` fetched it).

> In a bash terminal (macOS, Linux, or Git Bash on Windows) you can also test with curl:
> `curl -X POST http://localhost:3000/api/messages -H "Content-Type: application/json" -d '{"text":"hi from curl"}'`.
> This does not work in PowerShell, which handles the quotes differently.

## Task 3 — Submit without reloading (client)

Handle the form's `submit` event:

- stop the normal form submit with `preventDefault()` (Block 6b), so the page does **not**
  reload (contrast Block 7a's redirect!)
- read and trim the input; ignore an empty message
- POST it as JSON — the same `fetch` call as your Console test in Task 2
- clear the input, then call `render()` again

Type a message and submit — it appears **instantly**, the page never flashes. That's the SPA
feel.

---

## Requirements checklist

- [ ] `render()` fetches `/api/messages` and draws the list (client-side)
- [ ] `POST /api/messages` validates and returns the new message as JSON (`201`, or `400` when
      invalid)
- [ ] Submitting posts via `fetch` and re-renders — **no page reload**
- [ ] Empty input is ignored; the input clears after adding

## Compare with Block 7a

Both servers use port 3000, so they cannot run at the same time. Stop this server with
`Ctrl + C`, start your **Block 7a** guestbook, and submit a message there. Then compare:

- **Block 7a (SSR):** the whole page reloads (a new request/response) on every message
- **Block 8c (CSR):** only the list updates; the page stays put

Same guestbook, two architectures. We weigh them up properly in **Block 10**.

## At home

Do this task after class. It continues the numbering, so you can ask about it by number.

### Task 4 — Handle failed requests (client)

Block 8b showed that `fetch` does **not** reject on a `404` or `400`. Your client has to check
`res.ok` itself, in both places:

- **In `render()`:** check `res.ok` and throw an `Error` if it is `false`. Wrap the body of
  `render()` in `try / catch`. In the `catch`, write `"Could not load messages: "` plus the
  error message into `#status`, and add the class `error` to it.
- **In the submit handler:** check `res.ok` after the POST, the same way. In the `catch`, show
  `"Could not save your message: "` plus the error message. **Keep the text in the input** —
  clear it only after a successful save, so the user does not lose what they typed.
- When `render()` succeeds, clear `#status`, so an old error goes away.

Test all three cases:

1. **The server rejects the message.** The input has `maxlength="200"`, so you cannot type
   more than 200 characters. That is only a hint for the user. The server check is the real
   one, because anyone can send a request without your page. To get past the hint, run this in
   the Console, then click **Sign**:

   ```js
   document.querySelector("#input").value = "x".repeat(201);
   ```

   → `Could not save your message: HTTP 400`, and the text is still in the input.
2. **The server is down.** Stop the server with `Ctrl + C` and submit a message.
   → `Could not save your message: Failed to fetch`, and the text is still there. Start the
   server again.
3. **The GET fails.** Change the URL in `render()` to `"/api/missing"` and reload.
   → `Could not load messages: HTTP 404`. Change it back.

## Stretch goals (optional)

- Add **`DELETE /api/messages/:id`** + a delete button per item that `fetch`es it, then
  re-renders.
- Show a message count above the list.
- Disable the button and show "Saving…" while the POST is in flight.
- Send `{ "text": 5 }` from the Console. Your server answers `500` with an HTML error page,
  because a number has no `.trim()`. Make it answer `400` instead: check
  `typeof req.body.text === "string"` first.
