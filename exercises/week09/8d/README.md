# Block 8d — A routed vanilla SPA

**Goal:** turn the guestbook SPA into a **multi-view** app — a Guestbook view and an About
view — with **client-side routing**, so the URL, Back, and Forward all work without a reload.
At home, you make the guestbook view safe on a slow network.

**Time:** ~45 minutes · **You need:** a browser and a terminal (Node from Block 0)

## Setup

```bash
cd exercises/week09/8d/starter
npm install     # express
npm start       # http://localhost:3000
```

Open <http://localhost:3000>. The server (JSON API + static shell) and the **guestbook view**
are already done — `renderGuestbook()` in `app.js` is your example "component". It already
checks `res.ok` and shows errors, like Block 8c. Right now the page is blank because nothing
calls it yet: **the router is missing.**

> The nav links (`#/` and `#/about`) are already in `index.html`. With hash routing they need
> no special handling — clicking them just changes `location.hash`.

---

## Task 1 — An About view (a component)

In `app.js`, write `function renderAbout()`. Like `renderGuestbook()`, it fills `#app` with
one view: an `<h2>` with the text "About", and a short `<p>` about the app.

A small function that renders one view into `#app` — that's a **component**, by hand.

## Task 2 — The router

Map each URL to a view, and pick the right one for the current hash:

- Make an object `routes` that maps each hash to its view function: `"#/"` to
  `renderGuestbook`, and `"#/about"` to `renderAbout`.
- Write `function router()`. It looks up `location.hash` in `routes` and calls the view
  function it finds. If there is no match, it shows the guestbook. (On the first visit the
  hash is empty, so this case is common.)

## Task 3 — Wire it up

Run `router()` whenever the hash changes (the `hashchange` event on `window`), and once when
the page has loaded (the `load` event).

Reload. The guestbook should appear. Click **About** → the view swaps and the URL becomes
`…/#/about`, **with no reload**. Click **Guestbook** → back to the list.

## Task 4 — Back / Forward

Navigate Guestbook → About → Guestbook, then press the browser's **Back** button a few times.

- The URL and the view stay in sync — because each hash change is a real history entry.
- That's the payoff: an app that *feels* multi-page but never reloads.

---

## Requirements checklist

- [ ] `renderAbout()` renders an About view into `#app`
- [ ] A `routes` table maps `#/` and `#/about` to their view functions
- [ ] `router()` runs on `hashchange` **and** on `load`
- [ ] Nav links switch views with **no page reload**
- [ ] Back / Forward move between views correctly
- [ ] The guestbook still works (list + add) after routing to it and back

## At home

Do this task after class. It continues the numbering, so you can ask about it by number.

### Task 5 — A slow network

On your own computer the API answers in a few milliseconds. On a slow network,
`renderGuestbook()` waits much longer for the messages — and the user can switch views in the
meantime. Make the network slow and see what happens:

1. In the dev tools, open the **Network** tab. In the throttling menu (it says
   "No throttling"), choose a slow preset, for example **3G** in Chrome.
2. Reload. As soon as the "Guestbook" heading shows, and before the list appears, click
   **About**. → The Console shows an error: `Cannot set properties of null`.
3. Click **Guestbook**. Before the list appears, click **About** and then **Guestbook**
   again. Wait for the list, then add **one** message. → In the Network tab you see **two**
   POST requests: your message is saved twice. The list shows every message twice.

**Why?** After `await fetchMessages()`, `renderGuestbook()` looks up `#messages`, `#status`
and `#form` in `app`. But by then, `app` may show something else:

- In step 2, it shows the About view. There is no `#messages` and no `#status`, so the lookup
  returns `null`.
- In step 3, it shows a *newer* render of the guestbook. Both renders find the same new list
  and the same new form. So both fill the list, and both add a submit listener to the form.

**Fix it** in `renderGuestbook()`:

- Look up the elements of this render (`#form`, `#input`, `#status` and `#messages`) right
  after setting `app.innerHTML` — before any `await`. Use these variables everywhere below,
  also in the submit listener.
- After `await fetchMessages()`, stop if the list is no longer on the page:
  `if (!ul.isConnected) return;`

Run steps 2 and 3 again: no error, no double messages. Then set the throttling back to
"No throttling".

Every SPA has this problem. Frameworks take most of it off your hands: in Vue (Block 9) your
code changes *data*, and Vue decides which component is on screen. So a late answer cannot
write into the wrong view.

## Stretch goals (optional)

- Add a third view, e.g. `#/stats`, showing the message **count** (fetch the API, count).
- Highlight the **active** nav link (compare `location.hash` and toggle a class).
- Show a simple **404 view** when the hash matches no route.
- Refactor the nav into a `NavBar()` component function that returns the `<nav>` element.
