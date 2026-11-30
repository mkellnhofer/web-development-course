// Block 7a — Guestbook server (Express + EJS).
// Run:  npm install   then   npm start   →  http://localhost:3000
import express from "express";

const app = express();
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true })); // fills req.body from form posts

// In-memory "database" — resets whenever the server restarts.
const messages = ["Welcome to the guestbook!"];

// GET / — render the list of messages (this one is done for you).
app.get("/", (req, res) => {
  res.render("index", { messages });
});

// TODO (Tasks 2 & 3) — handle the form:  POST /messages
//   - read req.body.message and .trim() it
//   - validate: if empty, or longer than 200 chars, reject it
//       (e.g. res.status(400).send("Invalid message"), or redirect back)
//   - otherwise push it onto `messages`
//   - res.redirect("/")   so a refresh doesn't re-submit

app.listen(3000, () => {
  console.log("Guestbook running at http://localhost:3000");
});
