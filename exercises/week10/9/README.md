# Block 9 — The guestbook, in Vue

**Goal:** rebuild the guestbook from Block 8 with **Vue**, split into **components**. You'll
write almost no DOM code: you change data, and Vue keeps the page in sync.

**Time:** ~45 minutes · **You need:** a browser, a terminal (Node from Block 0), and internet
(Vue loads from a CDN)

## Setup

```bash
cd exercises/week10/9/starter
npm install     # express (the same API as Block 8c)
npm start       # http://localhost:3000
```

Open <http://localhost:3000>. You see the heading and two dashed boxes that say "TODO". Each
box is a component you will write.

## How the app is built

```
public/
  index.html               loads Vue (CDN) and main.js
  main.js                  starts the app: createApp(App).mount("#app")
  App.js                   the root component: all the state and all the logic
  components/
    StatusLine.js          shows an error           (done — your example)
    MessageList.js         shows the messages       (Task 1)
    MessageForm.js         the form to sign         (Task 2)
  services/
    messages.js            the API calls: fetchMessages(), postMessage(text)
```

- **The service** talks to the server. It knows nothing about Vue or the page. Both functions
  throw an `Error` on a bad status, like in Block 8d.
- **`App`** owns all the state (`messages`, `draft`, `error`) and all the logic. It calls the
  service, and decides what the page shows.
- **The other components** have no state and no logic. They show what they get from `App`
  (**props**), and report what the user does (**events**). Data goes *down*, events go *up*.

Read `App.js` and `components/StatusLine.js` first. They are finished, and they show the
patterns you need.

---

## Task 1 — Show the messages

In `components/MessageList.js`:

- Declare the prop `messages`, the same way `StatusLine` declares `text`.
- Replace the placeholder template with a `<ul>` that has one `<li>` per message. Use
  `v-for`, `:key` and `{{ }}`.

In the template of `App.js`, pass the messages down: `<MessageList :messages="messages" />`.

Reload — the welcome message appears. You never wrote a loop that creates `<li>` elements:
`load()` assigned `this.messages`, and Vue rendered the list.

## Task 2 — The form

In `components/MessageForm.js`:

- Declare the prop `draft`, and the two events the form emits: `emits: ["edit", "submit"]`.
- Replace the placeholder template with a `<form>` that has an `<input>` and a **Sign**
  button:
  - The input shows the draft: bind its `value` to `draft`.
  - On every keystroke (`@input`), emit `edit` with the new text of the input. The text is in
    `$event.target.value`.
  - On submit, emit `submit`. Use `@submit.prevent`, so the page does not reload (Block 6b).
  - Give the input `maxlength="200"` and the placeholder "Leave a message…".

In the template of `App.js`, connect the form:
`<MessageForm :draft="draft" @edit="draft = $event" @submit="add" />`

> **Two rules for components:**
>
> - **A component never changes its own props.** That's why the form can't use `v-model` on
>   the input: `v-model` would change `draft`. The form *reports* the new text, and `App`
>   changes `draft`. (`:value` + `@input` is what `v-model` does for you underneath.)
> - **Always declare your events in `emits`.** Without it, Vue also attaches `@submit` to the
>   form's native `submit` event — and every message is saved **twice**. No warning tells you.

> `$event` means two different things here. Inside the form, `$event` is the DOM event, so
> the text is in `$event.target.value`. In `App`, `$event` is the value the form emitted: the
> text itself.

## Task 3 — Add a message

In `App.js`, fill in `async add()` (it's still empty, so the **Sign** button does nothing
yet). Follow `load()` — it shows the same pattern:

- Trim the draft. Ignore an empty one.
- Save it with `postMessage(text)`. It returns the saved message: push it to `messages`.
- Then clear the draft and the error.
- In the `catch`, set the error: `"Could not save your message: "` plus the error message.
  **Keep the draft**, so the user does not lose what they typed.

Type a message and submit — it appears instantly, and the input clears. You **never called
`render()`**. You changed `messages` and `draft`, and Vue updated the list and the input.

Test the error case: the input stops at 200 characters, but the server is the real check.
Run this in the Console, then click **Sign**:

```js
document.querySelector("input").value = "x".repeat(201);
document.querySelector("input").dispatchEvent(new Event("input"));
```

→ `Could not save your message: HTTP 400`, and the text stays in the input. (The second line
fires the `input` event, so your form emits `edit` and `App` gets the long text.)

---

## Task 4 — Compare with Block 8d

Open your **Block 8d** `app.js` beside this app. There, `renderGuestbook()` did everything in
one function. Find where each part went:

| In Block 8d | In this app |
|---|---|
| `fetchMessages()`, `postMessage()` | `______` |
| the loop that creates the `<li>` elements | `______` |
| the form and its submit listener | `______` |
| `showError()` and `#status` | `______` |
| the state: what is in the list, the input, the status line | `______` |

Then count the lines that touch the **DOM** (`querySelector`, `createElement`, `append`,
`innerHTML`, `addEventListener`) in both versions. Write one sentence: what did Vue take off
your hands? `______`

---

## Requirements checklist

- [ ] `MessageList` gets the messages as a prop; the welcome message shows
- [ ] `MessageForm` gets the draft as a prop, and emits `edit` and `submit` (declared in
      `emits`)
- [ ] `add()` saves the draft, pushes the message, and clears the input — **no `render()`**
- [ ] A rejected message shows an error, and the text stays in the input
- [ ] Each message is saved **once** (check the Network tab: one POST per submit)
- [ ] You can say which part of your Block 8d code went where

## Stretch goals (optional)

- Show "No messages yet" in `MessageList` with `v-if="messages.length === 0"`.
- Add a `count` **computed** property in `App` (`this.messages.length`) and show it in the
  heading.
- Add a delete button per message. `MessageList` emits `remove` with the message's `id`;
  `App` calls a new `deleteMessage(id)` in the service and removes the message from
  `messages`. (You also need a `DELETE /api/messages/:id` route in `server.js`.)
