// Block 8c — client-side rendering. This runs in the BROWSER.
// Follow ../../README.md. Nothing renders until you write render().
const form = document.querySelector("#form");
const input = document.querySelector("#input");
const status = document.querySelector("#status");
const list = document.querySelector("#messages");

// TODO (Task 1) — write an async function render():
//   - fetch "/api/messages" and parse the JSON body
//   - clear the list, so old messages don't show twice
//   - for each message: create an <li> with the message's text, append it to `list`

// TODO (Task 3) — handle the form's submit event:
//   - stop the normal form submit, so the page does NOT reload (unlike Block 7a!)
//   - read and trim the input; ignore an empty message
//   - POST it as JSON — the same fetch call as your Console test in Task 2
//   - clear the input, then call render() again to redraw the list

// TODO (Task 4, at home) — handle failed requests in both places (see the README):
//   check res.ok, use try / catch, and show the error in `status`.

// TODO — draw the initial list once, on load:
// render();
