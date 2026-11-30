// Block 7b — Guestbook with sessions (Express + EJS + express-session).
// Run:  npm install   then   npm start   →  http://localhost:3000
import { randomUUID } from "node:crypto";
import express from "express";
import session from "express-session";

const app = express();
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    secret: "change-me-in-production",
    resave: false,
    saveUninitialized: false,
    // TODO (Task 3): harden the cookie — add httpOnly and sameSite here.
    // cookie: { httpOnly: true, sameSite: "lax" },
  })
);

// In-memory store. Messages are objects so we can delete one by id.
let nextId = 1;
let messages = [{ id: nextId++, text: "Welcome to the guestbook!" }];

// Ensures this session has a CSRF token. Task 4 will actually CHECK it.
// randomUUID() comes from a secure random source; Math.random() can be predicted.
function csrfToken(req) {
  if (!req.session.csrf) {
    req.session.csrf = randomUUID();
  }
  return req.session.csrf;
}

app.get("/", (req, res) => {
  req.session.visits = (req.session.visits ?? 0) + 1; // server-side state!
  res.render("index", {
    messages,
    name: req.session.name,
    visits: req.session.visits,
    csrfToken: csrfToken(req),
  });
});

// TODO (Task 1) — POST /name
//   read req.body.name, store it in req.session.name, then res.redirect("/")

// Create a message.
app.post("/messages", (req, res) => {
  // TODO (Task 4): reject (res.status(403)) unless the session HAS a token
  //   and req.body._csrf matches it — see the README for why both checks matter
  const text = (req.body.message ?? "").trim();
  if (!text || text.length > 200) return res.status(400).send("Invalid message");
  messages.push({ id: nextId++, text });
  res.redirect("/");
});

// TODO (Task 2) — POST /messages/:id/delete
//   const id = Number(req.params.id);
//   remove that message from `messages` (filter), then res.redirect("/")
//   (add the same CSRF check as above once Task 4 is done — and to POST /name too)

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Guestbook running at http://localhost:${PORT}`));
