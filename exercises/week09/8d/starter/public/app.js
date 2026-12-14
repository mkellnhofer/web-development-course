// Block 8d — a routed vanilla SPA. Runs in the BROWSER. Follow ../../README.md.
const app = document.querySelector("#app");

// ---- API helpers ----
// Both throw on a bad status: fetch does not reject on a 404 or 400 (Block 8b).
async function fetchMessages() {
  const res = await fetch("/api/messages");
  if (!res.ok) throw new Error("HTTP " + res.status);
  return res.json();
}
async function postMessage(text) {
  const res = await fetch("/api/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });
  if (!res.ok) throw new Error("HTTP " + res.status);
}

// ---- View: the guestbook (a "component" — provided as your example) ----
// TODO (Task 5, at home) — this view breaks on a slow network. See the README.
async function renderGuestbook() {
  app.innerHTML = `
    <h2>Guestbook</h2>
    <form id="form">
      <input id="input" maxlength="200" placeholder="Leave a message…" />
      <button>Sign</button>
    </form>
    <p id="status"></p>
    <ul id="messages"></ul>
  `;
  try {
    const messages = await fetchMessages();
    const ul = app.querySelector("#messages");
    for (const m of messages) {
      const li = document.createElement("li");
      li.textContent = m.text; // textContent — safe (Block 7a XSS habit)
      ul.append(li);
    }
  } catch (err) {
    showError(app.querySelector("#status"), "Could not load messages: " + err.message);
  }
  app.querySelector("#form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const input = app.querySelector("#input");
    const text = input.value.trim();
    if (!text) return;
    try {
      await postMessage(text);
      renderGuestbook(); // re-render this view
    } catch (err) {
      // No re-render here, so the input keeps the text.
      showError(app.querySelector("#status"), "Could not save your message: " + err.message);
    }
  });
}

// ---- TODO (Task 1) — View: the About page ----
//   Write a function renderAbout() that fills `app` with an <h2>About</h2>
//   and a short <p> about this app.

// ---- TODO (Task 2) — the router ----
//   - a `routes` object that maps "#/" and "#/about" to their view functions
//   - a function router() that looks up location.hash in `routes` and calls
//     that view; with no match (e.g. an empty hash), it shows the guestbook

// ---- TODO (Task 3) — wire it up ----
//   Run router() whenever the hash changes, and once when the page has loaded.

function showError(status, text) {
  status.textContent = text;
  status.classList.add("error");
}
