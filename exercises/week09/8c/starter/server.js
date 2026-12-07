// Block 8c — Guestbook as a single-page app: a JSON API + a static client.
// Run:  npm install   then   npm start   →  http://localhost:3000
import express from "express";

const app = express();
app.use(express.json()); // parse JSON request bodies (the client sends JSON, not a form!)
app.use(express.static("public")); // serve public/index.html, app.js, styles.css

let nextId = 1;
const messages = [{ id: nextId++, text: "Welcome to the guestbook!" }];

// GET the messages as JSON — this one is done for you (the pattern to follow).
app.get("/api/messages", (req, res) => {
  res.json(messages);
});

// TODO (Task 2) — add  POST /api/messages
//   - read the text from the JSON body and trim it
//   - empty or longer than 200 chars → answer 400 with { error: "invalid" }
//   - otherwise add { id: nextId++, text } to `messages`, and answer 201
//     with the new message as JSON

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Guestbook (SPA) at http://localhost:${PORT}`));
