# Block 10 — SSR vs CSR: measure and judge

**Goal:** no new code. Put the two guestbooks *you built* side by side, **measure** how they
behave, and reason about the trade-offs — so the choice becomes yours to make, with evidence.

**Time:** ~45 minutes · **You need:** a browser (dev tools) and your Block 7 & Block 8/9 apps

## Setup

You'll compare:

- **SSR** — your **Block 7a** guestbook (`exercises/week07/7a/`)
- **CSR / SPA** — your **Block 8c** (or **Block 9** Vue) guestbook (`exercises/week09/8c/` or `week10/9/`)

Both listen on port 3000, so either run them **one at a time**, or start the second on another
port:

```bash
# terminal 1 — SSR
cd exercises/week07/7a/starter && npm install && npm start      # :3000

# terminal 2 — CSR (different port)
cd exercises/week09/8c/starter && npm install && PORT=3001 npm start
```

In **Windows PowerShell**, join the commands with `;`, and set the port with `$env:PORT`:

```powershell
# terminal 1 — SSR
cd exercises/week07/7a/starter; npm install; npm start          # :3000

# terminal 2 — CSR (different port)
cd exercises/week09/8c/starter; npm install; $env:PORT=3001; npm start
```

Open each with the **Network** tab recording.

---

## Task 1 — First load

Hard-reload each app (empty cache) with the Network tab open. For **both**, note:

| | SSR (Block 7a) | CSR (Block 8c/9) |
|---|---|---|
| When do the messages become **visible**? | after the ______ response | after ______ |
| How many requests before you see content? | ______ | ______ |
| Is the message list in the **first document** response? *(check its "Response" tab)* | ______ | ______ |

> Tip: click the very first request (the document) and read its **Response** tab. In SSR the
> messages are already in that HTML; in CSR they aren't — they arrive later via `/api/messages`.

## Task 2 — Add a message

Submit a message on each, watching the Network tab:

- **SSR:** what requests fire? Does the **whole page** reload? `______`
- **CSR:** what requests fire? Does the page reload, or just the list? `______`

## Task 3 — Turn JavaScript off

Dev tools → Command palette → **"Disable JavaScript"** → reload each app.

- **SSR (Block 7a):** do the messages still show? Can you still add one? Why? `______`
- **CSR (Block 8c/9):** what do you see? Why? `______`

*(Re-enable JavaScript afterwards.)*

## Task 4 — The trade-off table

Fill this in **from what you observed**, not from the slides:

| Dimension | SSR | CSR / SPA |
|---|---|---|
| First paint (fast/slow) | | |
| Adding a message (reload / in place) | | |
| Works without JavaScript? | | |
| Requests to first content | | |
| Which felt **snappier** to use? | | |
| Which was **simpler** to build? | | |

## Task 5 — Choose an architecture

For each project, pick **SSR**, **CSR/SPA**, or **a blend** — and give a one-line reason:

1. A personal **blog** → `______`
2. A live **chat** app → `______`
3. A **bank dashboard** (behind a login) → `______`
4. A marketing **landing page** → `______`
5. An in-browser **email client** → `______`

## Reflect (a short paragraph)

- Which architecture did you find **easier to build**? Which felt **nicer to use**?
- Where would **hydration** (SSR first paint, then JS takes over) have given you the best of both?

---

## What to hand in

- The two filled tables (Tasks 1 & 4)
- Your Task-5 choices with reasons
- The reflection paragraph

There's no single right answer — you're graded on **evidence-based reasoning**, not on picking a
"winner".
